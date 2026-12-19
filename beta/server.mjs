// Disposable local UI. No external listener, connectors, supplied paths or imported data.
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRun, runDir } from './core.mjs';
import { dispatch, publicState } from './cli.mjs';

const page = readFileSync(join(import.meta.dirname,'index.html'),'utf8');
const commands = new Set(['new','approve','revoke','pause','resume','backup','race','interrupt','reconcile','repair','verify']);

export async function start(runId) {
  let dir = runId ? runDir(runId) : createRun();
  publicState(dir);
  const token = randomBytes(32).toString('base64url');
  const html = page.replaceAll('__TOKEN__',token);
  let busy = false;
  const host = '127.0.0.1';
  const server = createServer({requestTimeout:10000,headersTimeout:8000},async (req,res) => {
    const address = host + ':' + server.address().port;
    const reply = (status,body) => {
      res.writeHead(status,{'Content-Type':typeof body === 'string' ? 'text/html; charset=utf-8' : 'application/json; charset=utf-8'});
      res.end(typeof body === 'string' ? body : JSON.stringify(body));
    };
    const fail=(status,error)=>reply(status,{error});
    res.setHeader('Cache-Control','no-store');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('Content-Security-Policy',
      "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; connect-src 'self'; img-src data:; "+
      "script-src 'nonce-"+token+"'; style-src 'nonce-"+token+"'; style-src-attr 'unsafe-inline'");
    if (req.headers.host !== address || (req.headers.origin && req.headers.origin !== 'http://'+address))
      return fail(403,'Local requests only.');
    if (req.url === '/' && req.method === 'GET') return reply(200,html);
    if (req.headers['x-jarvis'] !== token) return fail(403,'Reopen the local console.');
    try {
      if (req.url === '/api/state' && req.method === 'GET')
        return reply(200,{state:publicState(dir),result:null});
      if (req.url !== '/api/action' || req.method !== 'POST') return fail(404,'Unknown request.');
      if (req.headers.origin !== 'http://'+address || req.headers['content-type']?.split(';')[0] !== 'application/json')
        return fail(403,'Invalid local action.');
      let raw = '';
      for await (const part of req) {
        raw += part;
        if (raw.length>1024) return fail(413,'Request too large.');
      }
      let input;
      try { input = JSON.parse(raw); }
      catch { return fail(400,'Malformed request.'); }
      if (!input || !commands.has(input.action) ||
          Object.keys(input).some(k=>!['action','id','route','expectedApproved'].includes(k)) ||
          ('route' in input && !['desktop','laptop'].includes(input.route)))
        return fail(400,'Unknown command or parameter.');
      const current = publicState(dir);
      if (input.id !== current.id) return fail(409,'Sample changed. Refresh this tab.');
      if (['backup','race','interrupt'].includes(input.action) && input.expectedApproved !== current.approved)
        return fail(409,'Approval changed. Refresh before starting a worker.');
      if (busy && input.action !== 'pause') return fail(409,'Another action is in progress.');
      if (input.action === 'new') {
        if (current.paused) return fail(409,'Resume before starting a new sample.');
        dir = createRun();
        return reply(200,{state:publicState(dir),result:{code:'ready',message:'New sample ready. Previous files retained.'}});
      }
      const isPause = input.action === 'pause';
      if (!isPause) busy = true;
      try {
        reply(200,await dispatch(dir,input.action,input.route));
      } finally { if (!isPause) busy = false; }
    } catch {
      fail(409,'Action held. Check the sample, current approval and Git revision before continuing.');
    }
  });
  return await new Promise((resolveStart,reject)=>{
    server.once('error',reject);
    server.listen(0,host,()=>resolveStart({server,url:'http://'+host+':'+server.address().port,dir}));
  });
}

if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const options = process.argv.slice(2);
  const open = options[0] === '--open';
  if (open) options.shift();
  const runId = options[0] === '--run' ? options[1] : undefined;
  if (options.length && (!runId || options.length!==2)) throw Error('Usage: node beta/server.mjs [--open] [--run sample-id]');
  const {url,dir,server} = await start(runId);
  console.log('JARVIS | isolated enforcement beta');
  console.log(url);
  console.log('Synthetic sample ' + publicState(dir).id);
  console.log('Press Ctrl+C to stop this local server.');
  if (open && process.platform === 'win32') {
    execFile(join(process.env.SystemRoot,'explorer.exe'), [url], {windowsHide:true}, error=>{
      if (error && error.code !== 1) console.warn('Open the local URL printed above in your browser.');
    });
  }
  process.once('SIGINT',()=>server.close());
}
