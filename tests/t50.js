const ROOT=require('path').resolve(__dirname,'..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const e=[];
for(const id of ['zphotog','zphoto']){const p=await (await b.newContext({viewport:{width:360,height:640}})).newPage();p.setDefaultTimeout(8000);p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+ROOT+'/index.html#collection');await p.waitForTimeout(500);await p.click('#zenopen');
for(const k of [1,2,3])await p.click(`[data-zs="${k}"]`);await p.click('[data-z="go"]');await p.click('[data-zo="1"]');await p.waitForTimeout(200);
if(id==='zphotog')await p.screenshot({path:'zen360.png'});
const [fc]=await Promise.all([p.waitForEvent('filechooser'),p.click(`label:has(#${id})`)]);console.log(id,'capture=',await fc.element().getAttribute('capture'));
await fc.setFiles(ROOT+'/img/monet.jpg');await p.waitForSelector('[data-z="keep"]');await p.click('[data-z="keep"]');await p.waitForTimeout(300);
console.log('missions remplies',await p.$$eval('.zt.on',x=>x.length))}
console.log(e);await b.close()})();
