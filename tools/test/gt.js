const {chromium}=require('/opt/node-tools/node_modules/playwright');const fs=require('fs');
const [,,out,qs,steps]=process.argv;
const ST=fs.readFileSync('/mnt/project-files/schnee/karte-build/st.txt','utf8').trim().split('\n').map(l=>l.split('|'));
const gj=l=>JSON.stringify({type:'FeatureCollection',features:l==='stm'?ST.map(([id,n,lo,la,al,hs,d])=>({type:'Feature',geometry:{type:'Point',coordinates:[+lo,+la,+al]},properties:{shortName:id,name:n,operator:'LWD Steiermark',HS:hs/100,HSD_24:d/100,HSD_72:d/100*1.5,TA:268,TSS:265,RH:.8,VW:4,VW_MAX:9,DW:300,date:'2026-12-18 14:00:00'}})):[]});
function smet(id){const st=ST.find(s=>s[0]===id)||[0,0,0,0,0,50];const hs=+st[5];let s='SMET 1.1 ASCII\n[HEADER]\nstation_id = '+id+'\nnodata = -999\ntz = 1\nfields = timestamp HS TA VW VW_MAX\n[DATA]\n';
 const now=Date.parse('2026-12-18T14:00:00Z');for(let t=now-60*864e5;t<=now;t+=36e5){const k=(t-(now-60*864e5))/(60*864e5);const v=Math.max(0,hs*(0.3+0.7*k)+8*Math.sin(t/3e8));s+=new Date(t+36e5).toISOString().slice(0,19)+' '+(v/100).toFixed(3)+' '+(268+5*Math.sin(t/4e7)).toFixed(2)+' '+(3+2*Math.sin(t/2e7)).toFixed(2)+' 9\n'}return s}
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:+(process.env.VW||1280),height:+(process.env.VH||800)},deviceScaleFactor:+(process.env.DSF||1),timezoneId:'Europe/Vienna'});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')errs.push(m.text().slice(0,150))});
await p.clock.setFixedTime(new Date('2026-12-18T14:05:00Z'));
await p.route('https://lawinen.at/**',r=>{const u=r.request().url();const m=u.match(/stations_(\w+)\.geojson/);if(m)return r.fulfill({body:gj(m[1]),headers:{'access-control-allow-origin':'*'}});const n=u.match(/\/([\w]+)\.smet\.gz/);return r.fulfill({body:smet(n[1]),headers:{'access-control-allow-origin':'*'}})});
const MK=__dirname+'/mock/';
await p.route('https://regions.avalanches.org/**',r=>{const f=MK+r.request().url().split('/').pop();return fs.existsSync(f)?r.fulfill({body:fs.readFileSync(f),headers:{'access-control-allow-origin':'*'}}):r.fulfill({status:404,body:''})});
await p.route('https://static.avalanche.report/**',r=>{const f=MK+r.request().url().split('/').pop();return fs.existsSync(f)?r.fulfill({body:fs.readFileSync(f),headers:{'access-control-allow-origin':'*'}}):r.fulfill({status:404,body:''})});
await p.route('https://liftradar.eu/**',r=>r.fulfill({status:404,body:'',headers:{'access-control-allow-origin':'*'}}));
await p.goto('http://localhost:8767/tools/test/index.html?'+qs);
await p.waitForTimeout(2500);
await p.evaluate(()=>{for(let i=0;i<2;i++)__c.shadowRoot.querySelector('[data-o=in]').click()});await p.waitForTimeout(1500);
const box=await p.evaluate(()=>{const r=__c.shadowRoot.querySelector('.wsmap svg').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
let ok=0;for(let i=0;i<4;i++){await p.mouse.move(box[0],box[1]);await p.mouse.down();await p.evaluate(()=>{window.__s=__c.shadowRoot.querySelector('.wsmap svg');window.austriaSnowCore.set('mm',window.__m=(window.__m==='d'?'hs':'d'))});await p.waitForTimeout(300);
const vb0=await p.evaluate(()=>__c.shadowRoot.querySelector('.wsmap svg').getAttribute('viewBox'));
await p.mouse.move(box[0]+60,box[1]+40,{steps:5});const r=await p.evaluate(()=>[window.__s===__c.shadowRoot.querySelector('.wsmap svg'),__c.shadowRoot.querySelector('.wsmap svg').getAttribute('viewBox')]);
console.log(i,r[0],vb0,r[1]);if(r[0]&&r[1]!==vb0)ok++;await p.mouse.up();await p.waitForTimeout(400)}
console.log('Gesten ok',ok,'von 4');await b.close()})();
