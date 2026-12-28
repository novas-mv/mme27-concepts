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
const ways=[...document.querySelectorAll('.way')],pics=[...document.querySelectorAll('.pics .ph')];
const bring=a=>pics.forEach((x,k)=>x.classList.toggle('top',k===ways.indexOf(a)));
ways.forEach(a=>a.addEventListener('focus',()=>bring(a)));
// Hover for photos, tickets, cards and the three words. They tilt and slide when pointed at, so each is tested
// against the place where it rests: it stays up until the mouse leaves that place, and cannot flicker.
(()=>{let up=null,x=-1,y=-1,wait=0;
const css=(e,p)=>parseFloat(getComputedStyle(e).getPropertyValue(p))||0;
const piece=e=>{const p=e?.closest?.('.way,.ph,.ticket,.card');if(!p||p.closest('.stage,.finder')||p.matches('.pick'))return null;return p.closest('.clip.ph')||p};
// is the mouse in a w by h box around cx, cy, turned by deg?
const box=(cx,cy,w,h,deg)=>{const a=-deg*Math.PI/180,dx=x-cx,dy=y-cy;return Math.abs(dx*Math.cos(a)-dy*Math.sin(a))<=w/2&&Math.abs(dx*Math.sin(a)+dy*Math.cos(a))<=h/2};
const rests=(e,pad=0)=>{const b=e.getBoundingClientRect(),way=e.matches('.way'),r=css(e,'--r'),cx=b.left+b.width/2-(way?css(e,'translate'):0),cy=b.top+b.height/2,w=e.offsetWidth,h=e.offsetHeight,p=pad*2;
 if(box(cx,cy,w+p,h+p,r))return true;const t=way&&e.querySelector('.tag');if(!t)return false;
 const a=r*Math.PI/180,dx=t.offsetLeft+t.offsetWidth/2-w/2,dy=t.offsetTop+t.offsetHeight/2-h/2;
 return box(cx+dx*Math.cos(a)-dy*Math.sin(a),cy+dx*Math.sin(a)+dy*Math.cos(a),t.offsetWidth+p,t.offsetHeight+p,r+css(t,'--r'))};
const front=e=>e.matches('.ph')?0:1; // words, tickets and cards lie on top of photos
const set=e=>{if(e===up)return;up?.classList.remove('up');up=e;e?.classList.add('up');if(e?.matches('.way'))bring(e)};
const look=()=>{wait=0;if(up&&!up.isConnected)up=null;const p=x<0?null:piece(document.elementFromPoint(x,y)),ok=p&&rests(p,1);if(p===up)return;
 if(up&&x>=0&&rests(up,6)&&!(ok&&front(p)>front(up)))return;
 set(ok?p:null)};
const soon=()=>{wait||(wait=requestAnimationFrame(look))};
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;x=e.clientX;y=e.clientY;soon()},{passive:true});
addEventListener('scroll',()=>{if(x>=0)soon()},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{x=-1;soon()})})();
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
