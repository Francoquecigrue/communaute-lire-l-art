const ROOT=require('path').resolve(__dirname,'..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const e=[];
const ctx=await b.newContext({viewport:{width:390,height:844}});
await ctx.addInitScript(()=>{if(!localStorage.getItem('lar:caps'))localStorage.setItem('lar:caps',JSON.stringify([{id:'a1',f:['voute','gothique'],m:'Chartres',d:'2025-03-18',ts:1}]))});
const p=await ctx.newPage();p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+ROOT+'/index.html#accueil');await p.waitForTimeout(500);
await p.click('.hpar [data-trk="arc"]');await p.waitForTimeout(400);
await p.screenshot({path:'arc_home.png'});
console.log('tiles:',await p.evaluate(()=>document.querySelector('.hgr').innerText.replace(/\n/g,' ')));
for(const v of ['personnages','scenes','objets']){await p.goto('file://'+ROOT+'/index.html#'+v);await p.waitForTimeout(400);
 console.log(v,await p.evaluate(v=>[...document.querySelectorAll('#v-'+v+' h3')].map(h=>h.textContent.trim().slice(0,40)).join(' / '),v));}
await p.screenshot({path:'arc_obj.png'});
await p.goto('file://'+ROOT+'/index.html#identifier');await p.waitForTimeout(300);
console.log('groups:',await p.evaluate(()=>[...document.querySelectorAll('#gtabs button')].map(b=>b.textContent).join(',')));
await p.goto('file://'+ROOT+'/index.html#methode');await p.waitForTimeout(300);
console.log('meth:',await p.evaluate(()=>document.querySelector('#metharc h2').textContent+' visible='+!document.getElementById('metharc').hidden));
await p.goto('file://'+ROOT+'/index.html#quiz');await p.waitForTimeout(300);
for(let i=0;i<20;i++){const q=await p.evaluate(()=>document.querySelector('#v-quiz').innerText.slice(0,120).replace(/\n/g,' '));if(i<3)console.log('q',q);const btn=await p.$('#v-quiz .opts button, #v-quiz [data-opt]');if(btn){await btn.click();await p.waitForTimeout(80)}const nx=await p.$('#qnext');if(nx&&await nx.isVisible()){await nx.click();await p.waitForTimeout(80)}}
await p.goto('file://'+ROOT+'/index.html#objets');await p.waitForTimeout(300);await p.click('#v-objets .card[data-id="ar_gare"]');await p.waitForTimeout(300);console.log('dk:',await p.evaluate(()=>document.getElementById('dk').textContent));await p.screenshot({path:'arc_dlg.png'});
await p.keyboard.press('Escape');
await p.goto('file://'+ROOT+'/index.html#collection');await p.waitForTimeout(500);
console.log('fsum:',await p.evaluate(()=>document.querySelector('.fsum').innerText.replace(/\n/g,' ')));
console.log('badges arc:',await p.evaluate(()=>[...document.querySelectorAll('h4.bgh')].map(h=>h.textContent).join(' | ')));
console.log('pts:',await p.evaluate(()=>document.querySelector('.hscore')?.textContent));
console.log(e);await b.close()})();
