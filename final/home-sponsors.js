// Home: the sponsor section, drawn from sponsors.js. A higher level gets bigger paper
(()=>{const at=l=>sponsors.filter(p=>p.level===l),mark=p=>p.logo?`<img src="${p.logo}" alt="${p.name}" loading="lazy">`:p.name||'<span class="tba">Logo to come</span>';
const line=l=>`<div class="helpers"><h3>${levels[l]}</h3><p>${at(l).map(p=>`<span class="nb"><b>${p.name}</b>${p.title?' '+p.title:''}</span>`).join(' ')}</p></div>`;
document.getElementById('sponsors').innerHTML=`<h2>Sponsors in 2026</h2>
<div class="top">${['main','co'].flatMap(at).map(p=>`<div class="card is-${p.level}"><span class="tag">${levels[p.level]}</span><b class="mark">${mark(p)}</b></div>`).join('')}</div>
<h3>${levels.official}</h3>
<ul class="offs">${at('official').map(p=>`<li class="card"><b class="mark">${mark(p)}</b><small>${p.title}</small></li>`).join('')}</ul>
${line('event')}${line('endorsed')}
<div class="cta"><a class="btn white" href="sponsor.html">Sponsor MME27</a></div>`})();
