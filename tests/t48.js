const ROOT=require('path').resolve(__dirname,'..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const e=[];
const p=await (await b.newContext({viewport:{width:360,height:740}})).newPage();p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+ROOT+'/index.html#accueil');await p.waitForTimeout(400);
for(const [n,l] of [['photog','Galerie'],['photo','Appareil photo']]){
 await p.click('#capopen3');await p.waitForTimeout(300);if(n==='photog')await p.screenshot({path:'cap1.png'});
 const [fc]=await Promise.all([p.waitForEvent('filechooser'),p.click(`.srcs label:has(#${n})`)]);
 console.log(l,'capture=',await fc.element().getAttribute('capture'));
 await fc.setFiles(ROOT+'/img/monet.jpg');await p.waitForSelector('.shot img');await p.waitForTimeout(400);
 console.log('apercu',await p.$eval('.shot img',i=>i.naturalWidth));if(n==='photog')await p.screenshot({path:'cap2.png'});
 await p.reload();await p.waitForTimeout(400)}
console.log(e);await b.close()})();
