import { execFile } from 'node:child_process';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { createRun, getState, pause, reconcile, repair, resume, revoke, runDir } from './core.mjs';
import { verify } from './verify.mjs';

const spawnWorker = promisify(execFile);
export async function worker(dir,route,id,mode='normal',start=0) {
  try {
    const args = [join(import.meta.dirname,'worker.mjs'),dir,route,id ?? '',mode,String(start)];
    const response = await spawnWorker(process.execPath,args,{windowsHide:true,timeout:20000});
    return JSON.parse(response.stdout);
  } catch (e) {
    if (e.code === 75 && mode === 'interrupt') return {code:'interrupted',message:'Worker stopped before the receipt. Reconcile the destination.'};
    return {code:'unknown',message:'Worker outcome unknown. Inspect this sample before continuing.'};
  }
}

export function publicState(dir) {
  const {approvalId, repairId, ...state} = getState(dir);
  return {...state, verification:null};
}

export async function dispatch(dir,action,route) {
  const initial = getState(dir);
  route ??= initial.host;
  const id = initial.approvalId;
  let result, verification = null;
  if (['backup','race','interrupt','repair','reconcile'].includes(action) && route !== initial.host) {
    result = {code:'blocked',message:'Requested computer does not match the enrolled device.'};
  } else if (initial.paused && !['resume','revoke'].includes(action)) {
    result = {code:'blocked',message:'Paused. Resume explicitly before continuing.'};
  } else {
    switch(action) {
      case 'revoke': result = revoke(dir,id ?? initial.repairId); break;
      case 'pause': result = pause(dir); break;
      case 'resume': result = resume(dir); break;
      case 'backup':
      case 'interrupt':
        result = await worker(dir,route,id,action === 'interrupt' ? 'interrupt' : 'normal');
        break;
      case 'race': {
        const start = Date.now()+500;
        const outcomes = await Promise.all([0,1].map(()=>worker(dir,route,id,'normal',start)));
        const codes = outcomes.map(x=>x.code);
        const success = codes.includes('verified') && codes.includes('duplicate');
        const code = success ? 'verified' : codes[0] === codes[1] ? codes[0] : 'unknown';
        result = {code,message:'Local worker 1: '+codes[0]+'. Local worker 2: '+codes[1]+'.',outcomes:codes};
        break;
      }
      case 'reconcile': result = reconcile(dir); break;
      case 'repair': {
        // Consume only an existing receipt grant. The console cannot issue it.
        result = repair(dir,initial.repairId);
        break;
      }
      case 'verify':
        verification = verify(dir);
        result = verification.ok ? {code:'verified',message:'Independent check passed. File, approval, receipt and Git revision match.'}
          : {code:'blocked',message:verification.errors[0] ?? 'Independent check incomplete.'};
        break;
      default: throw Error('Unknown action.');
    }
  }
  return {state:{...publicState(dir),verification},result};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [action, id, route] = process.argv.slice(2);
    if (!action || action === 'help') {
      console.log('node beta/cli.mjs new | <command> <sample-id> [desktop|laptop]');
      console.log('Commands: state revoke pause resume backup race interrupt reconcile repair verify');
    } else {
      if (route && !['desktop','laptop'].includes(route)) throw Error('Unknown route.');
      const dir = action === 'new' ? createRun() : runDir(id);
      const outcome = ['new','state'].includes(action) ? {state:publicState(dir)} : await dispatch(dir,action,route);
      console.log(JSON.stringify(outcome,null,2));
      if (['blocked','unknown'].includes(outcome.result?.code)) process.exitCode = 2;
    }
  } catch {
    console.error('Action refused. Check the sample ID, state, approval and local Git checkout.');
    process.exitCode = 1;
  }
}
