/* ---------- product page: product.html#salmon-dry ---------- */
const root=$('#prod');
const PERKS=[
  ['M2 7h11v9H2zM13 10h4.5l3.5 3.5V16h-8z','Free delivery over $40'],
  ['M12 4v8l4 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z','Pick up in store, ready in 2 hours'],
  ['M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5','Returns within 30 days']
];
function renderProduct(){
  const id=location.hash.slice(1),p=PBY[id];
  window.scrollTo(0,0);
  if(!p){document.title='Product not found · Biscuit & Bell';root.innerHTML=notFound('product','shop.html','Browse the shop');return}
  const x=PEXTRA[id]||{specs:[],tips:[],pairs:[]};
  const stage=p.stage==='all'?'All ages':STAGE_LABEL[p.stage];
  document.title=p.name+' · Biscuit & Bell';
  const sameCat=PRODUCTS.filter(q=>q.cat===p.cat),i=sameCat.indexOf(p),prev=sameCat[i-1],next=sameCat[i+1];
  const guide=x.guide&&GUIDES.find(g=>g.id===x.guide),svc=x.svc&&SVC.find(s=>s.id===x.svc);
  const pairs=(x.pairs||[]).map(q=>PBY[q]).filter(Boolean);
  let opt=0,sub=false,qty=1;
  root.innerHTML=`<div class="wrap">
    <nav class="crumbs onlight" aria-label="Breadcrumb"><ol><li><a href="index.html">Home</a></li><li><a href="shop.html">Shop</a></li><li><a href="shop.html#${SLUG[p.cat]}">${esc(p.cat)}</a></li><li aria-current="page">${esc(p.name)}</li></ol></nav>
    <div class="pd">
      <div class="pd-art" style="--tile:${p.tile}">${prodImg(p)}${p.badge?`<span class="badge${p.badge==='Low stock'?' low':''}">${p.badge}</span>`:''}</div>
      <div class="pd-info">
        <p class="pmeta">${esc(p.cat)} · ${stage}</p>
        <h1>${esc(p.name)}</h1>
        <div class="stars">${STAR}<b>${p.rating}</b> (${p.n} reviews)</div>
        <p class="pd-price" id="pdPrice" aria-live="polite"></p>
        <p class="pd-blurb">${esc(p.blurb)}</p>
        ${p.opts?`<fieldset class="pd-opts"><legend class="pmeta">${p.cat==='Travel'?'Size':'Option'}</legend><div class="opts">${p.opts.map((o,k)=>`<label class="opt"><input type="radio" name="opt" value="${k}" ${k===0?'checked':''}><span>${esc(o.l)} · ${money(o.p)}</span></label>`).join('')}</div></fieldset>`:''}
        ${p.sub?`<label class="subbox"><input type="checkbox" id="pdSub"><span><b>Subscribe and save 10%</b>Delivered every 4 weeks. Skip, pause or cancel at any time.</span></label>`:''}
        <div class="buyrow"><div class="qty"><button type="button" data-q="-1" aria-label="Fewer">−</button><output id="pdQty" aria-live="polite">1</output><button type="button" data-q="1" aria-label="More">+</button></div><button class="btn" id="pdAdd" type="button"></button></div>
        <ul class="perks">${PERKS.map(([d,t])=>`<li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>${t}</li>`).join('')}</ul>
        <button class="savebtn" type="button" data-heart="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="${wish.has(p.id)?'Remove from saved':'Save'} ${esc(p.name)}">${heartSVG}<span class="s-off">Save for later</span><span class="s-on">Saved</span></button>
      </div>
    </div>
    <div class="pd-more">
      <section aria-labelledby="pdAboutH"><h2 id="pdAboutH">About this product</h2><p>${esc(x.long||p.blurb)}</p><ul class="ticks">${p.details.map(d=>`<li>${esc(d)}</li>`).join('')}</ul></section>
      <section aria-labelledby="pdSpecH"><h2 id="pdSpecH">At a glance</h2><dl class="specs">${x.specs.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><p class="note">${esc(p.note)}</p></section>
    </div>
    ${x.tips.length||guide||svc?`<section class="pd-tips" aria-labelledby="pdTipsH"><div class="wrapin"><h2 id="pdTipsH">Getting the most from it</h2><ul class="ticks">${x.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div><div class="linkcards">${guide?`<a class="lcard" href="guide.html#${guide.id}"><span class="lc-k">Cat school</span><b>${esc(guide.title)}</b><span>${guide.mins} min read ${ARROW}</span></a>`:''}${svc?`<a class="lcard" href="services.html#${svc.id}"><span class="lc-k">Service</span><b>${esc(svc.name)}, from ${money(svc.price)}</b><span>Book a time ${ARROW}</span></a>`:''}</div></section>`:''}
    ${pairs.length?`<section class="pd-pairs" aria-labelledby="pdPairH"><h2 id="pdPairH">Goes well with</h2><div class="pgrid">${pairs.map(pcardHTML).join('')}</div></section>`:''}
    <nav class="pn" aria-label="More in ${esc(p.cat)}">${prev?`<a href="product.html#${prev.id}" rel="prev"><small>Previous in ${esc(p.cat)}</small><b>${esc(prev.name)}</b></a>`:'<span></span>'}<a class="pn-all" href="shop.html#${SLUG[p.cat]}">All ${esc(p.cat.toLowerCase())}</a>${next?`<a href="product.html#${next.id}" rel="next"><small>Next in ${esc(p.cat)}</small><b>${esc(next.name)}</b></a>`:'<span></span>'}</nav>
  </div>`;
  const upd=()=>{const base=p.opts?p.opts[opt].p:p.price,unit=sub?Math.round(base*90)/100:base;$('#pdQty').textContent=qty;$('#pdPrice').innerHTML=money(unit)+(sub?` <s>${money(base)}</s>`:'');$('#pdAdd').textContent='Add to basket · '+money(unit*qty)};
  upd();
  root.onchange=e=>{if(e.target.name==='opt'){opt=+e.target.value}else if(e.target.id==='pdSub'){sub=e.target.checked}upd()};
  root.onclick=e=>{
    const q=e.target.closest('[data-q]');
    if(q){qty=Math.max(1,Math.min(20,qty+ +q.dataset.q));upd()}
    if(e.target.id==='pdAdd'){addToCart(p.id,opt,sub,qty);toast('Added '+p.name)}
  };
}
addEventListener('hashchange',renderProduct);
renderProduct();
