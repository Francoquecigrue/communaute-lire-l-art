const ROOT=require('path').resolve(__dirname,'..');
const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const e=[];const U='file://'+ROOT+'/index.html',I=ROOT+'/img/';
const p=await (await b.newContext({viewport:{width:360,height:667}})).newPage();p.setDefaultTimeout(8000);p.on('pageerror',x=>e.push(x.message));
// photo ancienne sans empreinte
const old='data:image/jpeg;base64,'+fs.readFileSync(I+'turner.jpg').toString('base64');
await p.addInitScript(o=>{if(!localStorage.getItem('lar:caps')){localStorage.setItem('lar:caps',JSON.stringify([{id:'old',f:['turner'],d:'2025-03-20',m:'Kanal',ts:1}]));localStorage.setItem('lar:th:old',JSON.stringify(o))}},old);
await p.goto(U+'#accueil');await p.waitForTimeout(400);
const add=async(f,save)=>{await p.click('#capopen2');await p.setInputFiles('#photog',f);await p.waitForSelector('.shot img');await p.waitForTimeout(500);const r=[await p.innerText('#capdup'),await p.innerText('#capsave')];if(save){await p.fill('#capq','Monet');await p.click('#found .chip');r.push('apres redraw:'+await p.innerText('#capsave'));await p.click('#capsave');await p.waitForTimeout(500)}return r};
console.log('nouvelle',await add(I+'monet.jpg',1));console.log('identique',await add('dup_same.jpg',0));await p.screenshot({path:'dup.png'});await p.click('#dclose');
console.log('reduite',await add('dup_small.jpg',1));console.log('ancienne',await add(I+'turner.jpg',0));await p.click('#dclose');
console.log('empreinte',await p.evaluate(()=>JSON.parse(localStorage.getItem('lar:caps')).map(c=>(c.h||'').length)));
// flânerie
await p.goto(U+'#zen');await p.waitForTimeout(300);for(const k of [1,2,3])await p.click(`[data-zs="${k}"]`);await p.click('[data-z="go"]');
await p.click('[data-zo="0"]');await p.setInputFiles('#zphoto','dup_small.jpg');await p.waitForSelector('#zdup');await p.waitForTimeout(500);console.log('zen collection',await p.innerText('#zdup'));await p.screenshot({path:'dupz.png'});await p.click('[data-z="drop"]');await p.click('[data-zclose]').catch(()=>{});
await p.setInputFiles('#zmulti',[I+'degas.jpg',I+'degas.jpg']);await p.waitForSelector('#zdup',{state:'attached'});await p.waitForTimeout(400);console.log('zen 1:',await p.innerText('#zdup'));await p.click('[data-zq="0"]');await p.waitForTimeout(500);console.log('zen 2:',await p.innerText('#zdup'));
console.log(e);
// faux positifs : toutes les images du guide deux à deux
const files=fs.readdirSync(I).filter(f=>f.endsWith('.jpg'));const src=fs.readFileSync(ROOT+'/src/template.html','utf8');const a=src.indexOf('function phash('),z=src.indexOf('async function findDup');
const q=await b.newPage();await q.goto('about:blank');await q.evaluate(s=>{window.eval(s.replace('const psame','window.psame')+';window.phash=phash')},src.slice(a,z));
const hs=[];for(let i=0;i<files.length;i+=40)hs.push(...await q.evaluate(L=>Promise.all(L.map(x=>phash(x))),files.slice(i,i+40).map(f=>'data:image/jpeg;base64,'+fs.readFileSync(I+f).toString('base64'))));
const pr=await q.evaluate(h=>{const o=[];for(let i=0;i<h.length;i++)for(let j=0;j<i;j++)if(psame(h[i],h[j]))o.push([i,j]);return o},hs);
console.log(files.length,'images, paires jugees identiques:',pr.map(x=>files[x[0]]+'='+files[x[1]]));
await b.close()})();
