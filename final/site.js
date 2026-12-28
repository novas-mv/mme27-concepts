// Phone menu
(()=>{const b=document.querySelector('.menu'),n=document.getElementById('nav');
const set=o=>{b.setAttribute('aria-expanded',o);n.classList.toggle('open',o)};
b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){set(false);b.focus()}})})();
// Silent clips: play only while on screen, always with a pause button. Reduced motion starts paused.
document.querySelectorAll('.clip').forEach(c=>{const v=c.querySelector('video'),b=c.querySelector('button');
let wants=!matchMedia('(prefers-reduced-motion:reduce)').matches;
const label=()=>{b.textContent=wants?'Pause video':'Play video'};
const play=()=>v.play().catch(()=>{wants=false;label()});
b.addEventListener('click',()=>{wants=!wants;label();wants?play():v.pause()});
new IntersectionObserver(([e])=>{if(e.isIntersecting){if(wants)play()}else v.pause()},{threshold:.25}).observe(v);
label()});

// Pause button for the moving bands
document.querySelectorAll('.pause').forEach(b=>b.addEventListener('click',()=>{const s=document.body.classList.toggle('still');b.textContent=s?'Play the moving words':'Pause the moving words'}));
// Three ways in: the word you point at brings up its photo
(()=>{const w=[...document.querySelectorAll('.way')],p=[...document.querySelectorAll('.pics .ph')];
w.forEach((a,i)=>['pointerenter','focus'].forEach(e=>a.addEventListener(e,()=>p.forEach((x,k)=>x.classList.toggle('top',k===i)))))})();
// Motion: skipped in full when the visitor asks for less
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 // Pieces land on the page as they scroll in, one after another
 const land=[...document.querySelectorAll('main .ph,main .tag,main .ticket,main .card:not(.pick),main .strip,main .titles li')].filter(e=>!e.closest('.stage')&&!e.closest('.pics')&&!e.parentElement.closest('.clip.ph')&&!e.closest('.way'));
 const io=new IntersectionObserver(es=>{es.filter(e=>e.isIntersecting).forEach((e,i)=>{const t=e.target;t.style.setProperty('--d',Math.min(i*.08,.5)+'s');t.classList.replace('pre','in');io.unobserve(t);
  t.addEventListener('animationend',ev=>{if(ev.target===t)t.classList.remove('in')})})},{rootMargin:'0px 0px -6% 0px'});
 land.forEach(e=>{e.classList.add('pre');io.observe(e)});
 // Drift: measured from each piece's own place and capped, so nothing ends up where it should not be
 const cap=(v,m)=>Math.max(-m,Math.min(m,v)),els=[...document.querySelectorAll('[data-sp],[data-sx]')];let pos=[],tick=0;
 const measure=()=>{els.forEach(e=>e.style.translate='none');pos=els.map(e=>{const r=e.getBoundingClientRect();return r.top+scrollY+r.height/2});draw()};
 const draw=()=>{tick=0;const mid=scrollY+innerHeight/2,k=innerWidth>860?1:.5;els.forEach((e,i)=>{const d=pos[i]-mid,hero=e.closest('.scatter');
  if(e.dataset.sx)e.style.translate=cap(d*e.dataset.sx,innerWidth*.035)+'px 0';
  else e.style.translate='0 '+cap((hero?-scrollY:d)*-e.dataset.sp*(hero?-1:1)*k,60)+'px'})};
 addEventListener('scroll',()=>{tick||(tick=requestAnimationFrame(draw))},{passive:true});
 let wide=innerWidth;addEventListener('resize',()=>{if(innerWidth!==wide){wide=innerWidth;measure()}}); // a phone's address bar changes only the height
 addEventListener('load',measure);measure();
}
