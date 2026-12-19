// Windows-only enrollment for this isolated checkout. No network, raw hardware
// identifiers, account names or caller-supplied identity enter the ledger.
import { createHash, createPrivateKey, createPublicKey, generateKeyPairSync,
  sign, verify } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { lstatSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const file = join(import.meta.dirname, '.device.dpapi');
const validRole = role => role === 'desktop' || role === 'laptop';
const encode = value => Buffer.from(JSON.stringify(value));
const digest = data => createHash('sha256').update(data).digest('hex');
const pub = key => createPublicKey(key).export({type:'spki',format:'der'}).toString('base64');
const key = bytes => createPrivateKey({key:Buffer.from(bytes,'base64'),type:'pkcs8',format:'der'});

// Use the signed-in Windows profile, installation and checkout, never a mutable
// environment label. The private material crosses only an anonymous local pipe.
function dpapi(operation, payload) {
  if (process.platform !== 'win32' || !['Protect','Unprotect'].includes(operation))
    throw Error('Windows user protection is required.');
  const script = `
    $ErrorActionPreference='Stop'
    Add-Type -AssemblyName System.Security
    $id=[Microsoft.Win32.Registry]::GetValue('HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography','MachineGuid',$null)
    if (-not $id -or [guid]$id -eq [guid]::Empty) {throw 'Installation missing'}
    $data=[Convert]::FromBase64String([Console]::ReadLine())
    $entropy=[Text.Encoding]::UTF8.GetBytes('J32-beta-v1|'+$id+'|'+[Console]::ReadLine())
    $result=[Security.Cryptography.ProtectedData]::${operation}($data,$entropy,'CurrentUser')
    [Console]::Write([Convert]::ToBase64String($result))
  `;
  try {
    const location = digest(realpathSync(import.meta.dirname).toLowerCase());
    const out = execFileSync('C:/Windows/System32/WindowsPowerShell/v1.0/powershell.exe',
      ['-NoProfile','-NonInteractive','-Command',script],
      {windowsHide:true, timeout:12000, stdio:'pipe', maxBuffer:16384,
       input:payload.toString('base64')+'\n'+location+'\n'});
    if (!out.length) throw Error();
    return Buffer.from(out.toString('ascii'),'base64');
  } catch { throw Error('Device protection unavailable. Use the enrolled Windows profile and checkout.'); }
}

export function enroll(role) {
  if (!validRole(role) || lstatSync(file,{throwIfNoEntry:false}))
    throw Error('Choose desktop or laptop on a fresh checkout. Existing enrollment is never replaced.');
  const makeKey = () => generateKeyPairSync('ed25519').privateKey
    .export({format:'der',type:'pkcs8'}).toString('base64');
  const plain = encode({version:1,role,device:makeKey(),operator:makeKey()});
  const blob = dpapi('Protect',plain);
  if (!dpapi('Unprotect',blob).equals(plain)) throw Error('Protection check failed.');
  writeFileSync(file,blob,{flag:'wx',mode:0o600});
  return identity();
}

let cache;
function local() {
  const info = lstatSync(file,{throwIfNoEntry:false});
  if (!info?.isFile() || info.nlink !== 1 || info.size > 16384 || realpathSync(file) !== file)
    throw Error('Missing or unsafe device enrollment. See beta/README.md.');
  const blob = readFileSync(file);
  if (cache) {
    if (!cache.blob.equals(blob)) throw Error('Enrollment changed. Stop this process.');
    return cache;
  }
  const data = JSON.parse(dpapi('Unprotect',blob));
  if (data.version !== 1 || !validRole(data.role)) throw Error('Invalid device enrollment.');
  const device = key(data.device), operator = key(data.operator);
  if (device.asymmetricKeyType !== 'ed25519' || operator.asymmetricKeyType !== 'ed25519' ||
      pub(device) === pub(operator)) throw Error('Invalid signing keys.');
  const id = digest(encode(['J32',data.role,pub(device),pub(operator)]));
  const identity = Object.freeze({role:data.role,id});
  cache = {blob,device,operator,identity};
  return cache;
}

export function identity() { return local().identity; }
export function matches(a, route = a.host) {
  const current = identity();
  return current.role === route && current.role === a.host && current.id === a.device;
}

function scope(a) {
  return [a.id,a.device,a.host,a.revision,a.sha256,a.bytes,'workbook.csv','backup.csv'];
}
function grantMessage(a,g) {
  return encode(['J32/grant/1',...scope(a),g.id,g.kind,g.issued_at,g.expires_at]);
}
function receiptMessage(a,r) {
  return encode(['J32/receipt/1',...scope(a),r.id,r.approval_id,r.repair_id,r.route,
    r.created_at,a.claimed_at]);
}
export function signGrant(a,g) {
  if (!matches(a)) throw Error('Wrong computer.');
  return sign(null,grantMessage(a,g),local().operator).toString('base64');
}
export function validGrant(a,g) {
  return !!g && matches(a) && g.action_id === a.id && g.revision === a.revision &&
    g.sha256 === a.sha256 && Number.isSafeInteger(g.issued_at) && Number.isSafeInteger(g.expires_at) &&
    g.expires_at > g.issued_at && g.expires_at - g.issued_at <= 300000 &&
    typeof g.signature === 'string' && /^[a-zA-Z0-9+/]{86}==$/.test(g.signature) &&
    verify(null,grantMessage(a,g),createPublicKey(local().operator),Buffer.from(g.signature,'base64'));
}
export function signReceipt(a,r) {
  if (!matches(a,r.route)) throw Error('Wrong computer.');
  return sign(null,receiptMessage(a,r),local().device).toString('base64');
}
export function validReceipt(a,r) {
  return matches(a,r.route) && typeof r.signature === 'string' && /^[a-zA-Z0-9+/]{86}==$/.test(r.signature) &&
    verify(null,receiptMessage(a,r),createPublicKey(local().device),Buffer.from(r.signature,'base64'));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd,role,...extra] = process.argv.slice(2);
  if (extra.length || !(cmd === 'enroll' || (cmd === 'status' && !role)))
    throw Error('Use status or enroll desktop|laptop');
  const current = cmd === 'enroll' ? enroll(role) : identity();
  console.log('Enrolled '+current.role+' · '+current.id.slice(0,12));
}
