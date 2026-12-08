// Segundo monitor: simula telas estendidas, espelhadas, permissão negada e permissão pedida.
// Uso: node projecao-biblica/test/screens.mjs
import {createRequire} from 'node:module';
const require = createRequire(import.meta.url);
const {chromium} = require('playwright');
const b = await chromium.launch();
import {dirname, join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
const F = pathToFileURL(join(dirname(dirname(fileURLToPath(import.meta.url))), 'dist/projecao-biblica-bdj.html')).href;
let fails = 0;
async function run(label, init, expFeat, expToast) {
  const c = await b.newContext({viewport:{width:1366,height:768}});
  await c.addInitScript(init);
  const p = await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto(F); await p.waitForTimeout(300);
  await p.evaluate(() => { window.__opened = []; const o = window.open; window.open = (u,n,f) => { window.__opened.push(f); return o.call(window,u,n,f); }; });
  await p.click('#open'); await p.waitForTimeout(600);
  const feat = await p.evaluate(() => window.__opened.join(' ; ')), msg = await p.textContent('#toast');
  const good = feat.includes(expFeat) && msg.replace(/\u00a0/g, ' ').includes(expToast) && !errs.length;
  if (!good) fails++;
  console.log(`${good ? '✔' : '✘'} ${label}: ${msg}`);
  await c.close();
}
const two = `const sc2={availLeft:1920,availTop:0,availWidth:1920,availHeight:1080,isPrimary:false}, sc1={availLeft:0,availTop:0,availWidth:1920,availHeight:1040,isPrimary:true};`;
await run('ESTENDIDO+PERMITIDO', two+`Object.defineProperty(screen,'isExtended',{get:()=>true});window.getScreenDetails=async()=>({screens:[sc1,sc2],currentScreen:sc1});const q=navigator.permissions.query.bind(navigator.permissions);navigator.permissions.query=async d=>d.name==='window-management'?{state:'granted'}:q(d);`, 'left=1920,top=0,width=1920', 'segundo monitor');
await run('ESPELHADO', `Object.defineProperty(screen,'isExtended',{get:()=>false});window.getScreenDetails=async()=>({screens:[],currentScreen:null});`, 'width=960', 'Windows + P');
await run('NEGADO', `Object.defineProperty(screen,'isExtended',{get:()=>true});window.getScreenDetails=async()=>{throw new Error('x')};const q=navigator.permissions.query.bind(navigator.permissions);navigator.permissions.query=async d=>d.name==='window-management'?{state:'denied'}:q(d);`, 'width=960', 'cadeado');
await run('PEDIU, DEMOROU', two+`Object.defineProperty(screen,'isExtended',{get:()=>true});window.getScreenDetails=()=>new Promise(r=>setTimeout(()=>r({screens:[sc1,sc2],currentScreen:sc1}),100));Object.defineProperty(navigator,'userActivation',{get:()=>({isActive:false})});const q=navigator.permissions.query.bind(navigator.permissions);navigator.permissions.query=async d=>d.name==='window-management'?{state:'prompt'}:q(d);`, '', 'Clique para abrir');
await b.close();
process.exit(fails ? 1 : 0);
