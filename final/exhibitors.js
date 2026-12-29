// Exhibitors: a read-only list with a floor plan. #list shows one line each, #plan opens the floor plan, #S5 opens it at that stall, anything else is the cards
(()=>{
sponsors.forEach(p=>{const s=p.stall&&get(p.stall);if(s)Object.assign(s,{name:p.name,logo:p.logo||"",level:p.level,title:p.title||levels[p.level]})});
let zone=null,query='',view=null,left={};
const who=stalls.filter(s=>s.name).sort((a,b)=>a.name.localeCompare(b.name,'en',{numeric:true})),free=stalls.filter(s=>s.s==='free').length;
const Z=()=>zones.find(z=>z.id===zone),match=s=>!!s.name&&(!Z()||Z().cats.includes(s.c))&&(s.name+' '+s.id).toLowerCase().includes(query);
const M=stallMap({target:Z,active:s=>!!s.name,name:s=>`${s.name}, stall ${s.id}, ${area[s.c]}`,
 room:()=>M.phone()?{l:12,r:12,t:16,b:M.flat()?62:104}:{l:30,r:30,t:26,b:76},
 tag:s=>[`${s.id} · ${s.title||area[s.c]}`,s.name||(s.s==='hold'?'On hold':'Free')],
 all(){M.select(null);setZone(null)},blank(){M.select(null)},
 hit(s){if(M.far(s)&&!M.sel)return setZone(zones.find(z=>z.cats.includes(s.c)).id);M.select(M.sel===s.id?null:s.id)}});

const card=s=>`<li${s.level?` class="is-${s.level}"`:''}><a class="ex" href="#${s.id}" aria-label="${safe(s.name)}${s.level?', '+s.title:''}, stall ${s.id}. Show on the floor plan">${s.level==='main'||s.level==='co'?`<span class="tag">${s.title}</span>`:''}<span class="logo">${s.logo?`<img src="${s.logo}" alt="" loading="lazy">`:s.level?`<span class="mark">${safe(s.name)}</span>`:'Logo'}</span><b>${safe(s.name)}${s.level?`<small>${s.title}</small>`:''}</b><span class="no">${s.id}</span></a></li>`;
const group=(n,r)=>r.length?`<section><h2>${n} <span>${r.length}</span></h2><ul>${r.map(card).join('')}</ul></section>`:'';
const order=Object.keys(levels);
function list(){$('who').innerHTML='<p class="note">Sample list. The logos are from past expos. Nobody here is confirmed for 2027 yet.</p>'+(group('Sponsors',who.filter(s=>s.level&&match(s)).sort((a,b)=>order.indexOf(a.level)-order.indexOf(b.level)))+zones.map(z=>group(z.name,who.filter(s=>!s.level&&z.cats.includes(s.c)&&match(s)))).join('')||'<p class="lead">No match. Try a shorter name, or a stall number such as S5.</p>')}
function plan(){const n=who.filter(match).length;stalls.forEach(s=>s.g.classList.toggle('spo',!!s.level));stalls.forEach(s=>s.g.classList.toggle('off',(!!Z()||!!query)&&!match(s)));$('found').hidden=!query;$('found').textContent=n?`${n} found`:'No match'}
function render(){list();plan();$('zones').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.z||null)===zone))}
function setZone(z){zone=z;render();if(view==='plan')M.frame();else pin();say(`${z?Z().name:'Whole park'}: ${who.filter(match).length} exhibitors`)}
// After a filter, start at the top of the results
const top=()=>$('finder').offsetHeight-$('tools').offsetHeight,pin=()=>scrollTo({top:Math.min(scrollY,top()),behavior:'instant'});
function show(){const h=decodeURIComponent(location.hash.slice(1)),s=get(h),v=s?.name||h==='plan'?'plan':h==='list'?'list':'cards';
 if(view&&view!=='plan'&&v==='plan')left={v:view,y:scrollY};const was=view;view=v;
 $('stage').hidden=$('sample').hidden=v!=='plan';$('who').hidden=v==='plan';$('who').classList.toggle('lines',v==='list');$('views').querySelectorAll('a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+v));
 if(v==='plan'){pin();M.fit();if(s?.name){if(!match(s)){zone=null;query=$('q').value='';render()}M.select(s.id);M.goTo(s,M.phone()?2.4:1.9,was!=='plan');say(`${s.name}, stall ${s.id}, ${area[s.c]}`)}else{M.select(null);M.frame(was!=='plan')}}
 else if(was==='plan'&&left.v===v)scrollTo({top:left.y,behavior:'instant'});else if(was)pin()}
$('q').addEventListener('input',()=>{query=$('q').value.trim().toLowerCase();render();if(view!=='plan')return pin();
 const r=who.filter(match);if(query&&r.length===1){M.select(r[0].id);M.goTo(r[0],M.phone()?2.4:1.9)}else M.select(null)});
// Phones: search is an icon. It opens over the switch, across the full row; closing it clears the search
const look=on=>{$('tools').classList.toggle('looking',on);$('look').setAttribute('aria-expanded',on);if(on)return $('q').focus();
 if(query){$('q').value='';$('q').dispatchEvent(new Event('input'))}$('look').focus({preventScroll:true})};
$('look').onclick=()=>look(true);$('unlook').onclick=()=>look(false);
$('q').addEventListener('keydown',e=>{if(e.key==='Escape'&&$('unlook').checkVisibility()){e.preventDefault();look(false)}if(e.key==='Enter')$('q').blur()});
[{name:'All'},...zones].forEach(z=>{const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=z.name.replace(' area','');b.dataset.z=z.id||'';b.onclick=()=>{M.select(null);setZone(z.id||null)};$('zones').append(b)});
if(full)$('open').hidden=true;else $('free').textContent=`${free} stalls are still free.`;
history.scrollRestoration='manual';
const measure=()=>{const d=document.documentElement.style;d.setProperty('--finder',$('finder').offsetHeight+'px');d.setProperty('--title',top()+'px')};
new ResizeObserver(()=>{measure();M.fit()}).observe($('finder'));M.bar();measure();render();show();addEventListener('hashchange',show);
})();
