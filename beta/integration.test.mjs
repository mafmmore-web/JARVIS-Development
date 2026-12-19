// Exercise the real loopback API, including server restart. No operational data.
import test from 'node:test';
import assert from 'node:assert/strict';
import { join, basename } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';
import { start } from './server.mjs';
import { createRun, approve, execute, getState, resume, runDir } from './core.mjs';
import { verify, verifyBuild } from './verify.mjs';

import { identity } from './device.mjs';
const host = identity().role;
async function local(t,id) {
  const {server,url,dir} = await start(id);
  t.after(()=>server.close());
  assert.equal(server.address().address,'127.0.0.1');
  const page = await fetch(url);
  const html = await page.text();
  const token = html.match(/name="jarvis-token" content="([^"]+)"/)?.[1];
  assert.ok(token && token !== '__TOKEN__');
  assert.ok(page.headers.get('content-security-policy').includes("frame-ancestors 'none'"));
  const headers = {'x-jarvis':token,'content-type':'application/json',origin:url};
  const request = (data,overrides={})=>fetch(url+'/api/action',{
    method:'POST',headers:{...headers,...overrides},body:JSON.stringify(data)
  });
  async function act(action,extra={}) {
    const response = await request({action,id:basename(dir),...extra});
    const data = await response.json();
    assert.equal(response.status,200,JSON.stringify(data));
    return data;
  }
  return {server,dir,request,act,url,headers};
}

test('Console limits execution to the active sample, explicit commands and local origin', async t=>{
  const {url,request,dir,act} = await local(t);
  const grant = {id:basename(dir),action:'backup'};
  assert.equal((await request({...grant,action:'approve'})).status,400);
  assert.equal((await request({...grant,action:'resume'})).status,400);
  assert.equal((await fetch(url+'/api/state')).status,403);
  assert.equal((await request(grant,{'x-jarvis':'wrong'})).status,403);
  assert.equal((await request(grant,{origin:'https://example.invalid'})).status,403);
  assert.equal((await request({...grant,destination:'another-file.csv'})).status,400);
  assert.equal((await request({...grant,route:'other'})).status,400);
  assert.equal((await request({...grant,id:randomUUID()})).status,409);
  assert.equal(runDir(basename(dir)),dir);
  assert.throws(()=>runDir('../sample'),{name:'Error',message:'Invalid sample identifier.'});
  assert.equal(getState(dir).approved,false);
  const denied = await act('backup',{expectedApproved:false});
  assert.equal(denied.result.code,'blocked');
  assert.equal(denied.state.copy,false);
  assert.equal(denied.state.receiptId,null);
  approve(dir);
  assert.equal((await request({...grant,action:'backup',expectedApproved:false})).status,409);
  assert.equal(existsSync(join(dir,'backup.csv')),false);
  assert.equal((await act('revoke')).state.approved,false);
  const replacement=await act('new');
  assert.notEqual(replacement.state.id,grant.id);
  assert.equal((await request(grant)).status,409);
});

test('Console race shares one approval. Replaying cannot add another receipt', async t=>{
  const {act,dir} = await local(t);
  approve(dir);
  const raced = await act('race',{expectedApproved:true});
  assert.deepEqual(raced.result.outcomes.sort(),['duplicate','verified']);
  const other = await act('backup',{expectedApproved:false,route:host});
  assert.equal(other.result.code,'duplicate');
  assert.equal(other.state.receiptId,raced.state.receiptId);
  const v = (await act('verify')).state.verification;
  assert.equal(v.ok,true,v.errors.join(', '));
});

test('Pause before a scheduled race prevents either worker from creating a copy', async t=>{
  const {act,dir} = await local(t);
  approve(dir);
  const racing = act('race',{expectedApproved:true});
  await new Promise(resolve=>setTimeout(resolve,60));
  assert.equal((await act('pause')).state.paused,true);
  const end = await racing;
  assert.deepEqual(end.result.outcomes,['blocked','blocked']);
  assert.equal(getState(dir).copy,false);
  resume(dir);
  assert.equal(getState(dir).approved,false);
});

test('Restart the console after losing confirmation. Repair preserves original bytes',async t=>{
  const {act,server,dir} = await local(t);
  approve(dir);
  const lost=await act('interrupt',{route:host,expectedApproved:true});
  assert.equal(lost.result.code,'interrupted');
  assert.equal(lost.state.phase,'claimed');
  assert.equal(lost.state.receiptId,null);
  const before=readFileSync(join(dir,'backup.csv'));
  await new Promise(resolve=>server.close(resolve));
  const reopened=await local(t,basename(dir));
  assert.equal((await reopened.act('reconcile')).state.phase,'pending');
  assert.equal((await reopened.act('repair')).state.receiptId,null);
  approve(dir,'repair');
  assert.ok((await reopened.act('repair')).state.receiptId);
  const proof=(await reopened.act('verify')).state.verification;
  assert.equal(proof.ok,true,proof.errors.join(', '));
  assert.deepEqual(before,readFileSync(join(dir,'backup.csv')));
});

test('Evidence verification is read-only and rejects a substituted Git commit',()=>{
  const dir=createRun();
  const id=approve(dir);
  assert.equal(execute(dir,host,id).code,'verified');
  const path=join(dir,'ledger.sqlite');
  const before=readFileSync(path);
  const proof=verify(dir);
  assert.equal(proof.ok,true,proof.errors.join(', '));
  assert.deepEqual(before,readFileSync(path));
  assert.ok(verifyBuild('0'.repeat(40)).length);
  const db=new DatabaseSync(path);
  try {
    const bad='0'.repeat(40);
    for (const table of ['actions','approvals','receipts'])
      db.prepare('UPDATE '+table+' SET revision=?').run(bad);
  } finally {db.close();}
  const changed=verify(dir);
  assert.equal(changed.ok,false);
  assert.ok(changed.errors.some(e=>e.startsWith('Git')));
});

test('A mismatched Git revision blocks dispatch before any copy or receipt',()=>{
  const dir=createRun();
  const id=approve(dir);
  const db=new DatabaseSync(join(dir,'ledger.sqlite'));
  try {
    for (const table of ['actions','approvals'])
      db.prepare('UPDATE '+table+' SET revision=?').run('0'.repeat(40));
  } finally {db.close();}
  assert.equal(execute(dir,host,id).code,'blocked');
  assert.equal(getState(dir).receiptId,null);
  assert.equal(existsSync(join(dir,'backup.csv')),false);
});
