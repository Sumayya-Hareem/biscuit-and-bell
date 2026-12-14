
/* ---------- cat extras: purr, hearts, wall, sleeper, peek, paw trail ---------- */
let audioCtx=null;
function purr(ms){
  try{
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    audioCtx=audioCtx||new AC();if(audioCtx.state==='suspended')audioCtx.resume();
    const ac=audioCtx,t0=ac.currentTime,dur=ms/1000,n=ac.sampleRate*2,buf=ac.createBuffer(1,n,ac.sampleRate),d=buf.getChannelData(0);
    let last=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.2}
    const src=ac.createBufferSource();src.buffer=buf;src.loop=true;
    const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=520;lp.Q.value=.7;
    const am=ac.createGain();am.gain.value=.55;
    const lfo=ac.createOscillator();lfo.type='sine';lfo.frequency.value=24;
    const lg=ac.createGain();lg.gain.value=.45;lfo.connect(lg);lg.connect(am.gain);
    const master=ac.createGain();master.gain.setValueAtTime(0,t0);master.gain.linearRampToValueAtTime(.5,t0+.35);
    master.gain.setValueAtTime(.5,t0+Math.max(.4,dur-.7));master.gain.linearRampToValueAtTime(0,t0+dur);
    src.connect(lp);lp.connect(am);am.connect(master);master.connect(ac.destination);
    src.start(t0);lfo.start(t0);src.stop(t0+dur+.05);lfo.stop(t0+dur+.05);
  }catch(e){}
}
const HEART='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" fill="#ff7a94"/></svg>';
function heartsFx(host,anchor){
  if(reduceMotion||!host.animate)return;
  const cx=anchor.offsetLeft+anchor.offsetWidth/2,cy=anchor.offsetTop+anchor.offsetHeight*.22;
  for(let i=0;i<6;i++){
    const h=document.createElement('span');h.className='heartfx';h.innerHTML=HEART;
    h.style.left=(cx+Math.random()*80-40)+'px';h.style.top=cy+'px';host.appendChild(h);
    const a=h.animate([
      {transform:'translate(0,0) scale(.5) rotate(0deg)',opacity:0},
      {opacity:1,offset:.2},
      {transform:`translate(${Math.random()*60-30}px,-130px) scale(${.9+Math.random()*.5}) rotate(${Math.random()*40-20}deg)`,opacity:0}
    ],{duration:1300+Math.random()*700,delay:i*110,easing:'ease-out',fill:'backwards'});
    a.onfinish=()=>h.remove();
  }
}

/* sleeping cat */
(function(){
  const s=$('#sleeper'),n=$('#sleepNote');if(!s)return;let t;
  s.addEventListener('click',()=>{
    s.classList.add('awake');n.textContent='Mrrp? Biscuit opens one eye, decides you are not food, and goes back to sleep.';
    clearTimeout(t);t=setTimeout(()=>{s.classList.remove('awake');n.textContent='Biscuit is asleep. Please scroll quietly.'},4300);
  });
})();

/* peeking cat: a link to the adoption page, peeks up from the bottom corner */
(function(){
  const pk=$('#peek');if(!pk)return;
  if(document.body.dataset.nopeek){pk.remove();return}
  const pupils=$$('.pp',pk);let nearFoot=false,tick=false;
  function upd(){const on=scrollY>600&&!nearFoot;pk.classList.toggle('show',on);pk.tabIndex=on?0:-1;pk.setAttribute('aria-hidden',on?'false':'true')}
  addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;upd()})},{passive:true});
  if('IntersectionObserver' in window){
    const f=$('.foot');if(f)new IntersectionObserver(es=>{nearFoot=es[0].isIntersecting;upd()},{threshold:.12}).observe(f);
  }
  addEventListener('pointermove',e=>{
    if(!pk.classList.contains('show'))return;
    const r=pk.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height*.4),d=Math.hypot(dx,dy)||1,k=Math.min(1,d/260);
    pupils.forEach(p=>{p.style.transform=`translate(${dx/d*3.6*k}px,${dy/d*3*k}px)`});
  },{passive:true});
  upd();
})();

/* paw-print trail (mouse only) */
(function(){
  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;if(!fine||reduceMotion)return;
  let on=load('bb_paws','on')!=='off';
  const tg=$('#pawToggle');
  function label(){if(tg){tg.hidden=false;tg.textContent='Paw prints: '+(on?'on':'off');tg.setAttribute('aria-pressed',String(on))}}
  if(tg)tg.addEventListener('click',()=>{on=!on;save('bb_paws',on?'on':'off');label()});
  label();
  const layer=document.createElement('div');layer.className='pawlayer';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer);
  const pool=Array.from({length:14},()=>{const p=document.createElement('i');p.className='paw';layer.appendChild(p);return p});
  let idx=0,lx=null,ly=null,side=1,dist=0;
  addEventListener('pointermove',e=>{
    if(!on||e.pointerType!=='mouse')return;
    if(lx===null){lx=e.clientX;ly=e.clientY;return}
    const dx=e.clientX-lx,dy=e.clientY-ly,d=Math.hypot(dx,dy);lx=e.clientX;ly=e.clientY;dist+=d;
    if(dist<70)return;dist=0;
    const t=e.target;if(t.closest&&t.closest('input,textarea,select,dialog,button,a,label,summary,.chips,.peek,.pet'))return;
    const ang=Math.atan2(dy,dx),nx=-Math.sin(ang)*9*side,ny=Math.cos(ang)*9*side;side=-side;
    const p=pool[idx++%pool.length];p.classList.remove('go');
    p.style.left=(e.clientX+nx)+'px';p.style.top=(e.clientY+ny)+'px';p.style.setProperty('--t',`rotate(${ang*180/Math.PI+90}deg)`);
    void p.offsetWidth;p.classList.add('go');
  },{passive:true});
})();
