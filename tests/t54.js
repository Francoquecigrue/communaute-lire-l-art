const ROOT=require('path').resolve(__dirname,'..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const e=[];const U='file://'+ROOT+'/index.html';
for(const h of [667,740]){const p=await (await b.newContext({viewport:{width:360,height:h}})).newPage();p.setDefaultTimeout(8000);p.on('pageerror',x=>e.push(x.message));
await p.addInitScript(()=>{if(!localStorage.getItem('lar:lastm'))localStorage.setItem('lar:lastm','"Musée des Beaux-Arts de Bilbao"')});
await p.goto(U+'#zen');await p.waitForTimeout(400);await p.click('[data-zs="1"]');console.log(await p.$$eval('.plw select',x=>x.map(s=>s.selectedOptions[0].textContent)));
await p.click('[data-zs="2"]');await p.click('[data-zs="3"]');console.log(await p.$$eval('.zt',x=>x.map(y=>y.textContent)));await p.screenshot({path:`f1_${h}.png`});
await p.click('[data-z="go"]');await p.click('[data-zo="11"]');await p.waitForTimeout(150);await p.screenshot({path:`f2_${h}.png`});await p.setInputFiles('#zphoto',ROOT+'/img/monet.jpg');await p.waitForSelector('#znote');await p.click('[data-z="keep"]');
await p.click('[data-z="end"]');await p.screenshot({path:`f3_${h}.png`});await p.click('[data-zr="1"]');await p.waitForTimeout(150);await p.screenshot({path:`f4_${h}.png`});
const o=await p.$eval('.zm',m=>[m.scrollHeight,m.clientHeight]);console.log('fin',o)}
// visite commencée avec l'ancienne liste
const p=await (await b.newContext()).newPage();p.setDefaultTimeout(8000);p.on('pageerror',x=>e.push(x.message));await p.addInitScript(()=>localStorage.setItem('lar:zen',JSON.stringify({phase:'visit',ven:'guggenheim',other:'',an:'fin',d:'2025-03-24',ts:1,m:{0:{img:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',note:'',f:[]}},fav:null,open:null,rs:0})));
await p.goto(U+'#zen');await p.waitForTimeout(400);console.log('ancienne',await p.$$eval('.zt',x=>x.length+' '+x[7].textContent));
console.log(e);await b.close()})();
