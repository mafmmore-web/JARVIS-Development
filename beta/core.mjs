// Only synthetic per-run data belongs here. No API accepts arbitrary file paths.
import { DatabaseSync } from 'node:sqlite';
import { createHash, randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join, basename, resolve, dirname } from 'node:path';
import { closeSync, existsSync, fsyncSync, lstatSync, mkdirSync, openSync,
  readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { verify, verifyBuild } from './verify.mjs';

import { identity, matches, signGrant, signReceipt, validGrant } from './device.mjs';

const root = join(import.meta.dirname, '.runs');
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const result = (code, message) => ({code, message});

function workbook(id) {
  return Buffer.from('sample_id,department,units\r\n' +
    id + ',Planning,17\r\n' + id + ',Delivery,11\r\n', 'utf8');
}

function safeDir(dir) {
  const st = lstatSync(dir);
  if (!st.isDirectory() || st.isSymbolicLink() || realpathSync(dir) !== dir)
    throw Error('The sample directory must be local and direct.');
}

export function runDir(id) {
  if (typeof id !== 'string' || !uuid.test(id)) throw Error('Invalid sample identifier.');
  return join(root, id);
}

function regular(path) {
  const st = lstatSync(path, {throwIfNoEntry:false});
  return st && st.isFile() && !st.isSymbolicLink() && st.nlink === 1;
}

function openLedger(dir, readOnly = false) {
  if (dir !== runDir(basename(dir)) || resolve(dir) !== dir) throw Error('Invalid sample directory.');
  safeDir(root);
  safeDir(dir);
  const path = join(dir, 'ledger.sqlite');
  if (!regular(path)) throw Error('Ledger missing or unsafe.');
  for (const suffix of ['-journal', '-wal', '-shm']) {
    const file = path + suffix;
    const st = lstatSync(file,{throwIfNoEntry:false});
    if (st && (!st.isFile() || st.nlink !== 1))
      throw Error('Unexpected journal file.');
  }
  const db = new DatabaseSync(path, {readOnly, timeout:8000});
  db.exec('PRAGMA busy_timeout=8000; PRAGMA foreign_keys=ON; PRAGMA trusted_schema=OFF');
  return db;
}

export function gitRevision() {
  const revision = execFileSync('git', ['-C', dirname(import.meta.dirname), '--git-dir=.git', '--work-tree=.', '--no-replace-objects', 'rev-parse', '--verify', 'HEAD'],
    {encoding:'utf8', windowsHide:true}).trim();
  if (!/^[a-f0-9]{40}$/.test(revision)) throw Error('Missing Git revision.');
  return revision;
}

function record(db, code, message) {
  db.prepare('INSERT INTO events(at,code,message) VALUES(?,?,?)').run(Date.now(), code, message);
  return result(code, message);
}

export function createRun() {
  const {id:device,role:host} = identity();
  const id = randomUUID();
  const revision = gitRevision();
  if (!existsSync(root)) {
    try { mkdirSync(root, {mode:0o700}); }
    catch (e) { if (e.code !== 'EEXIST') throw e; }
  }
  safeDir(root);
  const dir = runDir(id);
  mkdirSync(dir, {mode:0o700});
  safeDir(dir);
  const bytes = workbook(id);
  writeFileSync(join(dir, 'workbook.csv'), bytes, {flag:'wx',mode:0o600});
  const db = new DatabaseSync(join(dir, 'ledger.sqlite'));
  try {
    db.exec(`
      PRAGMA journal_mode=DELETE;
      PRAGMA synchronous=FULL;
      CREATE TABLE actions(
        id TEXT PRIMARY KEY, revision TEXT NOT NULL, sha256 TEXT NOT NULL, bytes INTEGER NOT NULL,
        device TEXT NOT NULL, host TEXT NOT NULL CHECK(host IN ('desktop','laptop')),
        dispatch_closed INTEGER NOT NULL DEFAULT 0 CHECK(dispatch_closed IN (0,1)),
        state TEXT NOT NULL CHECK(state IN ('ready','claimed','pending','verified')),
        route TEXT CHECK(route IN ('desktop','laptop')), approval_id TEXT, claimed_at INTEGER,
        paused INTEGER NOT NULL DEFAULT 0 CHECK(paused IN (0,1))
      ) STRICT;
      CREATE TABLE approvals(
        id TEXT PRIMARY KEY, action_id TEXT NOT NULL REFERENCES actions(id),
        kind TEXT NOT NULL CHECK(kind IN ('backup','repair')), sha256 TEXT NOT NULL,
        revision TEXT NOT NULL, issued_at INTEGER NOT NULL, expires_at INTEGER NOT NULL,
        revoked_at INTEGER, used_at INTEGER, signature TEXT NOT NULL
      ) STRICT;
      CREATE TABLE receipts(
        id TEXT PRIMARY KEY, action_id TEXT NOT NULL UNIQUE REFERENCES actions(id),
        approval_id TEXT NOT NULL UNIQUE REFERENCES approvals(id), repair_id TEXT UNIQUE REFERENCES approvals(id),
        route TEXT NOT NULL, sha256 TEXT NOT NULL, bytes INTEGER NOT NULL,
        revision TEXT NOT NULL, created_at INTEGER NOT NULL, signature TEXT NOT NULL
      ) STRICT;
      CREATE TABLE events(at INTEGER NOT NULL, code TEXT NOT NULL, message TEXT NOT NULL) STRICT;
    `);
    db.prepare("INSERT INTO actions(id,revision,sha256,bytes,device,host,state) VALUES(?,?,?,?,?,?,'ready')")
      .run(id, revision, sha(bytes), bytes.length, device, host);
    record(db, 'ready', 'Synthetic workbook ready. No backup approved.');
  } finally { db.close(); }
  return dir;
}

function transaction(dir, work) {
  const db = openLedger(dir);
  try {
    db.exec('BEGIN IMMEDIATE');
    const action = db.prepare('SELECT * FROM actions WHERE id=?').get(basename(dir));
    if (!action) throw Error('Run identity mismatch.');
    if (!matches(action)) throw Error('Unbound or foreign sample. No changes allowed.');
    const outcome = work(db, action);
    db.exec('COMMIT');
    return outcome;
  } catch (e) {
    if (db.isTransaction) db.exec('ROLLBACK');
    throw e;
  } finally { db.close(); }
}

const blocked = (db, why) => record(db, 'blocked', why);
const exists = (dir, name) => Boolean(lstatSync(join(dir,name), {throwIfNoEntry:false}));

// Do not follow a link or import real files, even if someone replaces the fixture on disk.
function fixtureBytes(dir, name, action) {
  const path = join(dir, name);
  const expected = workbook(action.id);
  if (!regular(path) || lstatSync(path).size !== expected.length) return null;
  const bytes = readFileSync(path);
  return bytes.equals(expected) && bytes.length === action.bytes && sha(bytes) === action.sha256 ? bytes : null;
}

function covered(dir, a) {
  return Boolean(fixtureBytes(dir,'workbook.csv',a) && fixtureBytes(dir,'backup.csv',a));
}

// Trusted operator entry point. No issuance via the server, worker or action CLI.
export function approve(dir, kind = 'backup', ttlMs = 60000, expected) {
  if (!['backup','repair'].includes(kind) || !Number.isSafeInteger(ttlMs) || ttlMs < 1 || ttlMs > 300000)
    throw Error('Approval needs a valid scope and a lifetime of up to five minutes.');
  return transaction(dir, (db,a) => {
    if (expected && (a.id !== expected.id || a.device !== expected.device ||
        db.prepare('SELECT max(rowid) AS n FROM events').get().n !== expected.event ||
        a.host !== expected.host || a.sha256 !== expected.sha256 || a.revision !== expected.revision))
      throw Error('The reviewed action changed.');
    if (a.paused || a.state !== (kind === 'backup' ? 'ready' : 'pending'))
      throw Error('Approval is unavailable in this state.');
    if (kind === 'backup' ? !fixtureBytes(dir,'workbook.csv',a) || exists(dir,'backup.csv') : !covered(dir,a))
      throw Error('Evidence changed. Approval withheld.');
    const now = Date.now();
    const id = randomUUID();
    db.prepare('UPDATE approvals SET revoked_at=? WHERE used_at IS NULL AND revoked_at IS NULL').run(now);
    const signature = signGrant(a,{id,kind,issued_at:now,expires_at:now+ttlMs});
    db.prepare('INSERT INTO approvals(id,action_id,kind,sha256,revision,issued_at,expires_at,signature) VALUES(?,?,?,?,?,?,?,?)')
      .run(id,a.id,kind,a.sha256,a.revision,now,now+ttlMs,signature);
    record(db, 'approved', kind === 'backup' ? 'One backup approved for this exact workbook.' : 'One receipt repair approved.');
    return id;
  });
}

export function revoke(dir, id) {
  return transaction(dir,(db,a) => {
    const changed = db.prepare('UPDATE approvals SET revoked_at=? WHERE id=? AND action_id=? AND used_at IS NULL AND revoked_at IS NULL')
      .run(Date.now(),id,a.id).changes;
    return changed ? record(db,'revoked','Unused approval revoked.') : blocked(db,'No unused approval to revoke.');
  });
}

export function pause(dir) {
  return transaction(dir, (db,a) => {
    db.prepare("UPDATE actions SET paused=1,dispatch_closed=CASE WHEN state='claimed' THEN 1 ELSE dispatch_closed END WHERE id=?").run(a.id);
    db.prepare('UPDATE approvals SET revoked_at=? WHERE used_at IS NULL AND revoked_at IS NULL').run(Date.now());
    return record(db,'paused','Paused. Unused approvals revoked. Submitted work may need reconciliation.');
  });
}

export function resume(dir) {
  return transaction(dir, (db,a) => {
    db.prepare('UPDATE actions SET paused=0 WHERE id=?').run(a.id);
    return record(db,'resumed','Resumed. No automatic retry or approval renewal.');
  });
}

function consume(db, a, id, kind, now) {
  if (typeof id !== 'string' || !uuid.test(id)) return false;
  if (!validGrant(a,db.prepare('SELECT * FROM approvals WHERE id=?').get(id))) return false;
  return db.prepare(`UPDATE approvals SET used_at=?
    WHERE id=? AND action_id=? AND kind=? AND revision=? AND sha256=?
    AND revoked_at IS NULL AND used_at IS NULL AND issued_at<=? AND expires_at>?`)
    .run(now,id,a.id,kind,a.revision,a.sha256,now,now).changes === 1;
}

function validClaim(db,a) {
  const grant = db.prepare(`SELECT * FROM approvals WHERE id=? AND action_id=? AND kind='backup'
    AND revision=? AND sha256=? AND used_at=? AND issued_at<=used_at AND used_at<expires_at
    AND revoked_at IS NULL`).get(a.approval_id,a.id,a.revision,a.sha256,a.claimed_at);
  return matches(a,a.route) && validGrant(a,grant) ? grant : null;
}

function receipt(db,a,repairId = null) {
  const id = randomUUID(), created = Date.now();
  const signature = signReceipt(a,{id,approval_id:a.approval_id,repair_id:repairId,route:a.route,created_at:created});
  db.prepare('INSERT INTO receipts VALUES (?,?,?,?,?,?,?,?,?,?)')
    .run(id,a.id,a.approval_id,repairId,a.route,a.sha256,a.bytes,a.revision,created,signature);
  db.prepare("UPDATE actions SET state='verified' WHERE id=?").run(a.id);
  return record(db,'verified',repairId ? 'Receipt repaired. Original copy preserved.' : 'Copy read back and receipt recorded.');
}

// The claim is durable before any file creation. A crash may leave a claimed
// operation, never a fresh approval for a second writer. Only this function
// opens backup.csv for writing, using exclusive creation and no overwrite.
export function execute(dir, route, id, options = {}) {
  // Verify the recorded build before taking the writer lock so Stop can
  // revoke a waiting worker's approval during the Git comparison.
  const revision = getState(dir).revision;
  const buildErrors = verifyBuild(revision);
  const claim = transaction(dir,(db,a) => {
    if (a.paused || !matches(a,route)) return blocked(db,'Paused or wrong computer. No permission consumed.');
    if (a.state !== 'ready') return record(db,'duplicate','Action already claimed. No repeat backup.');
    if (a.revision !== revision || buildErrors.length)
      return blocked(db,'Beta files do not match the recorded Git revision. Backup held.');
    if (exists(dir,'backup.csv') || !fixtureBytes(dir,'workbook.csv',a))
      return blocked(db,'Destination occupied or source changed.');
    const now = Date.now();
    if (!consume(db,a,id,'backup',now)) return blocked(db,'A valid unused backup approval is required.');
    db.prepare("UPDATE actions SET state='claimed',route=?,approval_id=?,claimed_at=? WHERE id=?")
      .run(route,id,now,a.id);
    return record(db,'claimed',route + ' route claimed the single-use approval.');
  });
  if (claim.code !== 'claimed') return claim;
  if (options.beforeWrite) process.exit(74);
  return transaction(dir,(db,a) => {
    const grant = validClaim(db,a);
    const source = fixtureBytes(dir,'workbook.csv',a);
    if (!grant || a.paused || a.dispatch_closed || a.state !== 'claimed' || a.route !== route ||
        a.approval_id !== id || a.revision !== revision || !source ||
        Date.now() < a.claimed_at || Date.now() >= grant.expires_at)
      return blocked(db,'Authority or source changed after claim. No retry.');
    try {
      const fd = openSync(join(dir,'backup.csv'),'wx',0o600);
      try {
        writeFileSync(fd,source);
        fsyncSync(fd);
      } finally { closeSync(fd); }
    } catch {
      return blocked(db,'Could not confirm a new copy. Reconcile before any further work.');
    }
    if (options.interrupt) process.exit(75);
    if (!covered(dir,a)) return blocked(db,'Readback failed. No receipt written.');
    return receipt(db,a);
  });
}

export function reconcile(dir) {
  return transaction(dir,(db,a) => {
    if (a.paused) return blocked(db,'Paused. Resume before reconciliation.');
    if (!validClaim(db,a) || !covered(dir,a))
      return blocked(db,'Missing or mismatched evidence. Do not retry this action.');
    if (a.state === 'verified') {
      if (!verify(dir).ok) return blocked(db,'Evidence conflict. No automatic repair.');
      return record(db,'verified','Checked the existing copy and receipt. No new write to the destination.');
    }
    if (!['claimed','pending'].includes(a.state) || db.prepare('SELECT 1 FROM receipts').get())
      return blocked(db,'Conflicting receipt state. No automatic changes.');
    db.prepare("UPDATE actions SET state='pending' WHERE id=?").run(a.id);
    return record(db,'pending','Partially saved — copy verified, receipt pending.');
  });
}

export function repair(dir,id) {
  const revision = getState(dir).revision;
  const buildErrors = verifyBuild(revision);
  return transaction(dir,(db,a) => {
    if (a.paused || a.state !== 'pending' || a.revision !== revision || buildErrors.length ||
        !validClaim(db,a) || !covered(dir,a) ||
        db.prepare('SELECT 1 FROM receipts').get() || !consume(db,a,id,'repair',Date.now()))
      return blocked(db,'Receipt repair needs a verified match and separate approval.');
    return receipt(db,a,id);
  });
}

function activeGrant(db,a,kind) {
  const now = Date.now();
  const grant = db.prepare(`SELECT * FROM approvals WHERE action_id=? AND kind=?
      AND sha256=? AND revision=? AND used_at IS NULL AND revoked_at IS NULL
      AND issued_at<=? AND expires_at>?`).get(a.id,kind,a.sha256,a.revision,now,now);
  return validGrant(a,grant) ? grant : null;
}

export function getState(dir) {
  const db = openLedger(dir,true);
  try {
    db.exec('BEGIN');
    const a = db.prepare('SELECT * FROM actions WHERE id=?').get(basename(dir));
    if (!a || a.id !== basename(dir) || !matches(a)) throw Error('Foreign or legacy sample. Use a fresh sample.');
    const grant = activeGrant(db,a,'backup');
    const fix = activeGrant(db,a,'repair');
    return {
      event:db.prepare('SELECT max(rowid) AS n FROM events').get().n,
      host:a.host, device:a.device, repairApproved:!!fix, repairId:fix?.id ?? null,
      id:a.id, revision:a.revision, sha256:a.sha256, bytes:a.bytes,
      paused:!!a.paused, phase:a.state, route:a.route,
      approved:!!grant, expiresAt:grant?.expires_at ?? null, approvalId:grant?.id ?? null,
      copy:regular(join(dir,'backup.csv')) === true,
      receiptId:db.prepare('SELECT id FROM receipts WHERE action_id=?').get(a.id)?.id ?? null,
      events:db.prepare('SELECT at,code,message FROM events ORDER BY rowid DESC LIMIT 30').all()
    };
  } finally { db.close(); }
}
