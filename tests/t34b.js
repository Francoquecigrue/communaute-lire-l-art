const ROOT=require('path').resolve(__dirname,'..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const e=[];
const IM=['reliquaire','vitrail','retable','chapiteau'].map(x=>ROOT+'/img/'+x+'.jpg');
for(const [w,h,f] of [[375,667,'s'],[390,844,'m'],[1100,800,'d']]){
const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1});
const p=await ctx.newPage();p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await p.goto('file://'+ROOT+'/index.html#collection');await p.waitForTimeout(600);
await p.click('#zenopen');await p.waitForTimeout(200);
const chk=async n=>{const r=await p.evaluate(()=>{const m=document.querySelector('.zm');return [document.documentElement.scrollHeight,innerHeight,m.scrollHeight,m.clientHeight]});const bad=r[0]>r[1]+1||r[2]>r[3]+1;if(bad)console.log(f,n,'OVERFLOW '+r);await p.screenshot({path:`zm_${f}_${n}.png`})};
await chk('0');await p.click('[data-zs="1"]');await p.click('[data-zs="2"]');await p.click('[data-zs="3"]');await chk('panel0');
await p.click('[data-zo="2"]');await chk('mcard');await p.click('[data-zclose]');await p.click('[data-z="go"]');
await p.click('[data-zo="1"]');await chk('open');await p.setInputFiles('#zphoto',IM[0]);await p.waitForTimeout(700);await chk('pend');await p.fill('#znote','Maman');await p.click('[data-z="keep"]');await p.waitForTimeout(200);
await p.setInputFiles('#zmulti',IM.slice(1));await p.waitForTimeout(1500);await chk('sort');
await p.click('[data-zq="0"]');await p.click('[data-z="qskip"]');await p.click('[data-zq="8"]');await p.waitForTimeout(200);
await chk('panel3');
console.log(f,'filled',await p.evaluate(()=>document.querySelectorAll('.zt.on').length));
await p.reload();await p.waitForTimeout(700);console.log(f,'reload filled',await p.evaluate(()=>document.querySelectorAll('.zt.on').length));
await p.click('[data-z="end"]');await chk('rev');
await p.fill('[data-zadd]','Louise Bourgeois');await p.dispatchEvent('[data-zadd]','change');await p.waitForTimeout(100);await p.click('[data-zfav]');
for(let i=0;i<3;i++)await p.click('.zf .btn:not(.alt)');await chk('fin');await p.fill('#zq1','Belle visite');
await p.click('[data-z="save"]');await p.waitForTimeout(900);
console.log(f,'log',await p.evaluate(()=>localStorage.getItem('lar:zenlog')));console.log(f,'end',await p.evaluate(()=>location.hash+' '+JSON.parse(localStorage.getItem('lar:caps')||'[]').map(c=>c.f+'|'+c.ms+'|'+c.fav).join(';')+' / '+document.getElementById('czen').textContent));
await ctx.close()}
console.log(e);await b.close()})();
