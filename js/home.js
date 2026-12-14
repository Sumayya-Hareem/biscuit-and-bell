/* ---------- hero slideshow and Bell ---------- */
(function(){
  const hero=$('#top');if(!hero)return;
  const slides=$$('#slides .slide'),caps=$$('#caps .cap'),dots=$$('#hDots .hdot'),N=slides.length;
  const vids=slides.map(s=>s.querySelector('video')),bell=$('#bellVid'),pauseBtn=$('#vidToggle'),bellEl=$('#bell');
  let cur=0,userPaused=false,offscreen=false;
  const play=v=>{if(!v)return;const p=v.play();if(p&&p.catch)p.catch(()=>{})};
  const stopped=()=>userPaused||offscreen||document.hidden;
  function attach(v){if(!v||v.dataset.on||reduceMotion)return;v.dataset.on='1';v.preload='auto';const s=document.createElement('source');s.src=v.dataset.src;s.type='video/mp4';v.appendChild(s);v.load()}
  function startAt(v){if(!v||reduceMotion||stopped())return;const go=()=>{try{v.currentTime=.85}catch(e){}if(!stopped())play(v)};if(v.readyState>=1)go();else v.addEventListener('loadedmetadata',go,{once:true})}
  function sync(){
    const stop=stopped();hero.classList.toggle('hpaused',stop);
    vids.forEach((v,i)=>{if(!v||!v.dataset.on)return;if(i===cur&&!stop&&v.paused&&v.readyState>=2)play(v);else if(i===cur&&stop)v.pause()});
    if(bell&&bell.dataset.on){if(stop)bell.pause();else if(bell.paused&&bell.readyState>=2)play(bell)}
  }
  function restart(i){i.style.animation='none';void i.offsetWidth;i.style.animation=''}
  function show(n){
    n=(n+N)%N;const prev=cur;cur=n;
    slides.forEach((s,k)=>{s.classList.toggle('on',k===n);s.setAttribute('aria-hidden',k===n?'false':'true')});
    caps.forEach((c,k)=>{c.toggleAttribute('inert',k!==n);c.classList.toggle('on',k===n)});
    dots.forEach((d,k)=>{if(k===n){d.setAttribute('aria-current','true');restart(d.querySelector('i'))}else d.removeAttribute('aria-current')});
    attach(vids[n]);startAt(vids[n]);attach(vids[(n+1)%N]);
    if(prev!==n&&vids[prev]){const pv=vids[prev];setTimeout(()=>{if(cur!==prev)pv.pause()},1000)}
    hero.style.setProperty('--dwell','8s');
  }
  dots.forEach((d,k)=>{
    d.addEventListener('click',()=>show(k));
    d.querySelector('i').addEventListener('animationend',()=>{if(!stopped()&&dots[cur]===d)show(cur+1)});
    d.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const t=(k+(e.key==='ArrowRight'?1:-1)+N)%N;show(t);dots[t].focus()}});
  });
  $('#hPrev').addEventListener('click',()=>show(cur-1));
  $('#hNext').addEventListener('click',()=>show(cur+1));
  if(reduceMotion){hero.classList.add('hstill');if(pauseBtn)pauseBtn.hidden=true}
  else if(pauseBtn)pauseBtn.addEventListener('click',()=>{
    userPaused=!userPaused;pauseBtn.toggleAttribute('data-paused',userPaused);
    pauseBtn.setAttribute('aria-label',userPaused?'Play slideshow':'Pause slideshow');pauseBtn.querySelector('span').textContent=userPaused?'Play':'Pause';
    sync();
  });
  let sx=0,sy=0;
  hero.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});
  hero.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)show(cur+(dx<0?1:-1))},{passive:true});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{offscreen=!es[0].isIntersecting;sync()}).observe(hero);
  document.addEventListener('visibilitychange',sync);
  /* Bell, a real black cat in the window */
  if(bell&&!reduceMotion){
    bell.dataset.on='1';bell.preload='auto';const s=document.createElement('source');s.src=bell.dataset.src;s.type='video/mp4';bell.appendChild(s);
    bell.addEventListener('loadedmetadata',()=>{try{bell.currentTime=.85}catch(e){}if(!stopped())play(bell)},{once:true});bell.load();
  }
  const petBtn=$('#petBell'),petNote=$('#petNote');let petCount=+load('bb_pets',0)||0;
  if(petBtn)petBtn.addEventListener('click',()=>{
    petCount++;save('bb_pets',petCount);
    purr(2600);heartsFx(bellEl,petBtn);
    petNote.textContent='Mrrrp. '+(petCount===1?'You have petted Bell once.':'You have petted Bell '+petCount+' times.');
    petNote.classList.add('on');clearTimeout(petNote._t);petNote._t=setTimeout(()=>petNote.classList.remove('on'),3400);
    bellEl.classList.add('petted');clearTimeout(bellEl._p);bellEl._p=setTimeout(()=>bellEl.classList.remove('petted'),900);
  });
  show(0);sync();
})();


/* ---------- home: teasers ---------- */
$('#hTiles').innerHTML=PAGES.map(p=>`<a class="tile" href="${p.href}"><span class="ti">${ICONSVG(p.icon,26)}</span><h3>${p.name}</h3><p>${p.blurb}</p><span class="go">Open ${ARROW}</span></a>`).join('');
$('#hCatLinks').innerHTML=CATEGORIES.map(c=>`<a class="chip" href="shop.html#${SLUG[c]}">${esc(c)}<small>${PRODUCTS.filter(p=>p.cat===c).length}</small></a>`).join('');
$('#hProducts').innerHTML=PRODUCTS.slice().sort((a,b)=>b.n-a.n).slice(0,4).map(pcardHTML).join('');
$('#hCats').innerHTML=['mochi','pepper','otis'].map(id=>acardHTML(KATS.find(k=>k.id===id))).join('');
$('#hReviews').innerHTML=[REVIEWS[0],REVIEWS[2]].map(rcardHTML).join('');
window.onWishChange=()=>{};
