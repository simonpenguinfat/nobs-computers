// Scanner, belt, build film and lens. Returns a cleanup function.
export function startHero(){let alive=true;
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// name, image, size in the render's own units, what the scanner finds
const IT=[['Desktop tower','tower',4.875,5.079,'Board, memory, power supply, drive'],['Laptop','laptop',4.7,3.284,'Two boards, six battery cells, a fan, an SSD'],['Power supply','psu',3.435,1.994,'Transformer, coils, a working fan'],['Keyboard','keyboard',4.6,2.525,'Every switch still in place'],['Router','router',2.7,3.244,'One board, five ports, two antennas'],['Graphics card','gpu',2.7,1.533,'Two fans over a full heatsink'],['Hard drive','drive',1.304,1.796,'Three platters, read arm parked']];
const fill=(el,x)=>{for(let k=0;k<4;k++)IT.forEach(([n,f,w,h],i)=>{const d=document.createElement('div');d.className='it';d.style.setProperty('--iw',w);d.innerHTML=`<img src="/bytecycle/${f}${x?'-x':''}.webp" width="${Math.round(w*312.5)}" height="${Math.round(h*312.5)}" alt="" draggable="false">`;el.append(d)})};
const ta=$('ta'),tb=$('tb');fill(ta);fill(tb,1);
let first=true,an=[],W=0,off=[],stopped=still,seen=true,keep=.015;
function belt(){if(an[0]&&W)keep=(an[0].currentTime%an[0].effect.getTiming().duration)/an[0].effect.getTiming().duration;an.forEach(a=>a.cancel());W=ta.scrollWidth/4;off=[...ta.children].slice(0,IT.length).map(e=>[e.offsetLeft,e.offsetWidth]);
 if(first&&ww){first=document.readyState!='complete';keep=1-(.77*(bw-ww)+ww/2-off[0][1]/2+(still?0:150))/W;if(keep<0)keep+=1}
 const t0=document.timeline.currentTime;an=[ta,tb].map(t=>{const a=t.animate([{transform:'translate3d(0,0,0)'},{transform:`translate3d(${-W}px,0,0)`}],{duration:W/46*1000,iterations:Infinity});a.startTime=t0-keep*W/46*1000;return a});run()}
function run(){const on=!stopped&&seen;if(on){const t=an[0].currentTime||0;an.forEach(a=>{a.play();a.currentTime=t})}else{an.forEach(a=>a.pause());const t=an[0].currentTime;an.forEach(a=>a.currentTime=t)}}
const lab=()=>$('stop').textContent=stopped?'Play':'Pause';lab();
$('stop').onclick=()=>{stopped=!stopped;lab();run();film()};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;an.length&&run();film()}).observe($('bay'));
// the build: one video, normal picture on top and X-ray underneath, drawn to two canvases so both views are always the same frame
const CUE=[[0,'The pile','What came in'],[.06,'Sorting','Good parts only'],[.39,'Case','Cleaned up'],[.5,'Motherboard','Mounted'],[.565,'Power supply','In place'],[.615,'Processor','Proper thermal paste'],[.66,'Memory','Seated'],[.69,'Cooler','On top'],[.735,'Graphics card','Last one in'],[.79,'Wiring','Clean cable management'],[.84,'It works','Stress-tested']];
const ca=$('ca').getContext('2d'),cb=$('cb').getContext('2d'),V=document.createElement('video');V.muted=V.playsInline=true;V.preload='auto';let ready=false,hold=0,cue=-1;
const say=u=>{let n=0;CUE.forEach((c,i)=>{if(u>=c[0])n=i});if(n==cue)return;cue=n;$('rn').textContent=CUE[n][1];$('rt').textContent=CUE[n][2]};
const draw=()=>{if(V.readyState<2)return;ca.drawImage(V,0,0,1600,900,0,0,1600,900);cb.drawImage(V,0,900,1600,900,0,0,1600,900);say(V.currentTime/(V.duration||16))};
const film=()=>{if(!ready)return;if(stopped||!seen)V.pause();else if(!V.ended){const p=V.play();p&&p.catch(()=>{})}};
const loop=()=>{draw();if(V.requestVideoFrameCallback)V.requestVideoFrameCallback(loop);else requestAnimationFrame(loop)};
const again=()=>{clearTimeout(hold);hold=setTimeout(()=>{if(stopped||!seen)return again();document.querySelectorAll('.fm').forEach(c=>c.style.opacity=0);setTimeout(()=>{V.currentTime=0;V.addEventListener('seeked',()=>{draw();document.querySelectorAll('.fm').forEach(c=>c.style.opacity='');film()},{once:true})},520)},4200)};
V.addEventListener('ended',again);
const start=()=>{if(ready)return;ready=true;loop();if(still){V.currentTime=(V.duration||16)-.05;V.addEventListener('seeked',draw,{once:true})}else{draw();film()}};
V.addEventListener('loadeddata',start);
// until the file is in, show the finished PC
Promise.all(['/bytecycle/end-n.webp','/bytecycle/end-x.webp'].map(u=>new Promise(ok=>{const g=new Image();g.onload=()=>ok(g);g.src=u}))).then(([a,b])=>{if(!ready){ca.drawImage(a,0,0);cb.drawImage(b,0,0);say(1)}});
fetch('/bytecycle/film.mp4').then(q=>{if(!q.ok)throw 0;return q.blob()}).then(b=>{V.onerror=()=>{V.onerror=null;V.src='/bytecycle/film.mp4'};V.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}))}).catch(()=>{V.src='/bytecycle/film.mp4'});

// the window: drag, arrow keys, or tap anywhere on the bay
let touched=false;const win=$('win'),bay=$('bay'),m=document.querySelector('.machine');let x=0,ww=0,bw=0,frac=.77;
const put=v=>{x=Math.max(0,Math.min(bw-ww,v));frac=x/(bw-ww);m.style.setProperty('--x',x.toFixed(1)+'px');win.setAttribute('aria-valuenow',Math.round(frac*100))};
let vel=0,raf=0;const glide=()=>{raf=0;vel*=.92;if(Math.abs(vel)<.3)return;put(x+vel);raf=requestAnimationFrame(glide)};
// a mouse moves the scanner just by moving; touch still drags it
let goal=null,fr=0,ft=0;const follow=t=>{fr=0;if(goal===null)return;const dt=Math.min(.05,(t-ft)/1000||.016);ft=t;const d=goal-x;if(still||Math.abs(d)<.4){put(goal);goal=null;return}put(x+d*(1-Math.exp(-dt*13)));fr=requestAnimationFrame(follow)};
m.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;touched=true;cancelAnimationFrame(raf);vel=0;goal=Math.max(0,Math.min(bw-ww,e.clientX-bay.getBoundingClientRect().left-ww/2));if(!fr){ft=performance.now();fr=requestAnimationFrame(follow)}},{passive:true});
win.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse')return;win.setPointerCapture(e.pointerId);cancelAnimationFrame(raf);const s=e.clientX,x0=x;let lx=s;vel=0;const mv=q=>{vel=vel*.5+(q.clientX-lx)*.5;lx=q.clientX;put(x0+q.clientX-s)},up=()=>{win.removeEventListener('pointermove',mv);if(!still)glide()};win.addEventListener('pointermove',mv);win.addEventListener('pointerup',up,{once:true});win.addEventListener('pointercancel',up,{once:true})});
bay.addEventListener('click',e=>{if(win.contains(e.target)||e.pointerType=='mouse')return;put(e.clientX-bay.getBoundingClientRect().left-ww/2)});
win.addEventListener('keydown',e=>{goal=null;const d={ArrowLeft:-40,ArrowRight:40,ArrowDown:-40,ArrowUp:40,PageUp:200,PageDown:-200}[e.key];if(d)put(x+d);else if(e.key=='Home')put(0);else if(e.key=='End')put(bw);else return;e.preventDefault()});
function size(){bw=bay.clientWidth;ww=win.offsetWidth;put(frac*(bw-ww));belt()}
// lens: three stacked pictures, two of them clipped to the cursor
{const pl=$('plate'),ring=$('ring');let W=0,H=0,X=0,Y=0,gx=0,gy=0,rf=0,lt=0,used=false;const cl=(v,m)=>Math.max(0,Math.min(m,v)),
pt=()=>{const a=X.toFixed(1)+'px',b=Y.toFixed(1)+'px',q=pl.style;q.setProperty('--cx',a);q.setProperty('--cy',b);q.setProperty('--px',a);q.setProperty('--py',b)},
tk=t=>{rf=0;const dt=Math.min(.05,(t-lt)/1000||.016),k=still?1:1-Math.exp(-dt*12);lt=t;X+=(gx-X)*k;Y+=(gy-Y)*k;if(Math.abs(gx-X)+Math.abs(gy-Y)<.4){X=gx;Y=gy;return pt()}pt();rf=requestAnimationFrame(tk)},
at=e=>{used=true;const q=pl.getBoundingClientRect();gx=cl(e.clientX-q.left,W);gy=cl(e.clientY-q.top,H);if(!rf){lt=performance.now();rf=requestAnimationFrame(tk)}};
pl.addEventListener('pointermove',e=>{if(e.pointerType=='mouse'||e.buttons)at(e)},{passive:true});pl.addEventListener('pointerdown',e=>{if(e.pointerType!='mouse')at(e)});
ring.addEventListener('keydown',e=>{const d={ArrowLeft:[-48,0],ArrowRight:[48,0],ArrowUp:[0,-48],ArrowDown:[0,48]}[e.key];if(!d)return;e.preventDefault();used=true;X=gx=cl(gx+d[0],W);Y=gy=cl(gy+d[1],H);pt()});
new ResizeObserver(()=>{const w=pl.clientWidth,h=pl.clientHeight;if(!used){X=gx=w*(w<=820||w<h?.56:.71);Y=gy=h*(w<=820||w<h?.54:.42)}else if(W){X=gx=X/W*w;Y=gy=Y/H*h}W=w;H=h;pt()}).observe(pl)}
new ResizeObserver(size).observe(bay);document.fonts&&document.fonts.ready.then(size);addEventListener('load',size);size();
// one entrance: the scanner travels in from the left once
if(!still){const to=frac,t0=performance.now();const go=t=>{if(touched||!alive)return;const k=Math.max(0,Math.min(1,(t-t0-250)/1900)),q=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;put((.02+(to-.02)*q)*(bw-ww));if(k<1)requestAnimationFrame(go)};requestAnimationFrame(go)}
['pointerdown','keydown'].forEach(t=>win.addEventListener(t,()=>touched=true));bay.addEventListener('click',()=>touched=true);

return()=>{alive=false;V.pause();V.removeAttribute('src');an.forEach(a=>a.cancel())}}
