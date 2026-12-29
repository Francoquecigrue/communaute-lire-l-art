const ROOT=require('path').resolve(__dirname,'..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const e=[];const p=await (await b.newContext({viewport:{width:375,height:740}})).newPage();p.setDefaultTimeout(8000);p.on('pageerror',x=>e.push(x.message));
await p.addInitScript(()=>{localStorage.setItem('lar:caps',JSON.stringify([{id:'b',f:['mondrian'],d:'2025-03-21',m:'Kanal',ts:2}]));localStorage.setItem('lar:lastm','"Kanal"')});
await p.goto('file://'+ROOT+'/index.html#lieux');await p.waitForTimeout(500);console.log(await p.$$eval('#cven>.list .card',x=>x.map(y=>y.innerText)));
await p.click('#cven [data-ven="kanal"]');await p.waitForTimeout(200);await p.screenshot({path:'kanal.png'});await p.keyboard.press('Escape');
await p.click('#capopen2');console.log(await p.$$eval('.plw select',x=>x.map(s=>s.selectedOptions[0].textContent)));console.log(e);await b.close()})();
