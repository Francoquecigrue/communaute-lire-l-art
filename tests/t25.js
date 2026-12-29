const ROOT=require('path').resolve(__dirname,'..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const e=[];
const LABQ={a_inox:'miroir',a_geant:'immense'};
const px='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="#8a6"/></svg>');
for(const [w,f] of [[1100,'d'],[390,'m']]){
const ctx=await b.newContext({viewport:{width:w,height:900}});
await ctx.addInitScript(px=>{const caps=[{id:'a1',f:['viergeenfant'],m:'Notre-Dame de la Daurade',d:'2025-03-18',ts:1,s:'sculpture'},{id:'a2',f:['koons','neopop'],m:'Musée Guggenheim Bilbao',d:'2025-03-26',ts:2},{id:'a3',f:['bourgeois'],m:'Guggenheim',d:'2025-03-27',ts:3,fav:true},{id:'a4',f:['monet'],m:'Musée Bonnat Helleu',d:'2025-03-21',ts:4}];localStorage.setItem('lar:caps',JSON.stringify(caps));for(const c of caps)localStorage.setItem('lar:th:'+c.id,JSON.stringify(px))},px);
const p=await ctx.newPage();p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await p.goto('file://'+ROOT+'/index.html#identifier');await p.waitForTimeout(700);
{const hh=await p.evaluate(()=>location.hash);await p.goto('file://'+ROOT+'/index.html#accueil');await p.waitForTimeout(200);await p.click('.hpar [data-trk="art"]');await p.waitForTimeout(200);await p.goto('file://'+ROOT+'/index.html'+hh);await p.waitForTimeout(300);}await p.waitForTimeout(300);
await p.screenshot({path:`k25_id_${f}.png`});
for(const t of ['a_inox','a_geant']){await p.fill('#tagq',LABQ[t]);await p.waitForTimeout(150);await p.click(`#groups [data-t="${t}"]`);await p.waitForTimeout(150)}await p.fill('#tagq','');await p.waitForTimeout(100);
console.log(w,'top',await p.evaluate(()=>[...document.querySelectorAll('#results .card b')].slice(0,4).map(x=>x.textContent).join(' | ')));
await p.screenshot({path:`k25_id2_${f}.png`});
for(const v of ['personnages','scenes','objets','methode','collection','quiz','communaute']){await p.goto('file://'+ROOT+'/index.html#'+v);await p.waitForTimeout(300);await p.screenshot({path:`k25_${v}_${f}.png`,fullPage:v!=='collection'&&w>500&&v!=='personnages'});}
await p.goto('file://'+ROOT+'/index.html#collection');await p.waitForTimeout(300);
await p.evaluate(()=>{location.hash='lieux'});await p.waitForTimeout(250);await (await p.$('#cven')).screenshot({path:`k25_ven_${f}.png`});
await p.evaluate(()=>{location.hash='badges'});await p.waitForTimeout(250);await (await p.$('#cbadges')).screenshot({path:`k25_badges_${f}.png`});
await p.evaluate(()=>{location.hash='lieux'});await p.waitForTimeout(250);await p.click('[data-ven="guggenheim"]');await p.waitForTimeout(300);await p.screenshot({path:`k25_gug_${f}.png`});await p.keyboard.press('Escape');
await p.evaluate(()=>{location.hash='badges'});await p.waitForTimeout(250);await p.click('[data-badge="abil"]');await p.waitForTimeout(200);await (await p.$('#bdet')).screenshot({path:`k25_bdet_${f}.png`});
await p.evaluate(()=>{location.hash='collection'});await p.waitForTimeout(250);await p.fill('#cwq','');if(await p.isVisible('#cwmore'))await p.click('#cwmore');await p.click('#ccaps [data-pho="a4"]');await p.click('#dlg [data-fav="a4"]');await p.waitForTimeout(300);console.log(w,'favs',await p.evaluate(()=>JSON.parse(localStorage.getItem('lar:caps')).filter(c=>c.fav).map(c=>c.id).join(',')));await p.keyboard.press('Escape');
await p.goto('file://'+ROOT+'/index.html#personnages');await p.waitForTimeout(300);
await p.click('#plist [data-id="koons"]');await p.waitForTimeout(300);await p.screenshot({path:`k25_koons_${f}.png`});await p.keyboard.press('Escape');
await p.goto('file://'+ROOT+'/index.html#scenes');await p.waitForTimeout(300);
await p.click('#slist [data-id="cubisme"]');await p.waitForTimeout(300);await p.screenshot({path:`k25_cub_${f}.png`});await p.keyboard.press('Escape');
console.log(w,'sw',await p.evaluate(()=>document.documentElement.scrollWidth));
{const hh=await p.evaluate(()=>location.hash);await p.goto('file://'+ROOT+'/index.html#accueil');await p.waitForTimeout(200);await p.click('.hpar [data-trk="rel"]');await p.waitForTimeout(200);await p.goto('file://'+ROOT+'/index.html'+hh);await p.waitForTimeout(300);}await p.waitForTimeout(300);
await p.goto('file://'+ROOT+'/index.html#personnages');await p.waitForTimeout(300);
console.log(w,'rel h2',await p.evaluate(()=>document.querySelector('#v-personnages h2').textContent+' / '+document.querySelectorAll('#plist .card').length));
await ctx.close()}
console.log(e);await b.close()})();
