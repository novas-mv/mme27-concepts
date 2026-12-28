// The stall data and the map. Used by book.js and exhibitors.js.
// The park lines (media/park.svg) and stall places are traced from media/floorplan-official.webp.
const $=id=>document.getElementById(id);
// [number, centre x, centre y, side, tilt]. Numbers are SAMPLE: the plan's own are too small to read.
const plan=[["C1",506.8,621.3,16,0],["C2",506.8,604.8,16,0],["S3",506.8,588.6,16,0],["S4",506.8,568.8,16,0],["S5",506.8,552.9,16,0],["S6",506.8,532.9,16,0],["S7",506.8,516.5,16,0],["S8",506.8,500.9,16,0],["S9",506.8,480.9,16,0],["S10",506.8,464.9,16,0],["S11",506.9,448.9,16,0],["C12",506.8,433.1,16,0],["C13",506.8,417.2,16,0],["C14",506.8,390.8,16,0],["C15",506.8,374.5,16,0],["S16",506.8,354.8,16,0],["S17",506.8,338.3,16,0],["S18",506.8,318.4,16,0],["S19",506.8,302.4,16,0],["S20",506.8,286.6,16,0],["S21",506.8,270.9,16,0],["S22",506.8,254.8,16,0],["S23",506.8,235.4,16,0],["S24",506.8,219.3,16,0],["C25",506.8,200.4,16,0],["C26",506.8,184,16,0],["C27",461.6,621.3,16,0],["C28",461.6,604.8,16,0],["S29",461.5,588.6,16,0],["S30",461.6,568.5,16,0],["S31",461.5,552.9,16,0],["S32",461.6,536.8,16,0],["S33",461.6,516.8,16,0],["S34",461.5,500.9,16,0],["S35",461.5,480.9,16,0],["S36",461.6,464.9,16,0],["S37",461.6,449.0,16,0],["C38",461.6,433.1,16,0],["C39",461.6,417.2,16,0],["C40",461.6,390.8,16,0],["C41",461.6,374.5,16,0],["S42",461.6,354.4,16,0],["S43",461.6,338.4,16,0],["S44",461.6,322.6,16,0],["S45",461.6,302.9,16,0],["S46",461.6,287.1,16,0],["S47",461.6,271.1,16,0],["S48",461.5,251.7,16,0],["S49",461.5,235.9,16,0],["S50",461.6,219.9,16,0],["C51",461.6,200.4,16,0],["C52",461.6,184,16,0],["D1",507.0,1515.2,16,0],["D2",507.0,1499.8,16,0],["D3",507.0,1483.7,16,0],["D4",507.0,1463.7,16,0],["D5",507.0,1447.8,16,0],["D6",507.0,1427.8,16,0],["D7",507.0,1411.7,16,0],["D8",507.0,1396.0,16,0],["D9",507.0,1376.0,16,0],["D10",507.0,1359.8,16,0],["D11",507.0,1344.3,16,0],["D12",507.0,1328.2,16,0],["D13",507.0,1312.3,16,0],["D14",506.9,1213.2,16,0],["D15",507.0,1197.3,16,0],["D16",507.0,1181.8,16,0],["D17",507.0,1166.0,16,0],["D18",507.0,1146.3,16,0],["D19",507.0,1130.2,16,0],["D20",507.0,1114.3,16,0],["D21",507.1,1095.0,16,0],["D22",507.0,1079.0,16,0],["D23",461.6,1531.1,16,0],["D24",461.6,1515.3,16,0],["D25",461.6,1499.8,16,0],["D26",461.6,1483.8,16,0],["D27",461.6,1463.7,16,0],["D28",461.6,1447.9,16,0],["D29",461.6,1431.8,16,0],["D30",461.7,1411.8,16,0],["D31",461.6,1396.2,16,0],["D32",461.6,1376.0,16,0],["D33",461.7,1359.9,16,0],["D34",461.6,1344.4,16,0],["D35",461.6,1328.5,16,0],["D36",461.7,1312.3,16,0],["D37",461.7,1214.2,16,0],["D38",461.8,1198.1,16,0],["D39",461.8,1182.3,16,0],["D40",461.8,1166.3,16,0],["D41",461.7,1146.6,16,0],["D42",461.8,1130.8,16,0],["D43",461.8,1115.0,16,0],["D44",461.7,1095.2,16,0],["D45",461.6,1079.0,16,0],["B1",1115.5,744.2,25.4,-11.2],["B2",1090.3,749.2,25.4,-11.2],["B3",1065.1,754.0,25.4,-11.2],["B4",1040.0,758.9,25.4,-11.2],["B5",1014.8,763.9,25.4,-11.2],["B6",989.6,768.8,25.4,-11.2],["B7",964.5,773.6,25.4,-11.2],["B8",939.3,778.5,25.4,-11.2],["B9",914.1,783.4,25.4,-11.2],["B10",889.0,788.3,25.4,-11.2],["B11",863.8,793.1,25.4,-11.2],["B12",838.6,798.1,25.4,-11.2],["B13",813.4,803.0,25.4,-11.2],["B14",788.2,807.9,25.4,-11.2],["B15",763.1,812.8,25.4,-11.2],["B16",738.0,817.6,25.4,-11.2],["B17",712.8,822.5,25.4,-11.2],["B18",687.6,827.5,25.4,-11.2],["B19",662.4,832.4,25.4,-11.2],["B20",637.3,837.2,25.4,-11.2],["B21",612.1,842.1,25.4,-11.2],["B22",586.8,847.0,25.4,-11.2],["B23",701.9,767.0,25.4,-11.2],["B24",727.1,762.0,25.4,-11.2],["B25",752.3,757.1,25.4,-11.2],["B26",777.5,752.2,25.4,-11.2],["B27",802.6,747.4,25.4,-11.2],["B28",827.8,742.5,25.4,-11.2],["B29",853.0,737.6,25.4,-11.2],["B30",878.1,732.7,25.4,-11.2],["B31",903.3,727.8,25.4,-11.2],["B32",928.5,723.0,25.4,-11.2],["B33",953.7,718.0,25.4,-11.2],["B34",978.9,713.1,25.4,-11.2],["B35",1004.0,708.2,25.4,-11.2],["B36",1029.2,703.4,25.4,-11.2],["B37",1054.3,698.5,25.4,-11.2],["B38",1079.5,693.6,25.4,-11.2],["B39",1104.7,688.7,25.4,-11.2],["K1",1165.8,734.4,25.4,-11.2],["K2",1155.0,678.8,25.4,-11.2],["K3",1140.5,739.3,25.4,-11.2],["K4",1130.0,683.6,25.4,-11.2],["K5",676.8,771.6,25.4,-11.2],["K6",651.5,776.5,25.4,-11.2],["K7",612.7,744.5,25.4,0],["K8",612.7,718.7,25.4,0],["K9",586.7,693.2,25.4,0],["K10",561.8,851.8,25.4,-11.2],["K11",560.8,693.2,25.4,0],["K12",536.5,856.6,25.4,-11.2],["K13",535.5,693.2,25.4,0],["K14",503.8,975.2,25.4,0],["K15",503.8,949.9,25.4,0],["K16",503.8,924.1,25.4,0],["K17",503.7,1000.9,25.4,0],["K18",411.7,880.9,25.4,-11.2],["K19",409.1,664.0,25.4,40],["K20",392.6,683.8,25.4,40],["K21",386.6,885.8,25.4,-11.2],["K22",361.4,890.6,25.4,-11.2],["K23",336.2,895.5,25.4,-11.2],["K24",310.4,899.5,25.4,-11.2],["K25",308.1,776.8,25.4,30],["K26",295.0,799.0,25.4,30],["K27",285.8,905.4,25.4,-11.2]];
// SAMPLE exhibitors and availability: f free, h on hold, s taken. Replace with the live list. Each taken stall needs a name, and may have a logo (an image path).
// Add ?full to the address of either page to see it with every stall taken.
const pattern='sfssfhsfsssfsfshssfsfssfs';
const stalls=plan.map(([id,x,y,d,r],i)=>({id,x,y,d,r,c:id[0],s:{s:'sold',h:'hold',f:'free'}[pattern[(i*7+(i>>3))%pattern.length]]}));
if(new URLSearchParams(location.search).has('full'))stalls.forEach(s=>s.s='sold');
// SAMPLE names: brands from the client's past-expo logo sheet, cut into media/logos. None of them is confirmed for 2027.
const brands={D:'PADI|SSI|RAID|Aqua Lung|Suunto|Scubapro|OceanMaster|Jobe',
B:'Yamaha|Honda Marine|Suzuki Marine|Yanmar|Silvercraft|Oryx|Majesty Yachts|Sadira|Sea Line|HamiltonJet|Torqeedo|OXE Diesel|John Deere|MAN|Doosan|Perkins|Raymarine|Garmin|Weichai|Isuzu|Kohler|Himoinsa|Solé Diesel|Twin Disc|Vetus|Seajet|Sea Hawk|FG Wilson|Mitsubishi Engine|Kubota|Humphree|Genie|Bomac',
rest:'PPG|Marol|Totachi|Scott Bader|TotalEnergies|NGK|Scanstrut|Golight|Triangle|Autonautic|Hanjin Pump|Rule|Vackson|Tosun|Sunplast|Varta|Sintex|Sinopec|SCG|Noblex|Shibaura|Unimax|Ultraguard|Yutong|SSHE|Viga|Osmo|Sunflex|Seaflo|JM Baxi|NSK|Petrol Ofisi|Prestone|Olym|NOK|Makita|Magnetron|Lovol|Renner|Bosch|National Paints|Filtersun|Hempel|Kritika|Koyo|Castrol|Puma|Advance|Stazo|Adolin|Parker|Yachticon|TMC|Separ Filter|Motul|Start Batteries|Robline|Sunbrella|Shell Rimula|Toptul|Sigma Coatings|KS Tools|Analox|Victron Energy|Brilliant Tools|Hankook|Mastervolt|Bering|Transocean Coatings|Polyform|Jabsco|PYI|Riviera|Idest|International|Star brite|Emaux|ACDelco|BEP Marine|Donaldson|Martyr|Mobil|Ancor|Autosol|Sika|ITS|Fusion'};
for(const k in brands)brands[k]=brands[k].split('|');
const slug=n=>n.toLowerCase().replace(/é/g,'e').replace(/[^a-z0-9]+/g,'-');
stalls.filter(s=>s.s==='sold').forEach((s,i)=>{const n=brands[s.c==='K'?'B':s.c]?.shift()||brands.rest.shift()||brands.B.shift();s.name=n||'Exhibitor '+(i+1);s.logo=n?`media/logos/${slug(n)}.webp`:''});
const full=!stalls.some(s=>s.s==='free');
if(full)document.querySelector('.bar .right .btn').hidden=true;
const get=id=>stalls.find(s=>s.id===id);
const types=[ // box = the part of the park each choice moves to: left, top, width, height
{id:'bare',name:'Bare space',size:'3 × 3 m',from:'From USD 1,400',cats:'SC',where:'Trade hall',box:[440,140,90,500]},
{id:'booth',name:'Booth',size:'3 × 3 m, walls',from:'From USD 1,700',cats:'SC',where:'Trade hall',box:[440,140,90,500]},
{id:'outdoor',name:'Outdoor space',size:'5 × 5 m',from:'From USD 1,850',cats:'BK',where:'Outdoor area',box:[265,640,920,375]},
{id:'south',name:'Diving hall',size:'3 × 3 m',from:'Price on request',cats:'D',where:'Diving hall',box:[440,1050,90,500]}];
const zones=[{id:'hall',name:'Trade hall',cats:'SC',box:types[0].box},{id:'outdoor',name:'Outdoor area',cats:'BK',box:types[2].box},{id:'south',name:'Diving hall',cats:'D',box:types[3].box}];
const price={S:{bare:1400,booth:1700},C:{bare:1700,booth:1900},B:1850,K:2000,D:0};
const size={S:'3 × 3 m',C:'3 × 3 m, corner',B:'5 × 5 m, outdoor',K:'5 × 5 m, outdoor corner',D:'3 × 3 m'};
const area={S:'Trade hall',C:'Trade hall',B:'Outdoor area',K:'Outdoor area',D:'Diving hall'};
const usd=n=>'USD '+n.toLocaleString('en-US');
const safe=t=>t.replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const say=t=>{$('say').textContent=t};

// o.active(stall): can be chosen. o.name(stall): its spoken name. o.target(): the part of the park to show, or null for all of it.
// o.room(): space covered by floating cards. o.tag(stall): [small line, big line]. o.hit(stall): chosen. o.all(): "Whole park" pressed. o.blank(): empty ground pressed
function stallMap(o){
const NS='http://www.w3.org/2000/svg',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(n,a,t)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(t)e.textContent=t;return e};
let sel=null;
// ---- Draw
[[451,150,67,482],[451,1060,67,482]].forEach(([x,y,width,height])=>$('halls').append(el('rect',{x,y,width,height,class:'hall'})));
[[461.5,164,17,20],[507,164,17,20],[461.5,1531,16,16],[504,1531,9,16],[461.5,1259,16,68],[508,1259,14,48]].forEach(([x,y,width,height])=>$('halls').append(el('rect',{x:x-width/2,y:y-height/2,width,height,class:'fix'})));
[[351,732,27,37,38],[373,744,27,37,38]].forEach(([x,y,width,height,r])=>$('halls').append(el('rect',{x:x-width/2,y:y-height/2,width,height,class:'fix',transform:`rotate(${r} ${x} ${y})`})));
const names=[[484.5,391,-90,'Trade hall'],[484.5,1370,-90,'Diving hall'],[800,772,-11.2,'Boats and equipment'],[484.5,118,0,'Exit to Semilis and Metro Mall'],[484.5,1578,0,'Ferry terminal'],[1232,690,0,'Main entrance'],[1232,690,0,'Amin Avenue',1]].map(([x,y,r,t,n])=>{const e=el('text',{x,y},t);e.p=[x,y,r,n||0];if(x===1232)e.style.textAnchor='start';$('names').append(e);return e});
stalls.forEach(s=>{const g=el('g',{class:'st2 '+s.s,'data-id':s.id,transform:`translate(${s.x} ${s.y}) rotate(${s.r})`}),h=s.d/2-.7;
 g.append(el('rect',{x:-h,y:-h,width:h*2,height:h*2}),el('text',{y:s.d*.13,'font-size':s.d*(s.id.length>2?.36:.42)},s.id));
 if(o.active(s)){g.setAttribute('role','button');g.setAttribute('tabindex',0);g.setAttribute('aria-label',o.name(s))}
 s.g=g;$('stalls').append(g)});

// ---- Camera: x, y = centre of the window in the park, k = pixels per unit
const svg=$('svg'),cam={x:700,y:830,k:.5};let W=0,H=0,raf=0;
const flat=()=>innerHeight<=520,phone=()=>W<=860||flat();
const draw=()=>{cam.k=Math.min(7,Math.max(kmin,cam.k));cam.x=Math.min(1450,Math.max(-50,cam.x));cam.y=Math.min(1700,Math.max(-50,cam.y));
 svg.setAttribute('viewBox',`${cam.x-W/2/cam.k} ${cam.y-H/2/cam.k} ${W/cam.k} ${H/cam.k}`);
 const f=Math.min(17,Math.max(13,cam.k*9))/cam.k;names.forEach(e=>{const [x,y,r,n]=e.p;e.setAttribute('font-size',f);e.setAttribute('transform',`rotate(${r} ${x} ${y})`);e.setAttribute('y',y+f*.35+n*f*1.2)});
 names.slice(0,3).forEach((e,i)=>e.style.display=phone()&&cam.k<(i===2?.45:.24)?'none':'');svg.classList.toggle('far',cam.k<1.02);hidePrice()};
let kmin=.3;
const go=(to,fast)=>{cancelAnimationFrame(raf);if(calm||fast){Object.assign(cam,to);return draw()}
 const a={...cam},t0=performance.now();(function step(now){const p=Math.min(1,Math.max(0,(now-t0)/650)),e=1-(1-p)**4;
 cam.k=a.k*(to.k/a.k)**e;const q=to.k===a.k?e:(1/a.k-1/cam.k)/(1/a.k-1/to.k);cam.x=a.x+(to.x-a.x)*q;cam.y=a.y+(to.y-a.y)*q;draw();if(p<1)raf=requestAnimationFrame(step)})(t0)};
const frame=(fast)=>{const t=o.target(),m=o.room();let [x,y,w,h]=t?t.box:phone()?[196,90,1360,1510]:[230,100,1100,1500];const aw=W-m.l-m.r,ah=H-m.t-m.b;let k=Math.min(aw/w,ah/h),cx=x+w/2,cy=y+h/2;
 kmin=Math.min(aw/1500,ah/1700)*.9;
 if(t){const min=phone()?(t.id==='outdoor'?1.85:2.8):t.id==='outdoor'?1:1.5;
  if(k<min){k=min;const f=stalls.filter(s=>t.cats.includes(s.c)&&o.active(s)),vw=aw/k,vh=ah/k,near=s=>f.filter(o=>Math.abs(o.x-s.x)<vw/2&&Math.abs(o.y-s.y)<vh/2);
   const c=f.map(s=>near(s)).sort((a,b)=>b.length-a.length)[0];if(w>vw)cx=c.reduce((a,s)=>a+s.x,0)/c.length;if(h>vh)cy=c.reduce((a,s)=>a+s.y,0)/c.length}}
 go({k,x:cx-(m.l-m.r)/2/k,y:cy-(m.t-m.b)/2/k},fast)};
const zoomAt=(f,px=W/2,py=H/2,fast)=>{const k=Math.min(7,Math.max(kmin,cam.k*f)),ux=cam.x+(px-W/2)/cam.k,uy=cam.y+(py-H/2)/cam.k;go({k,x:ux-(px-W/2)/k,y:uy-(py-H/2)/k},fast)};
const mid=()=>{const m=o.room();return [(m.l+W-m.r)/2,(m.t+H-m.b)/2]};
$('in').onclick=()=>zoomAt(1.6,...mid());$('out').onclick=()=>zoomAt(1/1.6,...mid());$('all').onclick=o.all;

// Drag to move. Pinch, or Ctrl/Cmd + scroll, to zoom. A plain scroll still moves the page.
const P=new Map();let moved=0,gap=0;const at=e=>{const r=svg.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
svg.addEventListener('pointerdown',e=>{if(e.button)return;cancelAnimationFrame(raf);P.set(e.pointerId,at(e));if(P.size===1)moved=0;gap=0});
addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const o=P.get(e.pointerId),n=at(e);P.set(e.pointerId,n);
 if(P.size===2){const [a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoomAt(d/gap,(a[0]+b[0])/2,(a[1]+b[1])/2,true);gap=d;moved=99;return}
 moved+=Math.hypot(n[0]-o[0],n[1]-o[1]);if(moved>5){svg.classList.add('drag');cam.x-=(n[0]-o[0])/cam.k;cam.y-=(n[1]-o[1])/cam.k;draw()}});
['pointerup','pointercancel'].forEach(t=>addEventListener(t,e=>{P.delete(e.pointerId);gap=0;if(!P.size)svg.classList.remove('drag')}));
svg.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoomAt(Math.exp(-e.deltaY*(e.deltaMode?.05:.008)),...at(e),true)},{passive:false});

// ---- Choose, and the yellow tag
svg.addEventListener('click',e=>{const g=e.target.closest('.st2');if(moved>5)return;if(g)o.hit(get(g.dataset.id));else o.blank?.()});
svg.addEventListener('keydown',e=>{const g=e.target.closest?.('.st2');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();o.hit(get(g.dataset.id))}});
const hidePrice=()=>{$('price').hidden=true;if(sel)showPrice(get(sel).g)};
const showPrice=g=>{const s=get(g.dataset.id);if(s.d*cam.k<14)return;const r=g.getBoundingClientRect(),q=$('stage').getBoundingClientRect(),p=$('price'),[a,b]=o.tag(s);p.innerHTML=`<small>${a}</small>${safe(b)}`;p.hidden=false;
 const left=r.right-q.left+10,flip=left+p.offsetWidth>W-10;p.style.left=(flip?r.left-q.left-p.offsetWidth-10:left)+'px';p.style.top=(r.top-q.top+r.height/2-p.offsetHeight/2)+'px'};
svg.addEventListener('pointerover',e=>{const g=e.target.closest('.st2');if(e.pointerType==='mouse'&&g&&!P.size)showPrice(g);else hidePrice()});svg.addEventListener('pointerleave',hidePrice);
svg.addEventListener('focusin',e=>{const g=e.target.closest('.st2');if(!g||!g.matches(':focus-visible'))return;const s=get(g.dataset.id),m=o.room(),x=(s.x-cam.x)*cam.k+W/2,y=(s.y-cam.y)*cam.k+H/2;
 if(s.d*cam.k<20||x<m.l||x>W-m.r||y<m.t||y>H-m.b)goTo(s,1.6,true);showPrice(g)});svg.addEventListener('focusout',hidePrice);
const goTo=(s,min,fast)=>{const m=o.room(),k=Math.max(cam.k,min);go({k,x:s.x-(m.l-m.r)/2/k,y:s.y-(m.t-m.b)/2/k},fast)};
const fit=()=>{const w=svg.clientWidth,h=svg.clientHeight;if(!w||(w===W&&h===H))return;const first=!W,wide=w!==W;W=w;H=h;first||wide?frame(true):draw()};
const bar=()=>{document.documentElement.style.setProperty('--bar',document.querySelector('.bar').offsetHeight+'px');fit()};
addEventListener('resize',bar);
return {cam,go,goTo,frame,fit,bar,phone,flat,hidePrice,size:()=>[W,H],far:s=>s.d*cam.k<20,calm,tell:s=>showPrice(s.g),
 select(id){if(sel)get(sel).g.classList.remove('sel');sel=id;if(id)get(id).g.classList.add('sel');hidePrice()},get sel(){return sel}};
}
