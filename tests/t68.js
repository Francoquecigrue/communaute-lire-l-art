// Réserves de missions : tirage, rotation, bouton « Changer »
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..');const F=ROOT+'/_t68.html';
fs.writeFileSync(F,fs.readFileSync(ROOT+'/index.html','utf8').replace('const zM=z=>','window.__Z={ZPOOL,zpool,zdraw,zswap};const zM=z=>'));
process.on('exit',()=>{try{fs.unlinkSync(F)}catch(e){}});
const ok=(n,v)=>console.log((v?'ok ':'ECHEC ')+n);
(async()=>{const b=await chromium.launch();const e=[];const p=await (await b.newContext({viewport:{width:360,height:740},deviceScaleFactor:1})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+F+'#zen');await p.waitForTimeout(500);const G=k=>p.evaluate(k=>JSON.parse(localStorage.getItem('lar:'+k)),k);
const r=await p.evaluate(()=>{const {ZPOOL,zpool,zdraw,zswap}=__Z,o={};const S=(k,f)=>localStorage.setItem('lar:'+k,JSON.stringify(f));
 o.pools=[zpool('@Évora')===ZPOOL.rue,zpool('@Nulle part')===ZPOOL.rue,zpool('ossosevora')===ZPOOL.eglise,zpool('guggenheim')===ZPOOL.musee,zpool('bellasartes')===ZPOOL.musee,zpool('_')===ZPOOL.musee,zpool('templeevora').every(x=>!x.v)&&zpool('templeevora').length>=36];
 o.draw=['@Évora','ossosevora','guggenheim','templeevora'].every(k=>{for(let i=0;i<150;i++){const d=zdraw(k),g={};d.forEach(x=>g[x.g]=(g[x.g]||0)+1);if(d.length!==12||new Set(d.map(x=>x.s)).size!==12||Object.keys(g).length!==5||Math.min(...Object.values(g))<2||Math.max(...Object.values(g))>3)return false}return true});
 o.vary=new Set(Array.from({length:20},()=>zdraw('@Évora').map(x=>x.s).sort().join())).size>=19;
 // trois flâneries de suite : aucune mission déjà réussie ne revient avant épuisement de son groupe
 const H={};let rep=0,n=1;for(let i=0;i<3;i++){zdraw('@Évora').forEach(x=>{if(H[x.t]){rep++}H[x.t]=n++});S('zmh',H)}o.rep=rep;
 localStorage.removeItem('lar:zmh');
 const M=zdraw('@Évora'),no=[],seen=new Set(M.map(x=>x.s));o.swap=true;for(let i=0;i<35;i++){const a=M[3];zswap(M,3,no,'@Évora');if(M[3]===a||seen.has(M[3].s)||new Set(M.map(x=>x.s)).size!==12)o.swap=false;seen.add(M[3].s)}for(let i=0;i<5;i++){const a=M[3];zswap(M,3,no,'@Évora');if(M[3]===a)o.swap=false}
 return o});
console.log(JSON.stringify(r));ok('réserves',r.pools.every(Boolean));ok('tirage équilibré',r.draw);ok('tirages variés',r.vary);ok('sans répétition sur 3 flâneries',r.rep===0);ok('changer sans doublon',r.swap);
// aucun titre tronqué, aucune fiche qui déborde
const cut=await p.evaluate(()=>{const Z=__Z.ZPOOL,out=[];const L=[...Z.rue,...Z.eglise,...Z.musee];const s=document.getElementById('zenb');const s0=s.innerHTML;for(let n=0;n<L.length;n+=12){const l=L.slice(n,n+12);while(l.length<12)l.push(L[l.length]);s.innerHTML='<div class="zs zpanel"><div class="zh"><span class="zk">x</span></div><div class="zm"><div class="zgrid">'+l.map(x=>`<button class="zt ks"><span class="ztk">1</span><span class="ztt">${x.t}</span></button>`).join('')+'</div><p class="note zc">Touchez une mission pour la lire. Pendant la visite, vous pourrez photographier ou importer des photos déjà prises.</p></div><div class="zf"><button class="btn big">Commencer</button></div></div>';[...s.querySelectorAll('.ztt')].forEach(y=>{if(y.scrollHeight>y.clientHeight+2)out.push(y.textContent)})}return out});
console.log('tronqués',cut);ok('titres entiers',!cut.length);
// parcours
await p.reload();await p.waitForTimeout(300);await p.click('[data-zs="1"]');await p.fill('.plw [data-pc="c"]','monsaraz');await p.click('.plo[data-pv="n:monsaraz"]');await p.click('[data-zs="2"]');await p.click('[data-zs="3"]');
const T=()=>p.$$eval('.ztt',x=>x.map(y=>y.textContent));const a=await T();await p.screenshot({path:'y0.png'});await p.click('[data-zo="2"]');await p.screenshot({path:'y1.png'});await p.click('[data-zch]');await p.click('[data-zclose]');const c=await T();ok('changer avant',c[2]!==a[2]&&c.filter((x,i)=>x!==a[i]).length===1);
await p.click('[data-z="go"]');ok('même grille au départ',(await T()).join()===c.join());await p.click('[data-zo="5"]');await p.screenshot({path:'y2.png'});ok('sans débordement',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await p.click('[data-zch]');const m5=(await G('zen')).M[5].t;ok('changer pendant',m5!==c[5]);await p.reload();await p.waitForTimeout(300);ok('gardé après rechargement',(await G('zen')).M[5].t===m5);
if(!await p.locator('#zphotog').count())await p.click('[data-zo="5"]');await p.setInputFiles('#zphotog',ROOT+'/img/monet.jpg');await p.waitForTimeout(400);await p.click('[data-z="keep"]');await p.click('[data-zo="5"]');ok('faite : plus de changement',!await p.locator('[data-zch]').count());await p.click('[data-zclose]');
await p.click('[data-z="end"]');await p.fill('[data-zadd]','Azulejo');await p.dispatchEvent('[data-zadd]','change');await p.waitForTimeout(150);await p.click('[data-zr="1"]');await p.click('[data-z="save"]');await p.waitForTimeout(500);const h=await G('zmh');ok('mission notée comme faite',Object.keys(h).join()===m5);
console.log(e);await b.close();process.exit(e.length?1:0)})();
