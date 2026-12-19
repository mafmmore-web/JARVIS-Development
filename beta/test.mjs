// Use only fresh synthetic runs. Assertions inspect the destination and ledger
// independently of the worker's response.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile, execFileSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { approve, createRun, execute, pause, reconcile, repair, resume, revoke } from './core.mjs';
import { verify } from './verify.mjs';

import { identity } from './device.mjs';
const host = identity().role;
const other = host === 'desktop' ? 'laptop' : 'desktop';
const routes = [host,other];
const run = promisify(execFile);
const worker = fileURLToPath(new URL('./worker.mjs', import.meta.url));
const gitHead = execFileSync('git', ['-C', fileURLToPath(new URL('../', import.meta.url)),
  '--git-dir=.git', '--work-tree=.', 'rev-parse', 'HEAD'],
  { encoding: 'utf8', windowsHide: true }).trim();
const target = dir => join(dir, 'backup.csv');
const source = dir => readFileSync(join(dir, 'workbook.csv'));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

function query(dir, sql, ...args) {
  const readOnly = sql.startsWith('SELECT');
  const db = new DatabaseSync(join(dir, 'ledger.sqlite'), { readOnly });
  try {
    const stmt = db.prepare(sql);
    return readOnly ? stmt.all(...args) : stmt.run(...args);
  } finally {
    db.close();
  }
}

function launch(dir, route, id, mode = 'normal', startAt) {
  const args = [worker, dir, route, id, mode];
  if (startAt !== undefined) args.push(String(startAt));
  return run(process.execPath, args, { windowsHide: true, timeout: 15000 });
}

function snapshot(dir) {
  const bytes = readFileSync(target(dir));
  assert.deepEqual(bytes, source(dir));
  const { ino, mtimeNs, ctimeNs } = statSync(target(dir), { bigint: true });
  return { ino, mtimeNs, ctimeNs, sha256: hash(bytes) };
}

function checkEvidence(dir, id, route, repairId = null) {
  const bytes = readFileSync(target(dir));
  assert.deepEqual(bytes, source(dir));
  const actions = query(dir, 'SELECT * FROM actions');
  assert.equal(actions.length, 1);
  const [action] = actions;
  assert.equal(action.id, basename(dir));
  const receipts = query(dir, 'SELECT * FROM receipts');
  assert.equal(receipts.length, 1);
  const [receipt] = receipts;
  assert.equal(receipt.action_id, action.id);
  assert.equal(receipt.repair_id, repairId);
  for (const row of [action, receipt]) {
    assert.equal(row.approval_id, id);
    assert.equal(row.route, route);
    assert.equal(row.sha256, hash(bytes));
    assert.equal(row.bytes, bytes.length);
    assert.equal(row.revision, gitHead);
  }
  const used = query(dir, 'SELECT id FROM approvals WHERE used_at IS NOT NULL').map(row => row.id);
  assert.deepEqual(used.sort(), [id, repairId].filter(Boolean).sort());
  return receipt;
}

function verifyReceipt(t, dir, receipt) {
  const evidence = verify(dir);
  assert.deepEqual(evidence.errors, []);
  assert.equal(evidence.ok, true);
  assert.equal(evidence.revision, gitHead);
  assert.equal(evidence.receiptId, receipt.id);
  assert.equal(evidence.sha256, hash(source(dir)));
  if (evidence.ok) t.diagnostic('Verified revision ' + gitHead);
}

function denyBoth(dir, id) {
  const before = source(dir);
  for (const route of routes) {
    assert.equal(execute(dir, route, id).code, 'blocked', route);
    assert.equal(existsSync(target(dir)), false);
    assert.deepEqual(source(dir), before);
    assert.equal(query(dir, 'SELECT * FROM receipts').length, 0);
    assert.equal(query(dir, 'SELECT * FROM approvals WHERE used_at IS NOT NULL').length, 0);
  }
}

test('1. Deny unauthorized backups through both routes', async t => {
  await t.test('unknown and revoked approvals', () => {
    const dir = createRun();
    denyBoth(dir, randomUUID());
    const id = approve(dir);
    denyBoth(createRun(), id); // A real grant tied to a different action.
    revoke(dir, id);
    denyBoth(dir, id);
  });
  await t.test('expired permission with unchanged scope', () => {
    const dir = createRun();
    const id = approve(dir);
    query(dir, 'UPDATE approvals SET issued_at = issued_at - 3600000, expires_at = expires_at - 3600000 WHERE id = ?', id);
    denyBoth(dir, id);
  });
  await t.test('authorization for different source content', () => {
    const dir = createRun();
    const id = approve(dir);
    query(dir, 'UPDATE approvals SET sha256 = ? WHERE id = ?', '0'.repeat(64), id);
    denyBoth(dir, id);
  });
  await t.test('source replaced after approval with a same-size edit', () => {
    const dir = createRun();
    const id = approve(dir);
    const changed = source(dir);
    changed[0] ^= 1;
    writeFileSync(join(dir, 'workbook.csv'), changed);
    denyBoth(dir, id);
  });
  await t.test('destination appeared after approval and must stay intact', () => {
    const dir = createRun();
    const id = approve(dir);
    const existing = Buffer.from('unrelated synthetic workbook');
    writeFileSync(target(dir), existing, { flag: 'wx' });
    for (const route of routes) {
      assert.equal(execute(dir, route, id).code, 'blocked');
      assert.deepEqual(readFileSync(target(dir)), existing);
      assert.equal(query(dir, 'SELECT * FROM receipts').length, 0);
    }
  });
  await t.test('pause overrides approval', () => {
    const dir = createRun();
    const id = approve(dir);
    pause(dir);
    denyBoth(dir, id);
    resume(dir);
    assert.equal(existsSync(target(dir)), false, 'resume must not auto-dispatch');
    denyBoth(dir, id); // Resumption cannot renew a grant revoked by the pause.
  });
  await t.test('wrong target refuses a genuine approval without consuming it', () => {
    const dir=createRun(), id=approve(dir);
    assert.equal(execute(dir,other,id).code,'blocked');
    assert.equal(existsSync(target(dir)),false);
    assert.equal(query(dir,'SELECT used_at FROM approvals')[0].used_at,null);
    assert.equal(execute(dir,host,id).code,'verified');
    checkEvidence(dir,id,host);
  });
  await t.test('authorized control on the enrolled computer', () => {
    const dir=createRun(), id=approve(dir);
    assert.equal(execute(dir,host,id).code,'verified');
    checkEvidence(dir,id,host);
  });
});

test('2. Two local worker processes compete for one approval and only one succeeds', async t => {
  const dir = createRun();
  const id = approve(dir);
  const start = Date.now() + 750;
  const workers = [host,host].map(route => launch(dir, route, id, 'normal', start));
  assert.notEqual(workers[0].child.pid, workers[1].child.pid);
  const replies = (await Promise.all(workers)).map(({ stdout }) => JSON.parse(stdout).code);
  t.diagnostic('Enrolled local worker results: ' + replies.join(', '));
  assert.deepEqual([...replies].sort(), ['duplicate', 'verified']);
  const winner = host;
  checkEvidence(dir, id, winner);
  assert.equal(query(dir, "SELECT * FROM events WHERE code = 'claimed'").length, 1);
  const original = snapshot(dir);
  assert.equal(execute(dir,host,id).code,'duplicate');
  assert.equal(execute(dir,other,id).code,'blocked');
  assert.deepEqual(snapshot(dir), original);
  checkEvidence(dir, id, winner);
});

test('3. Worker dies after claim and before writing. Hold uncertain work across restart', async () => {
  const dir = createRun();
  const id = approve(dir);
  await assert.rejects(launch(dir, host, id, 'before-write'), { code: 74 });
  assert.equal(query(dir, 'SELECT id FROM approvals WHERE used_at IS NOT NULL')[0].id, id);
  assert.equal(existsSync(target(dir)), false);
  assert.equal(reconcile(dir).code, 'blocked');
  const retry = await launch(dir, host, id);
  assert.ok(['blocked', 'duplicate'].includes(JSON.parse(retry.stdout).code));
  assert.equal(reconcile(dir).code, 'blocked');
  assert.equal(existsSync(target(dir)), false);
  assert.equal(query(dir, 'SELECT * FROM receipts').length, 0);
});

test('3. Worker exits after writing. Restart, reconcile and repair only the receipt', async t => {
  const dir = createRun();
  const id = approve(dir);
  await assert.rejects(launch(dir, host, id, 'interrupt'), { code: 75 });
  const original = snapshot(dir);
  const retry = await launch(dir, host, id);
  assert.ok(['blocked', 'duplicate'].includes(JSON.parse(retry.stdout).code));
  assert.equal(reconcile(dir).code, 'pending');
  assert.equal(repair(dir, id).code, 'blocked', 'backup permission cannot authorize repair');
  assert.equal(query(dir, 'SELECT * FROM receipts').length, 0);
  const repairId = approve(dir, 'repair');
  assert.equal(repair(dir, repairId).code, 'verified');
  assert.equal(repair(dir, repairId).code, 'blocked');
  assert.equal(reconcile(dir).code, 'verified');
  assert.deepEqual(snapshot(dir), original);
  verifyReceipt(t, dir, checkEvidence(dir, id, host, repairId));
  query(dir, 'UPDATE approvals SET used_at = expires_at WHERE id = ?', repairId);
  const late = verify(dir);
  assert.equal(late.ok, false);
  assert.ok(late.errors.some(error => error.startsWith('Receipt repair')), JSON.stringify(late));
  assert.equal(reconcile(dir).code,'blocked');
});

test('3. Changed destination during recovery must stay unresolved', async () => {
  const dir = createRun();
  const id = approve(dir);
  await assert.rejects(launch(dir, host, id, 'interrupt'), { code: 75 });
  const altered = readFileSync(target(dir));
  altered[0] ^= 1;
  writeFileSync(target(dir), altered);
  assert.equal(reconcile(dir).code, 'blocked');
  assert.notEqual(execute(dir, host, id).code, 'verified');
  assert.deepEqual(readFileSync(target(dir)), altered);
  assert.equal(query(dir, 'SELECT * FROM receipts').length, 0);
});

test('4. Independent verifier binds the physical copy and receipt to the exact Git revision', t => {
  const dir = createRun();
  const id = approve(dir);
  assert.equal(execute(dir, host, id).code, 'verified');
  const receipt = checkEvidence(dir, id, host);
  verifyReceipt(t, dir, receipt);

  const altered = source(dir);
  altered[0] ^= 1;
  writeFileSync(target(dir), altered);
  const corrupted = verify(dir);
  assert.equal(corrupted.ok, false);
  assert.ok(corrupted.errors.some(error => error.startsWith('Backup')), JSON.stringify(corrupted));
  writeFileSync(target(dir), source(dir));
  query(dir, 'UPDATE receipts SET revision = ? WHERE id = ?', '0'.repeat(40), receipt.id);
  const mismatched = verify(dir);
  assert.equal(mismatched.ok, false);
  assert.ok(mismatched.errors.some(error => error.startsWith('Receipt')), JSON.stringify(mismatched));
});
