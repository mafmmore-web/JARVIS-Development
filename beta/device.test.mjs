// Use only new fixtures under this checkout. Never substitute a real destination.
import assert from 'node:assert/strict';
import test from 'node:test';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { setTimeout as wait } from 'node:timers/promises';
import { enroll, identity, validGrant } from './device.mjs';
import { approve, createRun, execute, getState, pause, resume, revoke } from './core.mjs';
import { dispatch, publicState, worker } from './cli.mjs';
import { verify } from './verify.mjs';

const local = identity(), host = local.role, other = host === 'desktop' ? 'laptop' : 'desktop';
function inspect(dir,fn) {
  const db = new DatabaseSync(join(dir,'ledger.sqlite'));
  try { return fn(db); } finally { db.close(); }
}
function untouched(dir) {
  assert.equal(existsSync(join(dir,'backup.csv')),false);
  inspect(dir, db => {
    assert.equal(db.prepare('SELECT count(*) AS n FROM approvals WHERE used_at IS NOT NULL').get().n,0);
    assert.equal(db.prepare('SELECT count(*) AS n FROM receipts').get().n,0);
  });
}
test('Enrollment is stable, exclusive and ignores process name hints', () => {
  assert.throws(() => enroll(other), /never replaced/);
  const script = join(import.meta.dirname,'device.mjs');
  const result = spawnSync(process.execPath,[script,'status'],{
    windowsHide:true,encoding:'utf8',env:{...process.env,COMPUTERNAME:'Synthetic',JARVIS_HOST:other}
  });
  assert.equal(result.status,0);
  assert.match(result.stdout,new RegExp(host+'.*'+local.id.slice(0,12)));
});
test('Unsigned requests, noninteractive approvals and stale operator prompts fail closed', async () => {
  const dir = createRun(), id = basename(dir), before = getState(dir);
  for (const name of ['cli.mjs','operator.mjs']) {
    const child = spawnSync(process.execPath,[join(import.meta.dirname,name),
      name === 'cli.mjs' ? 'approve' : 'backup',id],{input:'yes\n',windowsHide:true});
    assert.ok(child.status > 0);
  }
  assert.throws(() => approve(dir,'backup',60000,{...before,host:other}),/changed/);
  pause(dir); resume(dir);
  assert.throws(() => approve(dir,'backup',60000,before),/changed/);
  assert.equal(getState(dir).approved,false);
  untouched(dir);
});
test('Both worker and dispatch reject the wrong host before using a signed grant', async () => {
  const dir = createRun(), id = approve(dir);
  assert.equal(Object.hasOwn(publicState(dir),'approvalId'),false);
  assert.equal(Object.hasOwn(publicState(dir),'repairId'),false);
  for (const command of ['backup','race','interrupt','repair'])
    assert.equal((await dispatch(dir,command,other)).result.code,'blocked');
  assert.equal((await worker(dir,other,id)).code,'blocked');
  untouched(dir);
  assert.equal(getState(dir).approvalId,id);
  assert.equal((await worker(dir,host,id)).code,'verified');
  assert.equal(verify(dir).ok,true);
});
test('Grant signature binds the computer, operation, source, action, build and duration', () => {
  const dir = createRun();
  approve(dir);
  inspect(dir,db => {
    const a = db.prepare('SELECT * FROM actions').get();
    const g = db.prepare('SELECT * FROM approvals').get();
    assert.ok(validGrant(a,g));
    for (const field of ['id','host','device','sha256','revision','bytes'])
      assert.equal(validGrant({...a,[field]:'changed'},g),false,field);
    for (const field of ['id','kind','issued_at','expires_at','signature'])
      assert.equal(validGrant(a,{...g,[field]:typeof g[field]==='number'?g[field]+1:'changed'}),false,field);
  });
  untouched(dir);
});
test('A changed signature or a genuinely expired grant cannot authorize a write',async () => {
  const dir=createRun(), id=approve(dir);
  inspect(dir,db => db.exec("UPDATE approvals SET signature='invalid'"));
  assert.equal(execute(dir,host,id).code,'blocked');
  const expired=approve(dir,'backup',5);
  await wait(15);
  assert.equal(execute(dir,host,expired).code,'blocked');
  untouched(dir);
});
test('A foreign device in an otherwise matching ledger blocks reads, issuance and execution', () => {
  const dir=createRun(), id=approve(dir);
  inspect(dir,db=>db.exec("UPDATE actions SET device='foreign'"));
  assert.throws(()=>getState(dir),/Foreign/);
  assert.throws(()=>approve(dir),/foreign/);
  assert.throws(()=>execute(dir,host,id),/Foreign/);
  untouched(dir);
});
test('A signed receipt must still match its enrolled writer after restart', () => {
  const dir=createRun(), id=approve(dir);
  assert.equal(execute(dir,host,id).code,'verified');
  assert.ok(verify(dir).ok);
  const original=readFileSync(join(dir,'backup.csv'));
  inspect(dir,db=>db.exec("UPDATE receipts SET signature='bad'"));
  assert.equal(verify(dir).ok,false);
  assert.deepEqual(readFileSync(join(dir,'backup.csv')),original);
});
test('Revoking a repair grant leaves the original copy and pending receipt intact',async () => {
  const dir=createRun(), id=approve(dir);
  assert.equal((await worker(dir,host,id,'interrupt')).code,'interrupted');
  assert.equal((await dispatch(dir,'reconcile')).result.code,'pending');
  const fix=approve(dir,'repair');
  assert.equal(revoke(dir,fix).code,'revoked');
  const state=(await dispatch(dir,'repair')).state;
  assert.ok(state.copy && !state.receiptId && !state.repairApproved);
});
