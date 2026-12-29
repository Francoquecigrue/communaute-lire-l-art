const ROOT=require('path').resolve(__dirname,'..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const e=[];
const ctx=await b.newContext({viewport:{width:390,height:844}});
await ctx.addInitScript(()=>{if(!localStorage.getItem('lar:caps'))localStorage.setItem('lar:caps',JSON.stringify([{id:'a1',f:['canova','an_psyche'],m:'Louvre',d:'2025-03-18',ts:1}]))});
const p=await ctx.newPage();p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+ROOT+'/index.html#accueil');await p.waitForTimeout(500);
// fiche neoclassicisme links
await p.evaluate(()=>open('neoclassicisme'));await p.waitForTimeout(300);
console.log('neo:',await p.evaluate(()=>[...document.querySelectorAll('#db h3')].map(h=>h.textContent+'='+(h.nextElementSibling?.innerText||'').replace(/\n/g,', ').slice(0,160)).filter(s=>/Voir|Liens|Artistes|Mouvements/.test(s)).join(' || ')));
await p.evaluate(()=>open('an_psyche'));await p.waitForTimeout(300);
console.log('psy:',await p.evaluate(()=>[...document.querySelectorAll('#db h3')].map(h=>h.textContent+'='+(h.nextElementSibling?.innerText||'').replace(/\n/g,', ').slice(0,160)).filter(s=>/Voir|Liens/.test(s)).join(' || ')));
await p.evaluate(()=>open('neoclassique'));await p.waitForTimeout(300);
console.log('arch:',await p.evaluate(()=>document.getElementById('dk').textContent));
await p.keyboard.press('Escape');
// capture suggestion
await p.click('#capopen3');await p.waitForTimeout(300);
await p.fill('#capq','canova');await p.waitForTimeout(300);await p.click('#found [data-pick="canova"]');await p.waitForTimeout(300);
console.log('sug1:',await p.evaluate(()=>document.querySelector('.capsug')?.innerText.replace(/\n/g,' | ')));
await p.click('.capsug [data-pick]');await p.waitForTimeout(300);
console.log('picks:',await p.evaluate(()=>document.getElementById('picks').innerText.replace(/\n/g,' ')),'sug after:',await p.evaluate(()=>!!document.querySelector('.capsug')));
await p.screenshot({path:'cs_m.png'});
await p.click('[data-unpick="canova"]');await p.waitForTimeout(300);
console.log('sug2:',await p.evaluate(()=>document.querySelector('.capsug')?.innerText.replace(/\n/g,' | ')));
await p.keyboard.press('Escape');
await p.goto('file://'+ROOT+'/index.html#badges');await p.waitForTimeout(400);
console.log('badge:',await p.evaluate(()=>document.querySelector('[data-badge="nret"]')?.innerText.replace(/\n/g,' ')));
console.log(e);await b.close()})();
