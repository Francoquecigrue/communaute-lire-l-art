const ROOT=require('path').resolve(__dirname,'..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const e=[];
for(const [w,h,f] of [[390,844,'m'],[1100,900,'d']]){
const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1});
const p=await ctx.newPage();p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await p.goto('file://'+ROOT+'/index.html');await p.waitForTimeout(800);
await p.screenshot({path:`h_home_${f}.png`,fullPage:true});
await p.click('.hpar [data-trk="art"]');await p.waitForTimeout(300);
console.log(f,'art',await p.evaluate(()=>document.querySelector('.hpar [aria-pressed=true]').textContent.slice(0,10)+' | '+[...document.querySelectorAll('.ht2 b')].map(x=>x.textContent).join(',')));
await p.click('.ht2[href="#personnages"]');await p.waitForTimeout(300);
await p.screenshot({path:`h_fiches_${f}.png`});
console.log(f,'nav',await p.evaluate(()=>location.hash+' sub='+[...document.querySelectorAll('#nav a')].filter(a=>getComputedStyle(a).display!=='none'&&!a.hidden).map(a=>a.textContent).join(',')+' cur='+document.querySelector('#pnav [aria-current]')?.dataset.p));
await p.click('#capopen2');await p.waitForTimeout(200);console.log(f,'cam',await p.evaluate(()=>document.getElementById('dlg').open));await p.keyboard.press('Escape');
await p.click('#pnav [data-p="accueil"]');await p.waitForTimeout(200);await p.click('.ht2[href="#lieux"]');await p.waitForTimeout(400);
console.log(f,'lieux',await p.evaluate(()=>location.hash+' '+Math.round(document.getElementById('cven').getBoundingClientRect().top)));
await p.screenshot({path:`h_coll_${f}.png`});
await p.click('#pnav [data-p="identifier"]');await p.waitForTimeout(200);await p.screenshot({path:`h_ident_${f}.png`});
console.log(f,'sw',await p.evaluate(()=>document.documentElement.scrollWidth));
await p.goto('file://'+ROOT+'/index.html#zen');await p.waitForTimeout(400);console.log(f,'zen pnav',await p.evaluate(()=>getComputedStyle(document.getElementById('pnav')).display+' / header '+getComputedStyle(document.querySelector('body>header')).display));
await ctx.close()}
console.log(e);await b.close()})();
