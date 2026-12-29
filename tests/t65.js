const ROOT=require('path').resolve(__dirname,'..');
const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const e=[];const D={};const G='Musée Guggenheim Bilbao';
const H='https://x.test';const R=ROOT+'';
const seed=(u,l)=>l.forEach(([id,f,m,d,ts,im],i)=>D[`data/users/${u}/${id}`]={id,f:f.split(' '),m,d,ts,u:'/_blob/'+im});
seed('A',[['a1','serra minimalisme',G,'2025-03-23',10,'monet'],['a2','koons neopop',G,'2025-03-23',20,'rodin'],['a3','popart lichtenstein',G,'2025-03-23',30,'monet'],['a5','goya',G,'2025-03-25',60,'monet'],['a4','gothique','Cathédrale Sainte-Marie de Bayonne','2025-03-21',5,'gothique']]);
seed('B',[['b1','impressionnisme monet','KANAL – Centre Pompidou','2025-03-24',40,'monet']]);
const mk=async(uid,ro,w=360,loc)=>{const c=await b.newContext({viewport:{width:w,height:780}});await c.route('**/*',r=>{const u=new URL(r.request().url()).pathname;if(u==='/')return r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync(R+'/index.html')});let f=R+u;if(u.startsWith('/_blob/')){f=R+'/img/'+u.slice(7)+'.jpg';if(!fs.existsSync(f))f=R+'/img/monet.jpg'}r.fulfill(fs.existsSync(f)?{contentType:f.endsWith('.js')?'text/javascript':'image/jpeg',body:fs.readFileSync(f)}:{status:404,body:''})});
await c.exposeFunction('_db',(op,p,v)=>{if(op==='get')return D[p]??null;if(op==='list')return Object.entries(D).filter(([k])=>k.startsWith(p+'/')&&!k.slice(p.length+1).includes('/')).map(([k,v])=>[k.split('/').pop(),v]);
 const own=p.startsWith('data/users/'+uid+'/')||['profils','likes','coms'].some(x=>p===x+'/'+uid);if(ro||!own)return {__err:1};if(op==='set'){if(JSON.stringify(v).includes('null'))console.log('NULL?',p);D[p]=v}else delete D[p];return 1});
await c.addInitScript(uid=>{const ck=x=>{if(x&&x.__err)throw Object.assign(new Error('permission denied'),{code:'permission-denied'});return x};
const doc=p=>({get:async()=>{const v=await _db('get',p);return {id:p.split('/').pop(),exists:!!v,data:()=>v,metadata:{fromCache:false}}},set:async v=>{for(const k in v)if(v[k]===undefined)throw new Error('undefined '+k);ck(await _db('set',p,v));(window._sn||[]).forEach(([q,ok])=>{if(p.startsWith(q+'/'))ls(q).then(ok)})},delete:async()=>ck(await _db('del',p))});
const ls=async p=>{const l=await _db('list',p);return {empty:!l.length,metadata:{fromCache:false},docs:l.map(([id,v])=>({id,exists:true,data:()=>v}))}};
const db={doc,collection:p=>({get:()=>ls(p),doc:i=>doc(p+'/'+i),onSnapshot:ok=>{(window._sn=window._sn||[]).push([p,ok]);ls(p).then(ok);return()=>{}}})};
window.claude={use:async n=>n==='db'?db:n==='user'?{id:async()=>uid}:n==='assets'&&true?{upload:async b=>({id:'monet',url:'/_blob/monet',s:b.size}),delete:async()=>{}}:null}},uid);
if(loc)await c.addInitScript(()=>{if(!localStorage.getItem('lar:i')){localStorage.setItem('lar:i','1');localStorage.setItem('lar:caps',JSON.stringify([{id:'n1',f:['monet'],m:'',d:'2025-03-24',ts:50}]));localStorage.setItem('lar:th:n1',JSON.stringify('data:image/jpeg;base64,/9j/4AAQ'))}});const p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',x=>e.push(uid+' '+x.message));await p.goto(H+'/#communaute');await p.waitForTimeout(700);return p};
const T=(p,s='#commu')=>p.evaluate(s=>document.querySelector(s).innerText.replace(/\s*\n\s*/g,' / ').slice(0,420),s);
const ok=(n,v)=>{console.log((v?'ok ':'ECHEC ')+n);if(!v)e.push(n)};

const {execSync}=require('child_process');execSync(`python3 -c "
from PIL import Image
im=Image.new('RGB',(600,400),(200,80,40));x=Image.Exif();x[0x132]='2025:03:26 09:00:00';x.get_ifd(0x8769)[0x9003]='2025:03:20 11:22:33';im.save('ex1.jpg',exif=x)
Image.new('RGB',(600,400),(20,80,140)).save('ex0.jpg')"`);
const NOW=new Date('2025-03-27T12:00:00');const go=async(p,h)=>{await p.goto(H+'/'+h);await p.waitForTimeout(400)};
const A=await mk('A');await A.clock.setFixedTime(NOW);await go(A,'#lieux');
const PK=async(p,v)=>{await p.focus('.plw [data-pc="'+(v[0]==='c'?'c':'k')+'"]');await p.click('.plw .plo[data-pv="'+v+'"]')};
const op=async f=>{await A.evaluate(()=>document.querySelector('#capopen').click());await A.waitForTimeout(100);await PK(A,'c:Bilbao');await PK(A,'k:guggenheim');if(f){await A.setInputFiles('#photog',f);await A.waitForTimeout(500)}};
await op();ok('appareil : aujourd’hui',await A.inputValue('#capd')==='2025-03-27');await A.click('#dx');
await op('ex1.jpg');ok('date de prise de vue',await A.inputValue('#capd')==='2025-03-20');await A.click('#dx');
require('fs').utimesSync('ex0.jpg',NOW,NOW);await op('ex0.jpg');ok('sans date : visite récente',await A.inputValue('#capd')==='2025-03-25');await A.locator('#capd').scrollIntoViewIfNeeded();await A.screenshot({path:'v0.png'});
await A.click('[data-cday="2025-03-23"]');ok('puce',await A.inputValue('#capd')==='2025-03-23');await A.fill('#capq','Goya');await A.click('#found [data-pick]');ok('date gardée',await A.inputValue('#capd')==='2025-03-23');await A.click('#capsave');await A.waitForTimeout(500);
ok('enregistrée au bon jour',Object.values(D).filter(x=>x.m===G&&x.d==='2025-03-23').length===4);
const tap=(p,k,v)=>p.evaluate(([k,v])=>{const x=document.createElement('button');x.setAttribute('data-'+k,v);document.body.append(x);x.click();x.remove()},[k,v]);
await tap(A,'ven','guggenheim');await A.waitForTimeout(150);await A.locator('[data-mrg]').scrollIntoViewIfNeeded();await A.screenshot({path:'v1.png'});await A.click('[data-mrg]');await A.waitForTimeout(300);ok('réunies',D['data/users/A/a5'].d==='2025-03-23'&&(await A.innerText('#db')).includes('1 visite :'));
await A.click('[data-mun]');await A.waitForTimeout(300);ok('annulé',D['data/users/A/a5'].d==='2025-03-25');await A.click('[data-mrg]');await A.waitForTimeout(300);await A.click('#dx');
// flânerie
await go(A,'#communaute');await A.click('[data-ct="moi"]');await A.fill('#prfname','Alix');await A.check('#prfon');await A.waitForTimeout(400);
const fl=async(sh,txt)=>{await go(A,'#zen');await A.click('[data-zs="1"]');await PK(A,'c:Bilbao');await A.click('[data-zw="lieu"]');await PK(A,'k:bellasartes');await A.click('[data-zs="2"]');await A.click('[data-zs="3"]');await A.click('[data-z="go"]');for(const i of [0,1]){await A.click(`[data-zo="${i}"]`);await A.setInputFiles('#zphotog',i?'ex0.jpg':'ex1.jpg');await A.waitForTimeout(300);await A.click('[data-z="keep"]');await A.waitForTimeout(100)}
await A.click('[data-z="end"]');for(let i=0;i<2;i++){await A.fill('[data-zadd]','Francisco de Goya');await A.dispatchEvent('[data-zadd]','change');await A.waitForTimeout(150);await A.click(`[data-zr="${i+1}"]`)}await A.fill('#zq1',txt);if(!sh)await A.uncheck('#zsh');await A.screenshot({path:'v2.png'});await A.click('[data-z="save"]');await A.waitForTimeout(1500)};
await fl(true,'Très <b>belle</b> salle');let P=D['profils/A'];console.log(JSON.stringify(P.fl),P.feed.filter(x=>x.z).map(x=>x.q+' '+x.d));ok('flânerie partagée',P.fl.length===1&&P.fl[0].d==='2025-03-20'&&P.fl[0].t.includes('belle')&&P.feed.filter(x=>x.z&&x.d==='2025-03-20').length===2);
const B=await mk('B');console.log('B',await T(B));ok('B voit la flânerie',/Flânerie · Musée des Beaux-Arts/.test(await T(B))&&(await T(B)).includes('2/12 missions'));await B.screenshot({path:'v3.png'});
await B.locator('.prof',{hasText:'Flânerie'}).locator('.soc [data-soc]').click();await B.waitForTimeout(200);await B.screenshot({path:'v4.png'});ok('échappé',!await B.locator('.flq b').count());await B.click('#db [data-zven]');await B.waitForTimeout(300);ok('faire cette flânerie',await B.evaluate(()=>location.hash)==='#zen');
await tap(A,'ven','bellasartes');await A.waitForTimeout(150);await A.locator('[data-zshare]').scrollIntoViewIfNeeded();await A.screenshot({path:'v5.png'});await A.click('[data-zshare]');await A.waitForTimeout(500);P=D['profils/A'];console.log('DBG',JSON.stringify(P.fl),JSON.stringify(P.feed.filter(x=>x.z)).slice(0,300),await A.innerText('#toast'),await A.evaluate(()=>localStorage.getItem('lar:zenlog')),await A.locator('[data-zshare]').allInnerTexts());ok('retirée',!P.fl.length&&!P.feed.some(x=>x.z));await A.click('[data-zshare]');await A.waitForTimeout(500);P=D['profils/A'];ok('repartagée',P.fl.length===1&&P.feed.filter(x=>x.z).length===2);await A.click('#dx');
const A2=await mk('A');await A2.waitForTimeout(300);await A2.goto(H+'/#collection');await A2.waitForTimeout(300);await A2.click('#v-collection [data-pho]:visible');await A2.click('#db [data-fav]');await A2.waitForTimeout(1200);ok('2e appareil garde la flânerie',D['profils/A'].fl.length===1&&D['profils/A'].fl[0].t.includes('belle'));
console.log(e);await b.close();process.exit(e.length?1:0)})();
