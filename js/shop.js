/* ---------- shop page ---------- */
const S={cat:'All',stage:'any',q:'',sort:'pop',saved:false};
function filtered(){
  const words=S.q.toLowerCase().split(/\s+/).filter(Boolean);
  const a=PRODUCTS.filter(p=>{
    if(S.saved&&!wish.has(p.id))return false;
    if(S.cat!=='All'&&p.cat!==S.cat)return false;
    if(S.stage!=='any'&&p.stage!=='all'&&p.stage!==S.stage)return false;
    if(words.length){const h=(p.name+' '+p.cat+' '+p.blurb+' '+STAGE_LABEL[p.stage]).toLowerCase();return words.every(w=>h.includes(w))}
    return true;
  });
  const by={pop:(x,y)=>y.n-x.n,low:(x,y)=>x.price-y.price,high:(x,y)=>y.price-x.price,rate:(x,y)=>y.rating-x.rating||y.n-x.n};
  return a.sort(by[S.sort]);
}
function renderChips(){
  const el=$('#catChips');
  const mkc=(label,count,active,attr)=>`<button class="chip" type="button" aria-pressed="${active}" ${attr}>${label}${count!=null?`<small>${count}</small>`:''}</button>`;
  el.innerHTML=mkc('All',PRODUCTS.length,S.cat==='All'&&!S.saved,'data-c="All"')+CATEGORIES.map(c=>mkc(esc(c),PRODUCTS.filter(p=>p.cat===c).length,S.cat===c&&!S.saved,`data-c="${esc(c)}"`)).join('')+mkc('Saved',wish.size,S.saved,'data-saved="1"');
}
function renderGrid(){
  const list=filtered();
  $('#resultCount').textContent=list.length===PRODUCTS.length?`Showing all ${list.length} products`:`${list.length} of ${PRODUCTS.length} products`;
  $('#pgrid').innerHTML=list.length?list.map(pcardHTML).join('')
  :`<div class="empty">${catSVG('black',{label:'A confused black cat'})}<p><b>${S.saved&&!wish.size?'Nothing saved yet':'Nothing matches'}</b></p><p>${S.saved&&!wish.size?'Tap the heart on any product to keep it here.':'Cats are picky too. Try fewer words or clear the filters.'}</p><button class="btn btn-sm btn-ink" type="button" id="emptyReset">Clear filters</button></div>`;
}
function renderShop(){renderChips();renderGrid()}
function syncInputs(){$('#q').value=S.q;$('#stage').value=S.stage;$('#sort').value=S.sort}
function resetFilters(){S.cat='All';S.stage='any';S.q='';S.sort='pop';S.saved=false;syncInputs();renderShop()}
$('#catChips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;if(b.dataset.saved){S.saved=!S.saved;if(S.saved)S.cat='All'}else{S.cat=b.dataset.c;S.saved=false}renderShop()});
$('#q').addEventListener('input',e=>{S.q=e.target.value.trim();renderGrid()});
$('#stage').addEventListener('change',e=>{S.stage=e.target.value;renderGrid()});
$('#sort').addEventListener('change',e=>{S.sort=e.target.value;renderGrid()});
$('#resetFilters').addEventListener('click',resetFilters);
$('#pgrid').addEventListener('click',e=>{if(e.target.closest('#emptyReset'))resetFilters()});
window.onWishChange=()=>{renderChips();if(S.saved)renderGrid()};
$('#finderArt').innerHTML=catSVG('tuxedo',{label:'A tuxedo cat',collar:'#e88aa1'});

/* links such as shop.html#toys, shop.html#stage-kitten, shop.html#saved and shop.html#finder */
function applyHash(){
  const h=location.hash.slice(1);if(!h)return;
  let hit=true;
  if(SLUG_CAT[h]){S.cat=SLUG_CAT[h];S.stage='any';S.q='';S.saved=false}
  else if(/^stage-(kitten|adult|senior)$/.test(h)){S.cat='All';S.stage=h.slice(6);S.q='';S.saved=false}
  else if(h==='saved'){S.cat='All';S.saved=true}
  else if(h==='finder'){openFinder();return}
  else hit=false;
  if(!hit)return;
  syncInputs();renderShop();
  requestAnimationFrame(()=>{const t=$('#shopTop');if(t)t.scrollIntoView({block:'start'})});
}
addEventListener('hashchange',applyHash);

/* ---------- food finder ---------- */
const FQ=[
  {k:'age',q:'How old is your cat?',o:[['kitten','Under 1 year'],['adult','1 to 10 years'],['senior','11 years or older']]},
  {k:'tummy',q:'Does your cat have a sensitive stomach?',o:[['often','Yes, often'],['some','Now and then'],['no','No, an iron stomach']]},
  {k:'tex',q:'What does your cat prefer to eat?',o:[['dry','Dry food'],['wet','Wet food'],['both','Both, or not sure']]}
];
let fa={};
function finderStep(i){
  const s=FQ[i];
  $('#finderBody').innerHTML=`<p class="qz-step">Question ${i+1} of ${FQ.length}</p><h3>${s.q}</h3><div class="qz-opts">${s.o.map(([v,l])=>`<button type="button" data-v="${v}">${l}<small>→</small></button>`).join('')}</div>`;
  $$('#finderBody .qz-opts button').forEach(b=>b.addEventListener('click',()=>{fa[s.k]=b.dataset.v;i+1<FQ.length?finderStep(i+1):finderResult()}));
  const f=$('#finderBody .qz-opts button');f&&f.focus();
}
function finderResult(){
  const {age,tummy,tex}=fa;let dry,why;
  if(age==='kitten'){dry=PBY['kitten-dry'];why='Made for growing kittens, with extra protein and calories.'}
  else if(age==='senior'||tummy==='often'){dry=PBY['gentle-senior'];why=age==='senior'?'Easy to digest, with joint support for older cats.':'A gentle recipe for sensitive stomachs.'}
  else{dry=PBY['salmon-dry'];why=tummy==='some'?'Salmon first, with pumpkin to help digestion. Switch slowly.':'Our best-loved everyday food, with salmon as the first ingredient.'}
  const wet=PBY['chicken-pate'];const wwhy=age==='senior'?'Soft and easy to eat, with extra moisture.':age==='kitten'?'Smooth enough for small mouths and fine for all life stages.':'Smooth, high in moisture and complete for all life stages.';
  const picks=tex==='dry'?[[dry,why]]:tex==='wet'?[[wet,wwhy]]:[[dry,why],[wet,wwhy]];
  $('#finderBody').innerHTML=`<p class="qz-step">Our pick${picks.length>1?'s':''}</p><h3>Here is what we would try</h3><div class="qz-res">${picks.map(([p,w])=>`<div class="qz-item" style="--tile:${p.tile}"><div class="lart" style="background:${p.tile}">${prodImg(p)}</div><div><h4>${esc(p.name)}</h4><p>${esc(w)}</p><div class="rowbtns"><button class="btn btn-sm" type="button" data-fadd="${p.id}">Add ${money(p.price)}</button><a class="btn btn-sm btn-ghost" href="product.html#${p.id}">Details</a></div></div></div>`).join('')}</div><p class="fine" style="margin-top:1rem">Change foods gradually over 7 to 10 days. <a class="linkbtn" href="guide.html#switch-food">Read how</a> · <button class="linkbtn" type="button" id="fAgain">Start again</button></p>`;
}
$('#finderBody').addEventListener('click',e=>{
  const a=e.target.closest('[data-fadd]'),v=e.target.closest('[data-fview]');
  if(a){addToCart(a.dataset.fadd,0,false,1);toast('Added '+PBY[a.dataset.fadd].name)}
  else if(e.target.id==='fAgain'){fa={};finderStep(0)}
});
function openFinder(){fa={};finderStep(0);openDlg($('#finderDlg'))}
$('#openFinder').addEventListener('click',openFinder);

renderShop();
renderFaq($('#shopFaq'),FAQ.shop);
$('#shopGuides').innerHTML=['switch-food','litter','scratch'].map(id=>GUIDES.find(g=>g.id===id)).map(g=>`<a class="gcard" href="guide.html#${g.id}"><span class="gi" style="--gbg:${g.bg}">${ICONSVG(g.icon)}</span><h3>${esc(g.title)}</h3><p>${esc(g.tease)}</p><span class="rt">${g.mins} min read</span></a>`).join('');
applyHash();
