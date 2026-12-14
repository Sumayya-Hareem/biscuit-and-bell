/* ---------- community page ---------- */
$('#rgrid').innerHTML=REVIEWS.map(rcardHTML).join('');

/* wall of fame */
const mine=[];
function renderWall(){
  const mineHtml=mine.map((m,i)=>`<button class="pola" type="button" data-mine="${i}" style="--r:-2"><img src="${m}" alt="A photo you added" width="560" height="560"><span>Your cat. Only you can see this one.</span></button>`).join('');
  $('#polas').innerHTML=WALL.map((w,i)=>`<button class="pola" type="button" data-pola="${i}" style="--r:${w.r}"><img src="${w.img}" alt="${esc(w.alt)}" width="560" height="560" loading="lazy" decoding="async"><span>${esc(w.cap)}</span></button>`).join('')+mineHtml+
    `<label class="pola add" style="--r:1.5"><input class="vh" type="file" accept="image/*" id="wallFile"><span class="plus" aria-hidden="true">+</span><span>Your cat here. Pick a photo to pin it up. It stays on your screen only.</span></label>`;
}
function openPola(src,alt,cap){$('#wdlgBody').innerHTML=`<img class="wph" src="${src}" alt="${esc(alt)}"><p class="wcap">${esc(cap)}</p>`;openDlg($('#wdlg'))}
$('#polas').addEventListener('click',e=>{
  const b=e.target.closest('[data-pola]'),m=e.target.closest('[data-mine]');
  if(b){const w=WALL[+b.dataset.pola];openPola(w.img,w.alt,w.cap)}
  else if(m){openPola(mine[+m.dataset.mine],'A photo you added','Your cat. Only you can see this one.')}
});
$('#polas').addEventListener('change',e=>{
  if(e.target.id!=='wallFile')return;
  const f=e.target.files&&e.target.files[0];if(!f||!/^image\//.test(f.type))return;
  if(mine.length>=4){toast('That is four photos pinned. Reload to start fresh.');return}
  try{mine.push(URL.createObjectURL(f))}catch(err){return}
  renderWall();toast('Pinned. Only you can see it.');
});
renderWall();


/* upcoming dates, worked out from today */
const ds=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function nextDay(dow,weeksAhead){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+((dow-d.getDay()+7)%7||7)+(weeksAhead||0)*7);return d}
const EVENTS=[
  {d:nextDay(6,0),time:'11:00 am',title:'Kitten social',text:'An hour of supervised play for kittens and the people who are thinking about adopting one.',tag:'Free, drop in'},
  {d:nextDay(2,0),time:'6:00 pm',title:'Cat first-aid evening',text:'A relaxed talk on what is normal, what is not and when to call a vet. Bring questions.',tag:'Free, bring a friend'},
  {d:nextDay(0,0),time:'12:00 pm',title:'Adoption open house',text:'All eight cats are out, the kettle is on, and the staff have time to talk.',tag:'Free, drop in'}
].sort((a,b)=>a.d-b.d);
$('#events').innerHTML=EVENTS.map(e=>`<li class="ev"><time datetime="${ds(e.d)}"><b>${e.d.toLocaleDateString('en-US',{day:'numeric'})}</b><span>${e.d.toLocaleDateString('en-US',{month:'short'})}</span></time><div><h3>${esc(e.title)}</h3><p class="pmeta">${e.d.toLocaleDateString('en-US',{weekday:'long'})} at ${e.time} · ${esc(e.tag)}</p><p>${esc(e.text)}</p></div></li>`).join('');
$('#storyForm').addEventListener('submit',e=>{
  e.preventDefault();const n=$('#sname').value.trim(),c=$('#scat').value.trim(),d=$('#storyDone');
  d.textContent=`Thanks, ${n}. This is a sample site, so the story about ${c} was not sent or posted. A live version would send it to the shop for approval.`;d.hidden=false;e.target.reset();
});
