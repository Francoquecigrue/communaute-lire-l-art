const ROOT=require('path').resolve(__dirname,'..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const e=[];
const fs=require('fs');const css='';
for(const [n,vp] of [['m',{width:390,height:844}],['d',{width:1100,height:800}]]){
const ctx=await b.newContext({viewport:vp});
await ctx.addInitScript(()=>{if(!localStorage.getItem('lar:caps'))localStorage.setItem('lar:caps',JSON.stringify([{id:'a1',f:['pierre','an_zeus'],m:'Louvre',d:'2025-03-18',ts:1},{id:'a2',f:['monet'],m:'Orsay',d:'2025-03-19',ts:2}]))});
const p=await ctx.newPage();p.on('pageerror',x=>e.push(n+' '+x.message));
await p.route(/fonts\.googleapis/,r=>r.fulfill({contentType:'text/css',body:css}));
await p.goto('file://'+ROOT+'/index.html#accueil');await p.waitForTimeout(500);
await p.click('.hpar [data-trk="ant"]');await p.waitForTimeout(300);
await p.screenshot({path:`an_home_${n}.png`});
for(const v of ['personnages','scenes','objets','identifier','methode','quiz','collection']){await p.goto('file://'+ROOT+'/index.html#'+v);await p.waitForTimeout(500);await p.screenshot({path:`an_${v}_${n}.png`,fullPage:v!=='collection'&&n==='m'?false:false});
 console.log(n,v,await p.evaluate(()=>{const s=document.querySelector('section:not([hidden]) h2');return (s&&s.textContent)+' | '+document.querySelectorAll('section:not([hidden]) .card').length}));}
await p.goto('file://'+ROOT+'/index.html#personnages');await p.waitForTimeout(400);
await p.click('#v-personnages .card[data-id="an_zeus"]');await p.waitForTimeout(500);await p.screenshot({path:`an_dlg_${n}.png`});
console.log(await p.evaluate(()=>document.getElementById('dk').textContent+' / '+[...document.querySelectorAll('#db h3')].map(h=>h.textContent).join(',')));
await p.keyboard.press('Escape');
await p.goto('file://'+ROOT+'/index.html#identifier');await p.waitForTimeout(300);
console.log('groups',await p.evaluate(()=>[...document.querySelectorAll('#gtabs button')].map(b=>b.textContent).join(',')));
await p.goto('file://'+ROOT+'/index.html#badges');await p.waitForTimeout(400);
console.log('hdr',await p.evaluate(()=>document.querySelector('.hscore').textContent+' | '+document.getElementById('cstats').innerText.replace(/\n/g,' ')+' | '+document.querySelector('.fsum').innerText.replace(/\n/g,' ')));
await p.screenshot({path:`an_coll_${n}.png`,fullPage:true});
}
console.log(e);await b.close()})();
