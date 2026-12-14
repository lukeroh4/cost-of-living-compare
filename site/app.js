{
// ================= taxes (2026) =================
const D2=a=>a.map(([t,r])=>[t*2,r]);
const flat=(r,sd=[0,0],ex=[0,0],dep=0)=>({sd,ex,dep,s:[[0,r]]});
// state income tax: sd/ex [single, married], dep = exemption per dependent, brackets [[start, rate%]]
const SX={
AL:{sd:[2500,7500],ex:[1500,3000],dep:1000,s:[[0,2],[500,4],[3000,5]],m:[[0,2],[1000,4],[6000,5]]},
AZ:flat(2.5,[8350,16700]),AR:{sd:[2470,4940],ex:[0,0],s:[[0,2],[4600,3.9]]},
CA:{sd:[5540,11080],ex:[0,0],depCr:475,s:[[0,1],[11079,2],[26264,4],[41452,6],[57542,8],[72724,9.3],[371479,10.3],[445771,11.3],[742953,12.3],[1e6,13.3]],m:[[0,1],[22158,2],[52528,4],[82904,6],[115084,8],[145448,9.3],[742958,10.3],[891542,11.3],[1e6,12.3],[1485906,13.3]]},
CO:flat(4.4,[16100,32200]),
CT:{sd:[0,0],ex:[15000,24000],ct:1,s:[[0,2],[10000,4.5],[50000,5.5],[100000,6],[200000,6.5],[250000,6.9],[500000,6.99]],m:[[0,2],[20000,4.5],[100000,5.5],[200000,6],[400000,6.5],[500000,6.9],[1e6,6.99]]},
DE:{sd:[3250,6500],ex:[0,0],s:[[0,0],[2000,2.2],[5000,3.9],[10000,4.8],[20000,5.2],[25000,5.55],[60000,6.6]]},
DC:{sd:[16100,32200],ex:[0,0],s:[[0,4],[10000,6],[40000,6.5],[60000,8.5],[250000,9.25],[500000,9.75],[1e6,10.75]]},
GA:flat(5.19,[12000,24000],[0,0],4000),
HI:{sd:[4400,8800],ex:[1144,2288],dep:1144,s:[[0,1.4],[9600,3.2],[14400,5.5],[19200,6.4],[24000,6.8],[36000,7.2],[48000,7.6],[125000,7.9],[175000,8.25],[225000,9],[275000,10],[325000,11]]},
ID:{sd:[16100,32200],ex:[0,0],s:[[0,0],[4811,5.3]]},
IL:flat(4.95,[0,0],[2925,5850],2925),IN:flat(2.95,[0,0],[1000,2000],1000),IA:flat(3.8,[16100,32200]),
KS:{sd:[3605,8240],ex:[9160,18320],dep:2320,s:[[0,5.2],[23000,5.58]],m:[[0,5.2],[46000,5.58]]},
KY:flat(3.5,[3360,3360]),LA:flat(3,[12875,25750]),
ME:{sd:[8350,16700],ex:[5300,10600],s:[[0,5.8],[27399,6.75],[64849,7.15]],m:[[0,5.8],[54849,6.75],[129749,7.15]]},
MD:{sd:[3350,6700],ex:[3200,6400],dep:3200,s:[[0,2],[1000,3],[2000,4],[3000,4.75],[100000,5],[125000,5.25],[150000,5.5],[250000,5.75],[500000,6.25],[1e6,6.5]],m:[[0,2],[1000,3],[2000,4],[3000,4.75],[150000,5],[175000,5.25],[225000,5.5],[300000,5.75],[600000,6.25],[1.2e6,6.5]]},
MA:{sd:[0,0],ex:[4400,8800],dep:1000,s:[[0,5],[1083150,9]]},
MI:flat(4.25,[0,0],[5900,11800],5900),
MN:{sd:[15300,30600],ex:[0,0],dep:5300,s:[[0,5.35],[33310,6.8],[109430,7.85],[203150,9.85]],m:[[0,5.35],[48700,6.8],[193480,7.85],[337930,9.85]]},
MS:{sd:[2300,4600],ex:[6000,12000],dep:1500,s:[[0,0],[10000,4]]},
MO:{sd:[16100,32200],ex:[0,0],s:[[0,0],[1348,2],[2696,2.5],[4044,3],[5392,3.5],[6740,4],[8088,4.5],[9436,4.7]]},
MT:{sd:[16100,32200],ex:[0,0],s:[[0,4.7],[47500,5.65]],m:[[0,4.7],[95000,5.65]]},
NE:{sd:[8850,17700],ex:[0,0],s:[[0,2.46],[4130,3.51],[24760,4.55]],m:[[0,2.46],[8250,3.51],[49530,4.55]]},
NJ:{sd:[0,0],ex:[1000,2000],dep:1500,s:[[0,1.4],[20000,1.75],[35000,3.5],[40000,5.53],[75000,6.37],[500000,8.97],[1e6,10.75]],m:[[0,1.4],[20000,1.75],[50000,2.45],[70000,3.5],[80000,5.53],[150000,6.37],[500000,8.97],[1e6,10.75]]},
NM:{sd:[16100,32200],ex:[0,0],dep:4000,s:[[0,1.5],[5500,3.2],[16500,4.3],[33500,4.7],[66500,4.9],[210000,5.9]],m:[[0,1.5],[8000,3.2],[25000,4.3],[50000,4.7],[100000,4.9],[315000,5.9]]},
NY:{sd:[8000,16050],ex:[0,0],dep:1000,s:[[0,3.9],[8500,4.4],[11700,5.15],[13900,5.4],[80650,5.9],[215400,6.85],[1077550,9.65],[5e6,10.3],[25e6,10.9]],m:[[0,3.9],[17150,4.4],[23600,5.15],[27900,5.4],[161550,5.9],[323200,6.85],[2155350,9.65],[5e6,10.3],[25e6,10.9]]},
NC:flat(3.99,[12750,25500]),
ND:{sd:[16100,32200],ex:[0,0],s:[[0,0],[48475,1.95],[244825,2.5]],m:[[0,0],[80975,1.95],[298075,2.5]]},
OH:{sd:[0,0],ex:[2400,4800],dep:2400,s:[[0,0],[26050,2.75]]},
OK:{sd:[6350,12700],ex:[1000,2000],dep:1000,s:[[0,0],[3750,2.5],[4900,3.5],[7200,4.5]]},
OR:{sd:[2910,5820],ex:[0,0],s:[[0,4.75],[4550,6.75],[11400,8.75],[125000,9.9]]},
PA:flat(3.07),
RI:{sd:[11200,22400],ex:[5250,10500],dep:5250,s:[[0,3.75],[82050,4.75],[186450,5.99]]},
SC:{sd:[8350,16700],ex:[0,0],dep:4930,s:[[0,0],[3640,3],[18230,6]]},
UT:flat(4.5),
VT:{sd:[7650,15300],ex:[5300,10600],dep:5300,s:[[0,3.35],[49400,6.6],[119700,7.6],[249700,8.75]],m:[[0,3.35],[82500,6.6],[199450,7.6],[304000,8.75]]},
VA:{sd:[8750,17500],ex:[930,1860],dep:930,s:[[0,2],[3000,3],[5000,5],[17000,5.75]]},
WV:{sd:[0,0],ex:[2000,4000],dep:2000,s:[[0,2.22],[10000,2.96],[25000,3.33],[40000,4.44],[60000,4.82]]},
WI:{sd:[13960,25840],ex:[700,1400],dep:700,s:[[0,3.5],[15110,4.4],[51950,5.3],[332720,7.65]],m:[[0,3.5],[20150,4.4],[69260,5.3],[443630,7.65]]}
};
for(const k of['HI','OR','OK'])SX[k].m=D2(SX[k].s);
for(const k in SX)if(!SX[k].m)SX[k].m=SX[k].s;
const FED={sd:{s:16100,m:32200},s:[[0,10],[12400,12],[50400,22],[105700,24],[201775,32],[256225,35],[640600,37]],m:[[0,10],[24800,12],[100800,22],[211400,24],[403550,32],[512450,35],[768700,37]]};
const brk=(x,b)=>{let t=0;for(let i=0;i<b.length;i++){const lo=b[i][0],hi=i+1<b.length?b[i+1][0]:Infinity;if(x>lo)t+=(Math.min(x,hi)-lo)*b[i][1]/100}return t};
const pick=(a,fs)=>fs==='m'?a[1]:a[0];

function stateTax(st,g,fs,kids,fedTax){
  const x=SX[st];if(!x)return{tax:0,ti:0};
  let sd=pick(x.sd,fs),ex=pick(x.ex,fs);
  if(st==='IL'&&g>(fs==='m'?500000:250000))ex=0;
  if(st==='WI'&&g>(fs==='m'?150000:130000))sd=0;
  if(x.ct){const lo=fs==='m'?48000:30000;ex=Math.max(0,ex-Math.ceil(Math.max(0,g-lo)/1000)*1000)}
  const ti=Math.max(0,g-sd-ex-(x.dep||0)*kids-(st==='AL'?fedTax||0:0));
  let tax=brk(ti,fs==='m'?x.m:x.s);
  if(x.depCr)tax=Math.max(0,tax-x.depCr*kids);
  return{tax,ti};
}

// local income taxes, matched by county code or city name. rates are approximate.
const NYC=new Set(['36005','36047','36061','36081','36085']);
const MDC={'24001':3.03,'24003':2.81,'24005':3.2,'24009':3.2,'24011':3.2,'24013':3.03,'24015':2.74,'24017':3.03,'24019':3.3,'24021':2.96,'24023':2.65,'24025':3.06,'24027':3.2,'24029':3.2,'24031':3.2,'24033':3.2,'24035':3.2,'24037':3,'24039':3.2,'24041':2.4,'24043':2.95,'24045':3.2,'24047':2.25,'24510':3.2};
const INC={'18097':2.02,'18057':1.1,'18089':1.5,'18003':1.59,'18141':1.75};
const OHC={columbus:2.5,cleveland:2.5,cincinnati:1.8,toledo:2.5,akron:2.5,dayton:2.5,youngstown:2.75,canton:2.5,'cleveland heights':2.5,lakewood:1.5,dublin:2,westerville:2,parma:2.5,lorain:2.5,hamilton:2.25,springfield:2.4,kettering:2.5,elyria:2.25,mentor:2,'upper arlington':2.5,mason:1.25};
const MIC={detroit:2.4,'grand rapids':1.5,lansing:1,'east lansing':1,flint:1,saginaw:1.5,pontiac:1,'battle creek':1,jackson:1,muskegon:1,'port huron':1};
const ALC={birmingham:1,bessemer:1,gadsden:2,opelika:1};
const PDX=new Set(['41051','41067','41005']);
function localTax(p,g,fs,ti,stTax){
  const c=p.cfips,pl=(p.city||p.place||'').toLowerCase(),q=fs==='m';
  if(NYC.has(c))return[brk(ti,q?[[0,3.078],[21600,3.762],[45000,3.819],[90000,3.876]]:[[0,3.078],[12000,3.762],[25000,3.819],[50000,3.876]]),'New York City resident tax'];
  switch(p.st){
    case'NY':return pl==='yonkers'?[stTax*.1675,'Yonkers surcharge']:[0,''];
    case'PA':return c==='42101'?[g*.0374,'Philadelphia wage tax']:pl==='pittsburgh'?[g*.03,'Pittsburgh earned income tax']:[g*.01,'Local earned income tax, typical 1%'];
    case'MD':return[ti*(MDC[c]||3)/100,'County income tax'];
    case'IN':return[ti*(INC[c]||1.5)/100,'County income tax'];
    case'OH':return[g*(OHC[pl]??2)/100,OHC[pl]?'City income tax':'City income tax, typical 2%'];
    case'MI':return MIC[pl]?[g*MIC[pl]/100,'City income tax']:[0,''];
    case'MO':return pl==='kansas city'||c==='29510'?[g*.01,'City earnings tax']:[0,''];
    case'KY':return c==='21111'?[g*.022,'Louisville occupational tax']:c==='21067'?[g*.0225,'Lexington occupational tax']:[g*.01,'County occupational tax, typical 1%'];
    case'AL':return ALC[pl]?[g*ALC[pl]/100,'City occupational tax']:[0,''];
    case'DE':return pl==='wilmington'?[g*.0125,'Wilmington wage tax']:[0,''];
    case'OR':if(PDX.has(c)){const t1=q?200000:125000,t2=q?400000:250000;let t=Math.max(0,ti-t1)*.01;if(c==='41051')t+=Math.max(0,ti-t1)*.015+Math.max(0,ti-t2)*.015;return[t,'Portland-area income taxes']}
  }
  return[0,''];
}
// h = {pt, int} owner deductions. H = household {fs, earners, split, kids}
function taxes(p,g,H,h){
  const fs=H.fs,ws=H.earners===2&&fs==='m'?[g*H.split,g*(1-H.split)]:[g];
  const ss=ws.reduce((a,w)=>a+Math.min(w,184500)*.062,0),med=g*.0145+Math.max(0,g-(fs==='m'?250000:200000))*.009;
  const sdi=p.st==='CA'?g*.013:0;
  let s=stateTax(p.st,g,fs,H.kids);
  const [loc,locName]=localTax(p,g,fs,s.ti,s.tax);
  const pt=h?h.pt:0,mi=h?h.int:0;
  const cap=Math.max(10000,40400-Math.max(0,g-505000)*.3);
  const salt=Math.min(cap,s.tax+loc+pt),item=salt+mi,sd=FED.sd[fs];
  let fed=brk(Math.max(0,g-Math.max(sd,item)),FED[fs]);
  const ctc=Math.max(0,2200*H.kids-Math.ceil(Math.max(0,g-(fs==='m'?400000:200000))/1000)*50);
  fed=Math.max(0,fed-ctc);
  if(p.st==='AL')s=stateTax('AL',g,fs,H.kids,fed);
  const total=fed+ss+med+sdi+s.tax+loc;
  return{fed,fica:ss+med,state:s.tax+sdi,local:loc,locName,total,take:g-total,item:item>sd};
}

// ================= model =================
const CATS=[["groc","Groceries",12],["gas","Gas",5],["util","Utilities",7],["goods","Other goods and shopping",19],["svc","Services, dining, health",29],["save","Savings and investing",28]];
const HT={rent:[["r0","Studio apartment",0],["r1","1 bed apartment",1],["r2","2 bed apartment",2],["r3","3 bed house",3],["r4","4 bed house",4]],own:[["o1","1 bed condo",0],["o2","2 bed condo or townhouse",1],["o3","3 bed, 2 bath house",2],["o4","4 bed, 3 bath house",3],["o5","5 bed house",4]]};
// typical yearly cost per child at US-average prices. est.
const ACTS=[["rec","Rec league sport",1000,"Project Play survey avg"],["aau","AAU or travel basketball",3500,"incl. tournaments and travel"],["club","Club or travel soccer",3000,""],["base","Travel baseball or softball",3500,""],["hock","Travel hockey",8000,"ice time, gear, travel"],["swim","Competitive swimming",2500,""],["gym","Gymnastics or cheer",3000,""],["dance","Dance classes",2000,""],["piano","Piano or music lessons",2200,"weekly 30 to 45 min"],["mart","Martial arts",1800,""],["tutor","Tutoring",3000,"weekly"],["camp","Summer day camp",3000,"8 weeks"]];
const DEF={inc:250000,a:'',b:['',''],fs:'s',earners:1,split:60,own:false,ht:'r2',ca:0,cb:0,dp:20,rate:7.2,save:'n',kd:0,ks:0,ccc:0,acts:{},cust:[],sh:Object.fromEntries(CATS.map(c=>[c[0],c[2]]))};
const S=JSON.parse(JSON.stringify(DEF));
try{Object.assign(S,JSON.parse(localStorage.getItem('colc3')||'{}'))}catch(e){}
let STT=null,NATL=null,AREAS={};

const pmtF=r=>{const i=r/100/12,n=360;return i?i/(1-Math.pow(1+i,-n)):1/n};
const ownPer=p=>(1-S.dp/100)*pmtF(S.rate)+p.pt/12+(STT.ins[p.st]||.45)/100/12+.01/12;
const htype=()=>{const L=HT[S.own?'own':'rent'];return L.find(h=>h[0]===S.ht)||L[2]};
function price(p,w){const c=w==='a'?S.ca:w==='b'?S.cb:0;if(c>0)return c;const i=htype()[2];return S.own?p.h[i]:p.r[i]}
const monthly=(p,w)=>S.own?price(p,w)*ownPer(p):price(p,w);
function hd(p,w){if(!S.own)return null;const v=price(p,w);return{pt:v*p.pt,int:Math.min((1-S.dp/100)*v,750000)*S.rate/100}}
const kids=()=>(+S.kd||0)+(+S.ks||0);
const H=()=>({fs:S.fs,earners:S.earners,split:Math.min(1,Math.max(0,(+S.split||50)/100)),kids:kids()});
function idx(p){
  const g=STT.gas[p.st]||NATL.gas,e=STT.elec[p.st]||NATL.elec,sl=(STT.sales[p.st]??NATL.sales)/100;
  return{groc:p.goods,gas:g,util:.5*e/NATL.elec+.5*p.svc/100,goods:p.goods*(1+sl)/(1+NATL.sales/100),svc:p.svc,save:S.save==='l'?(p.goods+p.svc)/2:1};
}
const shareSum=()=>CATS.reduce((a,c)=>a+(+S.sh[c[0]]||0),0);
// kids: daycare + activities at a place. at the home place custom amounts are used as typed.
function kidCost(p,home,pa){
  const r=home?1:p.svc/pa.svc;
  const care=(+S.kd||0)*(S.ccc>0?S.ccc*(home?1:p.cc/pa.cc):p.cc);
  let act=0;for(const a of ACTS)act+=(+S.acts[a[0]]||0)*a[2]*p.svc/100;
  for(const c of S.cust)act+=(+c.v||0)*r;
  return{care,act};
}
function home(pa,g){
  const t=taxes(pa,g,H(),hd(pa,'a')),tot=shareSum()||1,housing=monthly(pa,'a')*12,k=kidCost(pa,true,pa);
  const fixed=housing+k.care+k.act,rest=Math.max(0,t.take-fixed);
  const spend={housing,care:k.care,act:k.act};for(const c of CATS)spend[c[0]]=rest*(+S.sh[c[0]]||0)/tot;
  return{t,spend,over:fixed>t.take};
}
function equiv(pa,pb,A,w){
  const ia=idx(pa),ib=idx(pb),k=kidCost(pb,false,pa),spend={housing:monthly(pb,w)*12,care:k.care,act:k.act};
  let need=spend.housing+k.care+k.act;
  for(const c of CATS){spend[c[0]]=A.spend[c[0]]*ib[c[0]]/ia[c[0]];need+=spend[c[0]]}
  const h=hd(pb,w),HH=H();let lo=0,hi=2e7;
  for(let i=0;i<50;i++){const mid=(lo+hi)/2;taxes(pb,mid,HH,h).take<need?lo=mid:hi=mid}
  const g=Math.round(hi);
  return{g,t:taxes(pb,g,HH,h),spend};
}

// ================= data =================
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const usd=n=>'$'+Math.round(n).toLocaleString('en-US');
const kf=n=>n>=1e6?'$'+(n/1e6).toFixed(2)+'M':'$'+Math.round(n/1000)+'k';
const norm=s=>String(s).toLowerCase().replace(/[^a-z]/g,'');
let ZIP=new Map(),CITY=new Map(),MET=[],METID=new Map(),CITYKEYS=[];
function rec(c,r){const o={};c.forEach((k,i)=>o[k]=r[i]);return{id:'z'+o.zip,zip:o.zip,place:o.place,city:o.city||o.place,st:o.st,cfips:o.cfips,cbsa:o.cbsa,lat:o.lat,lon:o.lon,pop:o.pop,r:[o.r0,o.r1,o.r2,o.r3,o.r4],h:[o.h1,o.h2,o.h3,o.h4,o.h5],pt:o.st==='CA'?Math.max(o.ptax/100,.011):o.ptax/100,goods:o.goods,svc:o.svc,cc:o.childcare,flags:o.flags,ppsf:o.ppsf,sqft:o.sqft,label:o.zip+' '+o.place+', '+o.st}}
const median=a=>{a=a.filter(x=>x!=null).sort((x,y)=>x-y);const m=a.length>>1;return a.length?(a.length%2?a[m]:(a[m-1]+a[m])/2):0};
function cityRec(key){
  const zs=CITY.get(key);if(!zs)return null;if(zs.agg)return zs.agg;
  const f=k=>median(zs.map(z=>z[k])),cnt={};for(const z of zs)cnt[z.cfips]=(cnt[z.cfips]||0)+(z.pop||1);
  const cf=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0],z0=zs[0];
  const r=[0,1,2,3,4].map(i=>median(zs.map(z=>z.r[i]))),h=[0,1,2,3,4].map(i=>median(zs.map(z=>z.h[i])));
  zs.agg={id:'c'+key,place:z0.place,city:z0.place,st:z0.st,cfips:cf,cbsa:z0.cbsa,lat:f('lat'),lon:f('lon'),pop:zs.reduce((a,z)=>a+(z.pop||0),0),r,h,pt:f('pt'),goods:f('goods'),svc:f('svc'),cc:f('cc'),sqft:f('sqft')||null,ppsf:f('ppsf')||null,flags:zs.every(z=>z.flags&1)?zs[0].flags:zs[0].flags&~1,label:z0.place+', '+z0.st,n:zs.length};
  return zs.agg;
}
function byId(id){if(!id)return null;if(id[0]==='z')return ZIP.get(id.slice(1))||null;if(id[0]==='m')return METID.get(id)||null;if(id[0]==='c')return cityRec(id.slice(1));return null}
function search(q){
  q=String(q||'').trim();if(!q)return[];
  if(/^\d{3,5}$/.test(q)){const out=[];for(const [z,r] of ZIP){if(z.startsWith(q)){out.push({id:r.id,t:r.zip+' '+r.place+', '+r.st,s:'zip'});if(out.length>7)break}}return out}
  const n=norm(q.replace(/,\s*[a-z]{2}$/i,'')),stq=(q.match(/,\s*([a-z]{2})$/i)||[])[1];
  const out=[];
  for(const k of CITYKEYS){const zs=CITY.get(k);if(stq&&zs[0].st!==stq.toUpperCase())continue;const nm=norm(zs[0].place);if(nm.startsWith(n))out.push({id:'c'+k,t:zs[0].place+', '+zs[0].st,s:zs.length>1?zs.length+' zips':'1 zip',w:(nm===n?1e9:0)+zs.reduce((a,z)=>a+(z.pop||0),0)})}
  out.sort((a,b)=>b.w-a.w);
  const ms=MET.filter(m=>norm(m.place).includes(n)).slice(0,3).map(m=>({id:m.id,t:m.place,s:'metro area'}));
  return out.slice(0,6).concat(ms);
}
const labelOf=p=>p?(p.id[0]==='m'?p.place+' (metro)':p.label):'';

// ================= ui =================
let curA=null,curB=[],focus=0,showAll=false;
function save(){try{localStorage.setItem('colc3',JSON.stringify(S))}catch(e){}writeHash()}
function combo(inp,onPick){
  const box=inp.parentElement;let ul=null,items=[],sel=-1;
  const close=()=>{ul?.remove();ul=null;inp.setAttribute('aria-expanded','false')};
  const draw=()=>{close();if(!items.length)return;ul=document.createElement('ul');ul.setAttribute('role','listbox');
    ul.innerHTML=items.map((it,i)=>`<li role="option" data-i="${i}" aria-selected="${i===sel}">${esc(it.t)}<small>${esc(it.s)}</small></li>`).join('');
    ul.addEventListener('mousedown',e=>{const li=e.target.closest('li');if(li){e.preventDefault();choose(+li.dataset.i)}});
    box.appendChild(ul);inp.setAttribute('aria-expanded','true')};
  const choose=i=>{const it=items[i];if(!it)return;inp.value=it.t;close();onPick(it.id)};
  inp.addEventListener('input',()=>{items=search(inp.value);sel=items.length?0:-1;draw()});
  inp.addEventListener('keydown',e=>{if(!ul)return;if(e.key==='ArrowDown'){sel=Math.min(items.length-1,sel+1);draw();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);draw();e.preventDefault()}else if(e.key==='Enter'){choose(sel);e.preventDefault()}else if(e.key==='Escape')close()});
  inp.addEventListener('blur',()=>setTimeout(close,150));
}
function bUI(){
  $('bs').innerHTML=S.b.map((id,i)=>`<div class="brow"><div class="sug"><input id="pb${i}" placeholder="Zip, city or metro" role="combobox" aria-expanded="false" aria-autocomplete="list" value="${esc(labelOf(byId(id)))}"></div>${S.b.length>1?`<button type="button" data-x="${i}" aria-label="Remove this place">✕</button>`:''}</div>`).join('');
  S.b.forEach((_,i)=>combo($('pb'+i),id=>{S.b[i]=id;focus=i;load();}));
  $('addb').hidden=S.b.length>=5;
}
function htUI(){
  const L=HT[S.own?'own':'rent'];if(!L.some(h=>h[0]===S.ht))S.ht=htype()[0];
  $('ht').innerHTML=L.map(h=>`<option value="${h[0]}">${h[1]}</option>`).join('');$('ht').value=S.ht;
  const u=S.own?'Home price':'Monthly rent';$('cal').textContent=u+' now (optional)';$('cbl').textContent=u+' there (optional)';
  const B=curB[focus];
  $('ca').placeholder=curA?'Typical '+usd(price(curA,null)):'';$('cb').placeholder=B?'Typical '+usd(price(B,null)):'';
  $('dpw').hidden=$('rtw').hidden=!S.own;
  $('mr').setAttribute('aria-pressed',!S.own);$('mo').setAttribute('aria-pressed',S.own);
  $('ew').hidden=S.fs!=='m';$('spw').hidden=S.fs!=='m'||S.earners!==2;
  $('e1').setAttribute('aria-pressed',S.earners!==2);$('e2').setAttribute('aria-pressed',S.earners===2);
}
function actUI(){
  $('acts').innerHTML=ACTS.map(a=>`<div class="act"><div><label for="a_${a[0]}">${a[1]}<span>about ${usd(a[2])} a year${a[3]?', '+a[3]:''}</span></label></div><input id="a_${a[0]}" type="number" min="0" max="8" value="${+S.acts[a[0]]||0}" aria-label="Kids doing ${a[1]}"></div>`).join('');
  $('custs').innerHTML=S.cust.map((c,i)=>`<div class="cust"><input id="cn${i}" placeholder="What is it? e.g. violin" value="${esc(c.n||'')}" aria-label="Activity name"><input id="cv${i}" inputmode="numeric" placeholder="$ per year" value="${c.v||''}" aria-label="Cost per year"><button type="button" data-cx="${i}" aria-label="Remove">✕</button></div>`).join('');
}
function shareUI(){$('sh').innerHTML=CATS.map(c=>`<div><label for="s_${c[0]}">${c[1]} %</label><input id="s_${c[0]}" inputmode="decimal" value="${S.sh[c[0]]}"></div>`).join('')}

const est='<span class="est">est.</span>';
function render(){
  const tot=shareSum();
  $('tt').textContent=`Adds up to ${tot}%`+(Math.abs(tot-100)>.01?'. It will be scaled to 100%.':'.');
  htUI();
  $('ha').textContent=curA?'':'Pick a place from the list.';
  if(!curA||!curB.length||!(S.inc>0))return;
  if(focus>=curB.length)focus=0;
  const B=curB[focus],A=home(curA,S.inc),Ws=curB.map((p,i)=>equiv(curA,p,A,i===focus?'b':null)),E=Ws[focus],diff=E.g/S.inc-1;
  $('hh').textContent=A.over?`Heads up: housing, daycare and activities in ${curA.city} cost more than your take-home pay, so this comparison isn't meaningful. Try a smaller home or a higher income.`:'';
  $('vd').innerHTML=`Earning <b>${esc(usd(S.inc))}</b> in ${esc(labelOf(curA))} buys the same lifestyle as earning`;
  $('eq').textContent=usd(E.g);
  const kd=kids();
  $('vs').textContent=`in ${labelOf(B)}. That's ${Math.abs(diff*100).toFixed(0)}% ${diff>=0?'more':'less'}, with a ${htype()[1].toLowerCase()} you ${S.own?'own':'rent'}${kd?`, ${kd} kid${kd>1?'s':''}`:''}${S.ca>0||S.cb>0?', using your own housing numbers':''}.`;
  const dt=E.t.total-A.t.total;
  $('figs').innerHTML=[["Take-home pay now",usd(A.t.take)],["Take-home needed there",usd(E.t.take)],["Difference in taxes",(dt<0?'−':'+')+usd(Math.abs(dt))]].map(f=>`<div><span>${f[0]}</span><strong>${f[1]}</strong></div>`).join('');
  $('ow').hidden=curB.length<2;
  const omx=Math.max(S.inc,...Ws.map(w=>w.g));
  $('ol').innerHTML=curB.map((p,i)=>`<button type="button" data-f="${i}" class="${i===focus?'on':''}"><span class="n">${esc(labelOf(p))}</span><span class="t" style="width:${Ws[i].g/omx*100}%"></span><span class="v">${kf(Ws[i].g)}</span></button>`).join('');
  $('ka').textContent=labelOf(curA);$('kb').textContent=labelOf(B);
  const rows=[["Taxes, all levels",A.t.total,E.t.total],["Housing",A.spend.housing,E.spend.housing]];
  if(S.kd>0)rows.push(["Daycare",A.spend.care,E.spend.care]);
  if(A.spend.act>0)rows.push(["Kids' activities",A.spend.act,E.spend.act]);
  for(const c of CATS)rows.push([c[1],A.spend[c[0]],E.spend[c[0]]]);
  const mx=Math.max(...rows.flatMap(r=>[r[1],r[2]]))||1;
  $('rows').innerHTML=rows.map(r=>`<div class="row"><div class="lab"><span>${r[0]}</span><span>${kf(r[1])} vs ${kf(r[2])}</span></div><div class="bar ba" style="width:${r[1]/mx*100}%"></div><div class="bar bb" style="width:${r[2]/mx*100}%"></div></div>`).join('');
  // metros
  const ms=MET.map(m=>({m,g:equiv(curA,m,A,null).g}));
  drawRank(ms);drawMap(ms);drawGet(curA,B);
  // table
  const fl=(p,b)=>(p.flags&b)?'':est;
  const ptxt=(p,w)=>usd(price(p,w))+((w==='a'?S.ca:S.cb)>0?' (yours)':fl(p,S.own?2:1));
  const tr=[
    ["Federal income tax",usd(A.t.fed),usd(E.t.fed)],
    ["Social Security and Medicare",usd(A.t.fica),usd(E.t.fica)],
    ["State income tax"+(curA.st==='CA'||B.st==='CA'?' (incl. CA SDI)':''),usd(A.t.state),usd(E.t.state)],
    ["Local income tax",usd(A.t.local)+(A.t.locName?` <small>${A.t.locName}</small>`:''),usd(E.t.local)+(E.t.locName?` <small>${E.t.locName}</small>`:'')],
    ["Federal deduction",A.t.item?'Itemized':'Standard',E.t.item?'Itemized':'Standard'],
    [(S.own?'Price of ':'Rent for ')+htype()[1].toLowerCase()+(S.own?'':', monthly'),ptxt(curA,'a'),ptxt(B,'b')],
    ...(S.own?[["Monthly cost to own (mortgage, tax, insurance, upkeep)",usd(monthly(curA,'a')),usd(monthly(B,'b'))]]:[]),
    ["Typical 2 bed rent, monthly",usd(curA.r[2])+fl(curA,1),usd(B.r[2])+fl(B,1)],
    ["Typical 3 bed home value",usd(curA.h[2])+fl(curA,2),usd(B.h[2])+fl(B,2)],
    ["Property tax rate",(curA.pt*100).toFixed(2)+'%'+fl(curA,8),(B.pt*100).toFixed(2)+'%'+fl(B,8)],
    ["Daycare per child, yearly",usd(curA.cc)+fl(curA,32),usd(B.cc)+fl(B,32)],
    ["Sales tax, state average",(STT.sales[curA.st]??0).toFixed(2)+'%'+est,(STT.sales[B.st]??0).toFixed(2)+'%'+est],
    ["Goods price level (US = 100)",curA.goods.toFixed(1)+fl(curA,16),B.goods.toFixed(1)+fl(B,16)],
    ["Services price level (US = 100)",curA.svc.toFixed(1)+fl(curA,16),B.svc.toFixed(1)+fl(B,16)],
    ["Gas, per gallon",'$'+(STT.gas[curA.st]||0).toFixed(2)+est,'$'+(STT.gas[B.st]||0).toFixed(2)+est],
    ["Electricity, per kWh",(STT.elec[curA.st]||0)+'¢'+est,(STT.elec[B.st]||0)+'¢'+est]
  ];
  $('dt').innerHTML=`<thead><tr><th></th><th class="num">${esc(labelOf(curA))}</th><th class="num">${esc(labelOf(B))}</th></tr></thead><tbody>`+tr.map(r=>`<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td class="num">${r[2]}</td></tr>`).join('')+'</tbody>';
}
function drawRank(ms){
  const big=ms.filter(x=>x.m.pop>=500000||x.m.cbsa===curA.cbsa).sort((a,b)=>a.g-b.g);
  const list=showAll?big:big.slice(0,15).concat(big.length>15?big.slice(-5):[]);
  const lo=big[0]?.g*.7||0,hi=big[big.length-1]?.g||1;
  $('rh').textContent=`Biggest metros, ranked for ${kf(S.inc)} from ${curA.city}`;
  $('rk').innerHTML=list.map((r,i)=>`${!showAll&&i===15?'<div class="sub" style="font-size:13px;padding:4px">…most expensive</div>':''}<button type="button" data-m="${r.m.id}" class="${curB[focus]?.id===r.m.id?'on':r.m.cbsa===curA.cbsa?'home':''}"><span class="n">${esc(r.m.place)}</span><span class="t" style="width:${(r.g-lo)/(hi-lo)*100}%"></span><span class="v">${kf(r.g)}</span></button>`).join('');
  $('rkm').textContent=showAll?'Show fewer':`Show all ${big.length} big metros`;
}
const proj=window.d3?d3.geoAlbersUsa().scale(1300).translate([487.5,305]):null;
let mapReady=false;
function drawMap(ms){
  const svg=$('map');if(!proj||!window.topojson||!GEO)return;
  if(!mapReady){const path=d3.geoPath();svg.innerHTML=`<g>${topojson.feature(GEO,GEO.objects.states).features.map(f=>`<path class="land" d="${path(f)}"></path>`).join('')}</g><g id="dots"></g>`;mapReady=true}
  const lr=ms.map(x=>Math.log(x.g/S.inc)),ext=Math.max(.15,...lr.map(Math.abs));
  const rc=v=>{const e=document.createElement('i');e.style.color=`var(${v})`;document.body.appendChild(e);const c=getComputedStyle(e).color;e.remove();return c},ca=rc('--a'),ch=rc('--hot'),cl=rc('--line');
  const col=v=>v<0?d3.interpolateRgb(cl,ca)(Math.min(1,-v/ext)):d3.interpolateRgb(cl,ch)(Math.min(1,v/ext));
  const pts=ms.map((x,i)=>{const xy=proj([x.m.lon,x.m.lat]);return xy?{x,xy,c:col(lr[i])}:null}).filter(Boolean).sort((a,b)=>b.x.m.pop-a.x.m.pop);
  $('dots').innerHTML=pts.map(p=>`<circle data-m="${p.x.m.id}" data-g="${p.x.g}" cx="${p.xy[0].toFixed(1)}" cy="${p.xy[1].toFixed(1)}" r="${Math.max(3,Math.sqrt(p.x.m.pop)/280).toFixed(1)}" fill="${p.c}" class="${curB[focus]?.id===p.x.m.id?'sel':''}"><title>${esc(p.x.m.place)}: ${kf(p.x.g)}</title></circle>`).join('');
  $('lg0').textContent=`Cheaper: ${kf(S.inc*Math.exp(-ext))}`;$('lg1').textContent=`Pricier: ${kf(S.inc*Math.exp(ext))}`;
  $('mh').textContent=`Where ${kf(S.inc)} from ${curA.city} goes further`;
}

// ---------- what you get for the same money ----------
const SZ=[750,1100,1700,2400,3200]; // typical sq ft for 1 to 5 bedrooms, est.
const ppsfOf=p=>p.ppsf||median(p.h.map((h,i)=>h/SZ[i]));
const areaOf=p=>p.cbsa?AREAS[p.cbsa]:null;
function drawGet(pa,pb){
  const nA=pa.city||pa.place,nB=pb.city||pb.place;let h='';
  if(!S.own){
    const bud=monthly(pa,'a'),L=HT.rent,fits=L.filter(t=>pb.r[t[2]]<=bud),best=fits[fits.length-1];
    h+=`<p class="lead">Your ${usd(bud)} a month for a ${htype()[1].toLowerCase()} in ${esc(nA)} `+(best?`rents a <b>${best[1].toLowerCase()}</b> in ${esc(nB)}, with ${usd(bud-pb.r[best[2]])} a month left over.`:`isn't enough for even a studio in ${esc(nB)}. The same home costs ${usd(price(pb,'b')-bud)} a month more there.`)+'</p>';
    const mx=Math.max(bud,...L.map(t=>pb.r[t[2]]));
    h+=`<div class="tiers">`+L.map(t=>{const v=pb.r[t[2]],ok=v<=bud;return`<div class="tier${ok?' ok':''}"><span>${t[1]}</span><span class="tb"><i style="width:${v/mx*100}%"></i></span><span>${usd(v)}${ok?' ✓':''}</span></div>`}).join('')+`<div class="tier you"><span>Your budget</span><span class="tb"><i style="width:${bud/mx*100}%"></i></span><span>${usd(bud)}</span></div></div>`;
  }else{
    const P=price(pa,'a'),fa=P/ppsfOf(pa),fb=P/ppsfOf(pb),L=HT.own,fits=L.filter(t=>pb.h[t[2]]<=P),best=fits[fits.length-1];
    h+=`<p class="lead">The ${kf(P)} a ${htype()[1].toLowerCase()} costs in ${esc(nA)} buys about <b>${(Math.round(fb/100)*100).toLocaleString("en-US")} sq ft</b> in ${esc(nB)}, compared with about ${(Math.round(fa/100)*100).toLocaleString("en-US")} sq ft at home`+(best?`. That's a typical <b>${best[1].toLowerCase()}</b> there.`:'.')+`</p>`;
    const mx=Math.max(P,...L.map(t=>pb.h[t[2]]));
    h+=`<div class="tiers">`+L.map(t=>{const v=pb.h[t[2]],ok=v<=P;return`<div class="tier${ok?' ok':''}"><span>${t[1]}</span><span class="tb"><i style="width:${v/mx*100}%"></i></span><span>${kf(v)}${ok?' ✓':''}</span></div>`}).join('')+`<div class="tier you"><span>Your budget</span><span class="tb"><i style="width:${P/mx*100}%"></i></span><span>${kf(P)}</span></div></div>`;
  }
  const sq=p=>p.sqft?Math.round(p.sqft).toLocaleString('en-US')+' sq ft':'–',pp=p=>usd(ppsfOf(p))+(p.ppsf?'':est);
  h+=`<div class="scroll" style="margin-top:18px"><table class="stack"><thead><tr><th></th><th class="num">${esc(nA)}</th><th class="num">${esc(nB)}</th></tr></thead><tbody>
    <tr><td>Price per sq ft, homes for sale</td><td class="num">${pp(pa)}</td><td class="num">${pp(pb)}</td></tr>
    <tr><td>Typical home size for sale</td><td class="num">${sq(pa)}</td><td class="num">${sq(pb)}</td></tr>
    <tr><td>Typical 3 bed home value</td><td class="num">${usd(pa.h[2])}</td><td class="num">${usd(pb.h[2])}</td></tr></tbody></table></div>`;
  $('getH').innerHTML=h;
  const aA=areaOf(pa),aB=areaOf(pb),nm=(a,k,f=x=>x)=>a&&a[k]!=null?f(a[k]):'–';
  const deg=x=>x+'°F',yes=x=>x>0?'Yes':'No';
  const rows=[
    ["Sunny days a year",nm(aA,'sunny'),nm(aB,'sunny')],
    ["Rainy days a year",nm(aA,'rainy'),nm(aB,'rainy')],
    ["Snowy days a year",nm(aA,'snowy'),nm(aB,'snowy')],
    ["Days over 90°F",nm(aA,'hot'),nm(aB,'hot')],
    ["July average high",nm(aA,'julHi',deg),nm(aB,'julHi',deg)],
    ["January average low",nm(aA,'janLo',deg),nm(aB,'janLo',deg)],
    ["Parks within 25 miles",nm(aA,'parks',x=>x.toLocaleString('en-US')),nm(aB,'parks',x=>x.toLocaleString('en-US'))],
    ["Beaches within 25 miles",nm(aA,'beaches'),nm(aB,'beaches')],
    ["Ocean coast within 25 miles",nm(aA,'coast',yes),nm(aB,'coast',yes)],
    ["Named lakes within 25 miles",nm(aA,'lakes'),nm(aB,'lakes')],
    ["Hiking trails within 25 miles",nm(aA,'trails'),nm(aB,'trails')],
    ["Golf courses within 25 miles",nm(aA,'golf'),nm(aB,'golf')],
    ["Ski areas within 60 miles",nm(aA,'ski'),nm(aB,'ski')]
  ];
  $('gt').innerHTML=`<thead><tr><th></th><th class="num">${esc(nA)}</th><th class="num">${esc(nB)}</th></tr></thead><tbody>`+rows.map(r=>`<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td class="num">${r[2]}</td></tr>`).join('')+'</tbody>';
  $('gn').textContent=(aA&&aB)?`Weather is the average of ${aB.years||'recent years'} from Open-Meteo. Outdoor counts are from OpenStreetMap around the center of each metro area, so they describe the wider region, not one zip.`:'Weather and outdoor numbers are only available for metro areas, and the yearly download may still be filling in.';
}
// ---------- share link in the page address ----------
function enc(id){return id||'x'}
function writeHash(){
  if(!curA)return;
  const h=['v1','i'+Math.round(S.inc),'f'+S.fs,'e'+S.earners+'s'+Math.round(S.split),'o'+(S.own?1:0),'t'+S.ht,'d'+(+S.kd||0),'k'+(+S.ks||0),'a'+enc(S.a)].concat(S.b.filter(Boolean).map(b=>'b'+b));
  const acts=ACTS.filter(a=>+S.acts[a[0]]>0).map(a=>'q'+a[0]+S.acts[a[0]]);
  try{history.replaceState(null,'','#'+h.concat(acts).join('-'))}catch(e){}
}
function readHash(){
  const h=location.hash.slice(1);if(!h.startsWith('v1-'))return;
  const b=[],acts={};
  for(const s of h.split('-').slice(1)){
    const k=s[0],v=s.slice(1);
    if(k==='i')S.inc=+v||S.inc;else if(k==='f')S.fs=v==='m'?'m':'s';else if(k==='e'){const m=v.match(/^(\d)s(\d+)/);if(m){S.earners=+m[1];S.split=+m[2]}}
    else if(k==='o')S.own=v==='1';else if(k==='t')S.ht=v;else if(k==='d')S.kd=+v||0;else if(k==='k')S.ks=+v||0;else if(k==='a')S.a=v;else if(k==='b')b.push(v);
    else if(k==='q'){const m=v.match(/^([a-z]+)(\d+)$/);if(m)acts[m[1]]=+m[2]}
  }
  if(b.length)S.b=b;S.acts=acts;S.ca=S.cb=0;
}
function load(){curA=byId(S.a);curB=S.b.map(byId).filter(Boolean);save();render()}

// ---------- events ----------
function bind(){
  combo($('pa'),id=>{S.a=id;load()});
  $('f').addEventListener('submit',e=>e.preventDefault());
  $('inc').addEventListener('input',()=>{S.inc=+String($('inc').value).replace(/[^\d.]/g,'');save();render()});
  $('inc').addEventListener('blur',()=>{if(S.inc>0)$('inc').value=S.inc.toLocaleString('en-US')});
  $('addb').addEventListener('click',()=>{if(S.b.length<5){S.b.push('');bUI();$('pb'+(S.b.length-1)).focus()}});
  $('bs').addEventListener('click',e=>{const x=e.target.closest('[data-x]');if(x){S.b.splice(+x.dataset.x,1);focus=0;bUI();load()}});
  $('fs').addEventListener('change',()=>{S.fs=$('fs').value;save();render()});
  $('e1').addEventListener('click',()=>{S.earners=1;save();render()});
  $('e2').addEventListener('click',()=>{S.earners=2;save();render()});
  $('sp').addEventListener('input',()=>{const v=+$('sp').value;if(v>=0&&v<=100){S.split=v;save();render()}});
  const setMode=o=>{if(S.own===o)return;S.own=o;S.ht=o?'o3':'r2';S.ca=S.cb=0;$('ca').value=$('cb').value='';save();render()};
  $('mr').addEventListener('click',()=>setMode(false));$('mo').addEventListener('click',()=>setMode(true));
  $('ht').addEventListener('change',()=>{S.ht=$('ht').value;save();render()});
  for(const w of['a','b'])$('c'+w).addEventListener('input',()=>{S['c'+w]=+String($('c'+w).value).replace(/[^\d.]/g,'')||0;save();render()});
  $('dp').addEventListener('input',()=>{const v=+$('dp').value;if(v>=0&&v<=100){S.dp=v;save();render()}});
  $('rate').addEventListener('input',()=>{const v=+$('rate').value;if(v>=0&&v<30){S.rate=v;save();render()}});
  for(const id of['kd','ks'])$(id).addEventListener('input',()=>{S[id]=Math.max(0,Math.min(8,+$(id).value||0));save();render()});
  $('ccc').addEventListener('input',()=>{S.ccc=+String($('ccc').value).replace(/[^\d.]/g,'')||0;save();render()});
  $('acts').addEventListener('input',e=>{const id=e.target.id.slice(2);S.acts[id]=Math.max(0,+e.target.value||0);save();render()});
  $('addc').addEventListener('click',()=>{S.cust.push({n:'',v:0});actUI();$('cn'+(S.cust.length-1)).focus()});
  $('custs').addEventListener('input',e=>{const m=e.target.id.match(/^c([nv])(\d+)$/);if(!m)return;const c=S.cust[+m[2]];if(m[1]==='n')c.n=e.target.value;else c.v=+String(e.target.value).replace(/[^\d.]/g,'')||0;save();render()});
  $('custs').addEventListener('click',e=>{const x=e.target.closest('[data-cx]');if(x){S.cust.splice(+x.dataset.cx,1);actUI();save();render()}});
  $('sv').addEventListener('change',()=>{S.save=$('sv').value;save();render()});
  $('sh').addEventListener('input',e=>{const c=e.target.id.slice(2),v=+e.target.value;if(v>=0){S.sh[c]=v;save();render()}});
  $('rs').addEventListener('click',()=>{S.sh={...DEF.sh};S.save='n';$('sv').value='n';shareUI();save();render()});
  const pickMetro=id=>{const i=curB.findIndex(p=>p.id===id);if(i>=0)focus=i;else{if(S.b.length>=5)S.b[focus]=id;else{S.b.push(id);focus=S.b.filter(Boolean).length-1}S.b=S.b.filter(Boolean)}bUI();load();$('vd').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'})};
  $('rk').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b)pickMetro(b.dataset.m)});
  $('ol').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){focus=+b.dataset.f;S.cb=0;$('cb').value='';render()}});
  $('rkm').addEventListener('click',()=>{showAll=!showAll;render()});
  const svg=$('map'),tip=$('tip');
  svg.addEventListener('click',e=>{const c=e.target.closest('circle');if(c)pickMetro(c.dataset.m)});
  svg.addEventListener('mousemove',e=>{const c=e.target.closest('circle');if(!c){tip.style.display='none';return}const r=svg.parentElement.getBoundingClientRect();tip.style.display='block';tip.style.left=(e.clientX-r.left)+'px';tip.style.top=(e.clientY-r.top)+'px';tip.textContent=c.querySelector('title').textContent});
  svg.addEventListener('mouseleave',()=>tip.style.display='none');
  window.addEventListener('hashchange',()=>{readHash();bUI();actUI();fill();load()});
}
function fill(){
  $('inc').value=S.inc.toLocaleString('en-US');$('fs').value=S.fs;$('sp').value=S.split;$('dp').value=S.dp;$('rate').value=S.rate;$('sv').value=S.save;
  $('ca').value=S.ca||'';$('cb').value=S.cb||'';$('kd').value=S.kd;$('ks').value=S.ks;$('ccc').value=S.ccc||'';
  $('pa').value=labelOf(byId(S.a));
}
// palette
const setPal=v=>{document.documentElement.dataset.pal=v;for(const b of $('pal').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.p===v);try{localStorage.setItem('colpal',v)}catch(e){}if(curA)render()};
$('pal').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setPal(b.dataset.p)});
let pal='teal';try{pal=localStorage.getItem('colpal')||'teal'}catch(e){}
setPal(pal);

// ---------- boot ----------
let GEO=null;
async function getJSON(url,onBytes){
  const r=await fetch(url);if(!r.ok)throw new Error(url+' '+r.status);
  if(!onBytes||!r.body)return r.json();
  const rd=r.body.getReader(),parts=[];let n=0;
  for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length;onBytes(n)}
  return JSON.parse(new TextDecoder().decode(await new Blob(parts).arrayBuffer()));
}
(async()=>{
  try{
    const [z,m,st,meta,geo,ar]=await Promise.all([
      getJSON('data/zips.json',n=>{$('load').textContent=`Loading data for every US zip code… ${(n/1048576).toFixed(1)} MB`}),
      getJSON('data/metros.json'),getJSON('data/states.json'),getJSON('data/meta.json').catch(()=>null),getJSON('data/states-albers-10m.json').catch(()=>null),getJSON('data/areas.json').catch(()=>({}))]);
    STT=st;NATL=st.national;GEO=geo;AREAS=ar||{};
    for(const r of z.rows){const o=rec(z.cols,r);ZIP.set(o.zip,o);const k=norm(o.place)+o.st.toLowerCase();if(!CITY.has(k))CITY.set(k,[]);CITY.get(k).push(o)}
    CITYKEYS=[...CITY.keys()];
    MET=m.rows.map(r=>{const o=rec(m.cols,r);o.id=r[0];o.label=o.place;return o});
    for(const o of MET)METID.set(o.id,o);
    if(meta){$('asof').textContent=`Data refreshed ${meta.built}. ${meta.counts?.zips?.toLocaleString('en-US')||''} zip codes and ${meta.counts?.metros||''} metro areas.`+(Object.entries(meta.sources||{}).filter(([k,v])=>!v.ok).length?' Some sources were unavailable on the last refresh and use fallbacks: '+Object.entries(meta.sources).filter(([k,v])=>!v.ok).map(([k])=>k.replace(/_/g,' ')).join(', ')+'.':'')}
    $('load').hidden=true;
    readHash();
    if(!byId(S.a))S.a=CITY.has('hermosabeachca')?'chermosabeachca':(MET[0]?.id||'');
    if(!S.b.some(byId))S.b=[CITY.has('peachtreecityga')?'cpeachtreecityga':MET[1]?.id,CITY.has('alpharettaga')?'calpharettaga':MET[2]?.id].filter(Boolean);
    S.b=S.b.filter(byId);
    fill();bUI();htUI();actUI();shareUI();bind();load();
    if(Object.values(S.acts).some(v=>+v>0)||S.cust.length)$('actd').open=true;
  }catch(e){$('load').textContent='Could not load the data: '+e.message;console.error(e)}
})();
}
