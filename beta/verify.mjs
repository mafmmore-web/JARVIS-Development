// Independent evidence reader. No worker, approval or receipt-writing code is imported.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { lstatSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, isAbsolute, join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

import { matches, validGrant, validReceipt } from './device.mjs';

const beta = import.meta.dirname;
const runs = join(beta, '.runs');
const runtime = [
  'core.mjs', 'worker.mjs', 'verify.mjs', 'cli.mjs', 'server.mjs', 'index.html',
  'test.mjs', 'integration.test.mjs', 'device.mjs', 'operator.mjs', 'device.test.mjs',
];
const uuid = value => typeof value === 'string' &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value);
const commitId = value => typeof value === 'string' && /^[0-9a-f]{40}$/.test(value);
const timestamp = value => Number.isSafeInteger(value) && value > 0;

function git(...args) {
  // Explicit repository prevents accidental discovery of a parent checkout.
  return execFileSync('git', [
    '-C', dirname(beta), '--git-dir=.git', '--work-tree=.', '--no-optional-locks',
    '--no-replace-objects', ...args,
  ], { windowsHide: true, timeout: 5000, stdio: ['ignore', 'pipe', 'pipe'] });
}

export function verifyBuild(revision) {
  if (!commitId(revision)) return ['Git revision must be a full commit ID.'];
  try {
    if (git('cat-file', '-t', revision).toString().trim() !== 'commit') {
      return ['Git revision does not name a commit.'];
    }
    git('merge-base', '--is-ancestor', revision, 'HEAD');
  } catch {
    return ['Git could not confirm the recorded commit in this development history.'];
  }
  // Later documentation commits are fine. Compare bytes, including uncommitted edits.
  const errors = [];
  for (const name of runtime) {
    const file = join(beta, name);
    try {
      const info = lstatSync(file);
      if (info.isFile() && info.size <= 1024 * 1024 &&
          git('cat-file', 'blob', revision + ':beta/' + name).equals(readFileSync(file))) continue;
    } catch { /* A missing or unreadable source also fails verification. */ }
    errors.push('Git cannot match beta/' + name + ' to the recorded commit.');
  }
  return errors;
}

function validUse(grant, kind, action, receipt) {
  return grant && validGrant(action,grant) && uuid(grant.id) && grant.kind === kind && grant.action_id === action.id &&
    grant.sha256 === action.sha256 && grant.revision === action.revision &&
    grant.revoked_at === null && timestamp(grant.issued_at) && timestamp(grant.expires_at) &&
    timestamp(grant.used_at) && grant.issued_at <= grant.used_at && grant.used_at < grant.expires_at &&
    grant.used_at <= receipt.created_at;
}

function checkLedger(db, dirId, result) {
  const { errors } = result;
  const actions = db.prepare('SELECT * FROM actions LIMIT 2').all();
  const receipts = db.prepare('SELECT * FROM receipts LIMIT 2').all();
  if (actions.length !== 1) errors.push('Action count must be one.');
  if (receipts.length !== 1) errors.push('Receipt count must be one.');
  if (errors.length) return;
  const [action] = actions;
  const [receipt] = receipts;
  if (commitId(action.revision)) result.revision = action.revision;
  if (uuid(receipt.id)) result.receiptId = receipt.id;
  if (action.id !== dirId || action.state !== 'verified' || !timestamp(action.claimed_at) ||
      !matches(action,action.route)) {
    errors.push('Action identity, state, claim time or route is invalid.');
  }
  if (!result.receiptId || !validReceipt(action,receipt) || receipt.action_id !== action.id || receipt.approval_id !== action.approval_id ||
      receipt.route !== action.route || receipt.sha256 !== action.sha256 || receipt.bytes !== action.bytes ||
      receipt.revision !== action.revision || !timestamp(receipt.created_at) ||
      receipt.created_at < action.claimed_at || receipt.created_at > Date.now()) {
    errors.push('Receipt identity, revision, scope or timestamp disagrees with the action.');
  }
  // Expired unused approvals may exist. Exactly one backup grant must have been
  // consumed, plus a separate repair grant only when the receipt records one.
  const used = db.prepare('SELECT * FROM approvals WHERE used_at IS NOT NULL LIMIT 3').all();
  const backup = used.find(row => row.id === action.approval_id);
  if (!validUse(backup, 'backup', action, receipt) || backup.used_at !== action.claimed_at) {
    errors.push('Backup approval was missing, revoked, outside its time window or out of scope.');
  }
  const repaired = receipt.repair_id !== null;
  if (repaired) {
    const repair = used.find(row => row.id === receipt.repair_id);
    if (!validUse(repair, 'repair', action, receipt) || repair.issued_at < action.claimed_at) {
      errors.push('Receipt repair lacks a separate valid approval after the backup claim.');
    }
  }
  if (used.length !== (repaired ? 2 : 1)) errors.push('Unexpected number of consumed approvals.');
  const ids = [action.id, receipt.id, ...used.map(row => row.id)];
  if (new Set(ids).size !== ids.length) errors.push('Evidence identifiers must be distinct.');
  return action;
}

export function verify(dir) {
  const result = { ok: false, errors: [], revision: '', sha256: '', receiptId: null };
  const { errors } = result;
  let db;
  try {
    if (!isAbsolute(dir) || dirname(dir) !== runs || !uuid(basename(dir)) ||
        !lstatSync(runs).isDirectory() || !lstatSync(dir).isDirectory()) {
      errors.push('Action directory is outside the isolated beta runs.');
      return result;
    }
    const id = basename(dir);
    // Derive the expected sample independently. A source, destination and ledger
    // changed in concert must still match this particular synthetic workbook.
    const sample = Buffer.from('sample_id,department,units\r\n' +
      id + ',Planning,17\r\n' + id + ',Delivery,11\r\n');
    const names = readdirSync(dir);
    const expected = ['ledger.sqlite', 'workbook.csv', 'backup.csv'];
    if (names.length !== expected.length || !expected.every(name => {
      if (!names.includes(name)) return false;
      const info = lstatSync(join(dir, name));
      if (!info.isFile() || info.nlink !== 1 || info.size === 0) return false;
      return name === 'ledger.sqlite' ? info.size <= 16 * 1024 * 1024 : info.size === sample.length;
    })) {
      errors.push('Backup check requires one regular sample, copy and ledger of expected sizes with no extra files.');
      return result;
    }
    db = new DatabaseSync(join(dir, 'ledger.sqlite'), { readOnly: true });
    db.exec('PRAGMA trusted_schema=OFF; BEGIN');
    const action = checkLedger(db, id, result);
    if (!action) return result;
    const original = readFileSync(join(dir, 'workbook.csv'));
    const copy = readFileSync(join(dir, 'backup.csv'));
    result.sha256 = createHash('sha256').update(copy).digest('hex');
    if (!sample.equals(original) || !original.equals(copy) ||
        action.sha256 !== result.sha256 || action.bytes !== copy.length) {
      errors.push('Backup bytes or digest do not match the source and action.');
    }
    db.exec('COMMIT');
  } catch {
    errors.push('Evidence is unavailable or malformed. Verification is incomplete.');
  } finally {
    try { db?.close(); } catch { errors.push('Evidence reader could not close cleanly.'); }
  }
  errors.push(...verifyBuild(result.revision));
  result.ok = errors.length === 0;
  return result;
}
