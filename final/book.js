// Booking: choose a type, pick free stalls, send the list to the sales team
(()=>{
let type=null;
// The picks stay for this visit, so a look at another page does not lose them
const KEY='mme27-picks',saved=()=>{try{return JSON.parse(sessionStorage.getItem(KEY))||[]}catch{return []}};
const picks=new Map(saved().filter(([id,k])=>stalls.some(s=>s.id===id&&s.s==='free'&&('SC'.includes(s.c)?k==='bare'||k==='booth':k===null)))),T=()=>types.find(t=>t.id===type);
const typeOf=s=>s.c==='D'?'south':'BK'.includes(s.c)?'outdoor':type==='booth'?'booth':'bare';
const cost=id=>{const p=price[get(id).c];return typeof p==='object'?p[picks.get(id)]:p};
const tagOf=s=>{const p=price[s.c];return typeof p==='object'?(type&&p[type]?usd(p[type]):'From '+usd(p.bare)):p?usd(p):'Price on request'};
// Free space that the floating cards leave open
const room=()=>M.phone()?{l:12,r:12,t:$('types').getBoundingClientRect().bottom-$('stage').getBoundingClientRect().top+8,...(M.flat()?{l:364,b:14}:{b:$('pick').offsetHeight+16})}:{l:document.querySelector('.dock').offsetWidth+30,r:30,t:26,b:76};
const M=stallMap({room,target:T,active:s=>s.s==='free',name:s=>`Stall ${s.id}, ${size[s.c]}, free`,all:()=>setType(null),
 tag:s=>[`${s.id} · ${size[s.c]}`,s.s==='sold'?'Taken':s.s==='hold'?'On hold':picks.has(s.id)?'Picked':tagOf(s)],
 // Far out, or another type: move closer first
 hit(s){const t=T();if(M.far(s)||(t&&!t.cats.includes(s.c)))return setType(typeOf(s));if(s.s==='free')toggle(s.id);else M.tell(s)}});

function toggle(id){const s=get(id);if(picks.delete(id))say(`Stall ${id} removed`);else{picks.set(id,'SC'.includes(s.c)?(type==='booth'?'booth':'bare'):null);say(`Stall ${id} added. ${picks.size} picked.`)}render();M.hidePrice();const m=document.querySelector('.mine');if(m&&picks.has(id))m.scrollTo(m.scrollWidth,m.scrollHeight);clear(s)}
// A phone's tray grows as you pick. Keep the stall you just picked above it
function clear(s){if(!M.phone()||!picks.has(s.id)||!$('listbox').hidden)return;const {cam}=M,H=M.size()[1],y=(s.y-cam.y)*cam.k+H/2,low=H-room().b-s.d*cam.k/2-6;if(y>low)M.go({k:cam.k,x:cam.x,y:cam.y+(y-low)/cam.k})}
function setType(t){type=t;render();if(t&&M.phone()){const b=$('types').querySelector(`[data-t=${t}]`);$('types').scrollTo({left:b.offsetLeft-12,behavior:M.calm?'auto':'smooth'})}M.frame();const n=T();say(n?`${n.name}: ${n.where}`:'Whole park')}
// Phones have no "Whole park" button, so the first choice is All
{const b=document.createElement('button');b.type='button';b.className='every';b.dataset.t='';b.innerHTML='<b>All</b>';b.onclick=()=>setType(null);$('types').append(b)}
types.forEach(t=>{const b=document.createElement('button');b.type='button';b.dataset.t=t.id;const n=stalls.filter(s=>t.cats.includes(s.c)&&s.s==='free').length;
 b.innerHTML=`<b>${t.name.replace(/ (.+)/,'<i> $1</i>')}</b><span>${t.size}</span><span class="from">${t.from}</span><span class="n">${n} free</span>`;b.onclick=()=>setType(t.id);$('types').append(b)});
const flip=()=>{const on=$('listbox').hidden;$('listbox').hidden=!on;$('mode').setAttribute('aria-pressed',on);$('mode').textContent=on?'Map':'List';tray()};
$('mode').onclick=flip;$('pick').addEventListener('click',e=>{if(e.target.matches('.ask .link')){flip();$('pick').querySelector('.ask .link').focus({preventScroll:true})}});

function render(){const t=T();
 document.querySelectorAll('#types button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.t||null)===type));
 stalls.forEach(s=>{s.g.classList.toggle('off',!!t&&!t.cats.includes(s.c));if(s.s==='free')s.g.setAttribute('aria-pressed',picks.has(s.id))});
 $('where').textContent=(t?t.where:'All')+': free stalls';
 const keep=document.activeElement?.dataset?.row,free=stalls.filter(s=>s.s==='free'&&(!t||t.cats.includes(s.c)));
 $('list').innerHTML='<ul>'+free.map(s=>{const on=picks.has(s.id);return `<li><b>${s.id}</b><span>${area[s.c]}<br>${size[s.c]}</span><span class="p">${tagOf(s)}</span><button class="btn small${on?'':' line'}" type="button" data-row="${s.id}" aria-pressed="${on}" aria-label="Pick stall ${s.id}">${on?'Picked':'Pick'}</button></li>`}).join('')+'</ul>';
 $('list').querySelectorAll('button').forEach(b=>b.onclick=()=>toggle(b.dataset.row));if(keep)$('list').querySelector(`[data-row="${keep}"]`)?.focus();
 tray();$('stage').style.setProperty('--pick',$('pick').offsetHeight+'px')}
const kind=id=>({bare:'Bare',booth:'Booth'})[picks.get(id)]||(get(id).c==='D'?'Diving':'Outdoor');
const early=new Date()<new Date('2027-01-06T00:00+05:00');  // extras cost more after 5 January, Maldives time
function tray(){try{sessionStorage.setItem(KEY,JSON.stringify([...picks]))}catch{}const P=$('pick'),ids=[...picks.keys()],t=T(),n=stalls.filter(s=>s.s==='free'&&(!t||t.cats.includes(s.c))).length;
 // One line for phones: what to do now, and the way to the list
 const line=(a,b)=>`<div class="ask"><p><b>${a}</b>${b}</p><button class="link" type="button">${$('listbox').hidden?'List':'Map'}</button></div>`;P.classList.toggle('has',!!ids.length);
 if(!ids.length){P.innerHTML='<h2>Your stalls</h2><p class="slot">Pick a blue stall</p>'+line(t?'Tap a blue stall':'Choose a type, or tap the map',`${n} free, ${(t?t.from:'from USD 1,400').replace(/^[FP]/,c=>c.toLowerCase())}`);return}
 const sum=ids.reduce((a,id)=>a+cost(id),0),ask=ids.filter(id=>!cost(id)).length;
 const total=sum?usd(sum)+(ask?` + ${ask} on request`:''):'Price on request';
 const msg='Hi, I would like to book at MME27:\n'+ids.map(id=>{const s=get(id),k=picks.get(id);return `- ${id}, ${area[s.c]}, ${k?(k==='booth'?'booth, ':'bare space, '):''}${size[s.c]}, ${cost(id)?usd(cost(id)):'price on request'}`}).join('\n')+`\nTotal: ${total}, before GST.`;
 P.innerHTML='<h2>Your stalls</h2>'+line(ids.length===1?'1 stall picked':`${ids.length} stalls picked`,'Tap more to add them')+'<ul class="mine">'+ids.map(id=>{const s=get(id),k=picks.get(id);
  return `<li><b>${id}</b><span class="as">${kind(id)}</span><span class="ty">${k?`<select class="field" data-id="${id}" aria-label="Type for stall ${id}"><option value="bare"${k==='bare'?' selected':''}>Bare space</option><option value="booth"${k==='booth'?' selected':''}>Booth</option></select>`:size[s.c]}</span><span class="p">${cost(id)?usd(cost(id)):'On request'}</span><button type="button" class="x icon-btn" data-id="${id}" aria-label="Remove stall ${id}">×</button></li>`}).join('')+
 `</ul><p class="total"><span>Total before GST</span><b>${sum?usd(sum)+(ask?`<small> + ${ask} on request</small>`:''):'On request'}</b></p><a class="btn" href="https://wa.me/9607701090?text=${encodeURIComponent(msg)}">Send on WhatsApp</a>
 <p class="fine">Your stall is booked when we confirm it. <a href="mailto:info@marineexpo.mv?subject=${encodeURIComponent('Stall booking: '+ids.join(', '))}&body=${encodeURIComponent(msg)}">Send by email</a></p>${early?'<p class="fine">Backdrops and raised floors cost 18% more after 5&nbsp;January. <a href="exhibit.html#extras">See extras</a></p>':''}`;
 P.querySelectorAll('.x').forEach(b=>b.onclick=()=>{const i=ids.indexOf(b.dataset.id);toggle(b.dataset.id);const x=P.querySelectorAll('.x');(x[Math.min(i,x.length-1)]||$('types').children[1]).focus({preventScroll:true})});
 P.querySelectorAll('select').forEach(e=>e.onchange=()=>{picks.set(e.dataset.id,e.value);say(`Stall ${e.dataset.id}: ${usd(cost(e.dataset.id))}`);tray();P.querySelector(`select[data-id="${e.dataset.id}"]`).focus()})}

const ask=()=>{const a=location.hash.slice(1);return types.some(t=>t.id===a)?a:null};
const tall=()=>$('stage').style.setProperty('--pick',$('pick').offsetHeight+'px');
if(full){document.querySelector('.dock h1').textContent='Every stall is taken.';document.querySelector('.dock').classList.add('none');$('types').innerHTML='';$('pick').innerHTML='<p><b>Every stall is taken.</b>Message us if you still want one.</p><a class="btn" href="https://wa.me/9607701090">WhatsApp the sales team</a><a class="btn line" href="exhibitors.html">See the exhibitors</a>';$('mode').hidden=true;M.bar();return}
new ResizeObserver(tall).observe($('pick'));type=ask();render();M.bar();if(type)$('types').scrollLeft=$('types').querySelector(`[data-t=${type}]`).offsetLeft-12;
addEventListener('hashchange',()=>setType(ask()));
})();
