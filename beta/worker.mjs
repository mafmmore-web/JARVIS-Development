// Every worker must prove the enrolled local identity. This worker cannot grant an approval.
import { execute } from './core.mjs';
import { setTimeout as wait } from 'node:timers/promises';

const [dir, route, grant, mode = 'normal', epoch = '0'] = process.argv.slice(2);
try {
  if (!['normal','interrupt','before-write'].includes(mode)) throw Error('Invalid mode');
  const start = Number(epoch);
  if (!Number.isSafeInteger(start) || start > Date.now()+10000) throw Error('Invalid deadline');
  if (start > Date.now()) await wait(start-Date.now());
  const outcome = execute(dir,route,grant,{interrupt:mode==='interrupt',beforeWrite:mode==='before-write'});
  console.log(JSON.stringify(outcome));
} catch {
  console.error('Worker could not confirm the outcome. Hold this action.');
  process.exitCode = 1;
}
