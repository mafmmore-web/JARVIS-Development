// Interactive local operator only. Never expose this entry point through HTTP.
import { createInterface } from 'node:readline/promises';
import { approve, getState, runDir } from './core.mjs';
import { verifyBuild } from './verify.mjs';

async function issue() {
  const [kind,id,...extra] = process.argv.slice(2);
  if (!['backup','repair'].includes(kind) || extra.length || !process.stdin.isTTY || !process.stdout.isTTY)
    throw Error('Use an interactive terminal: node beta/operator.mjs backup|repair <sample-id>');
  const dir = runDir(id), a = getState(dir);
  if (a.paused || a.phase !== (kind === 'backup' ? 'ready' : 'pending') || verifyBuild(a.revision).length)
    throw Error('Action unavailable, paused or build mismatch.');
  const action = kind === 'backup' ? 'Copy workbook.csv once to backup.csv' :
    'Add one missing receipt to ledger.sqlite without copying';
  console.log([action, 'Sample '+a.id, 'Enrolled '+a.host+' '+a.device.slice(0,12),
    'Source SHA-256 '+a.sha256, 'Build '+a.revision, 'Valid for five minutes, one use.'].join('\n'));
  const prompt = createInterface({input:process.stdin,output:process.stdout});
  const confirmation = kind+' '+a.host+' '+id.slice(-8);
  try {
    const answer = await prompt.question('Type "'+confirmation+'" to approve, or Enter to decline: ',
      {signal:AbortSignal.timeout(60000)});
    if (answer !== confirmation) throw Error('Approval declined.');
    approve(dir,kind,300000,a);
    console.log('Single use approved. Refresh evidence in the local console.');
  } finally { prompt.close(); }
}

issue().catch(error => { console.error(error.message); process.exitCode = 1; });
