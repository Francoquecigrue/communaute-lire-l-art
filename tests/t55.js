const ROOT=require('path').resolve(__dirname,'..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const e=[];
await Promise.all(['Musée des Beaux-Arts de Bilbao','Musée Guggenheim Bilbao','Église San Antón','Théâtre Arriaga','Musée Bonnat-Helleu'].map(async m=>{const p=await (await b.newContext({viewport:{width:360,height:667}})).newPage();p.setDefaultTimeout(15000);p.on('pageerror',x=>e.push(x.message));
await p.addInitScript(m=>localStorage.setItem('lar:lastm',JSON.stringify(m)),m);await p.goto('file://'+ROOT+'/index.html#zen');await p.waitForTimeout(500);for(const k of [1,2,3])await p.click(`[data-zs="${k}"]`);
console.log(m,await p.$$eval('.ztt',x=>JSON.stringify([x.length,'tronquees:',x.filter(y=>y.scrollHeight>y.clientHeight+2).map(y=>y.textContent)])),await p.$eval('.zm',x=>x.scrollHeight>x.clientHeight+1))}));
console.log(e);await b.close()})();
