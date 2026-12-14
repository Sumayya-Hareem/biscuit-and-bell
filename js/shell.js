/* ---------- shared shell: cards, basket, navigation, status ---------- */
let wish=new Set(load('bb_wish',[]));
const heartSVG='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
const ARROW='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const ICONSVG=(p,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

/* a product card, used on Home, Shop, product pages and guide pages */
function pcardHTML(p){
  const stage=p.stage==='all'?'':' · '+STAGE_LABEL[p.stage],href='product.html#'+p.id,on=wish.has(p.id);
  return `<article class="pcard" style="--tile:${p.tile}"><a class="ptile" href="${href}" aria-label="${esc(p.name)}, see details">${prodImg(p)}${p.badge?`<span class="badge${p.badge==='Low stock'?' low':''}">${p.badge}</span>`:''}</a><button class="heart" type="button" data-heart="${p.id}" aria-pressed="${on}" aria-label="${on?'Remove from saved':'Save'} ${esc(p.name)}">${heartSVG}</button><div class="pbody"><p class="pmeta">${esc(p.cat)}${stage}</p><h3><a href="${href}">${esc(p.name)}</a></h3><div class="stars">${STAR}<b>${p.rating}</b> (${p.n})</div><div class="pfoot"><span class="price">${p.opts?'From ':''}${money(p.price)}</span>${p.opts?`<a class="btn btn-sm btn-ink" href="${href}">Options</a>`:`<button class="btn btn-sm" type="button" data-add="${p.id}">Add</button>`}</div></div></article>`;
}
/* an adoption card, used on Home, Adopt and cat pages */
function acardHTML(k){
  const tags=[...k.tags,...(k.kids?['Good with children']:[]),...(k.dogs?['Good with dogs']:[])],href='cat.html#'+k.id;
  return `<article class="acard eared" style="--bg:${k.bg}"><a class="apic photo" href="${href}" aria-label="Meet ${esc(k.name)}"><img src="${k.photo}" alt="${esc(k.alt)}" width="560" height="560" loading="lazy" decoding="async" style="object-position:${k.pos}"><span class="agetag">${esc(k.age)}</span></a><div class="abody"><h3><a href="${href}">${esc(k.name)}</a></h3><p class="ameta">${esc(k.breed)} · ${k.age} · ${k.sex}</p><div class="tags">${tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div><p class="abio">${esc(k.bio)}</p><div class="afoot"><span class="fee">Adoption fee<br><b>${money(k.fee)}</b></span><a class="btn btn-ink btn-sm" href="${href}">Meet ${esc(k.name)}</a></div></div></article>`;
}
/* article blocks: paragraph, heading, bullet list, numbered list, callout */
function blocksHTML(body){
  return body.map(([t,v])=>t==='p'?`<p>${esc(v)}</p>`:t==='h'?`<h4>${esc(v)}</h4>`:t==='ul'?`<ul>${v.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:t==='ol'?`<ol>${v.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:`<p class="callout">${esc(v)}</p>`).join('');
}
function rcardHTML(r){
  return `<article class="rcard eared"><div class="stars" role="img" aria-label="5 out of 5 stars">${STAR.repeat(5)}</div><blockquote>${esc(r.text)}</blockquote><div class="rwho"><div class="av" style="--bg:${r.bg}"><img src="${r.photo}" alt="${esc(r.alt)}" width="50" height="50" loading="lazy" decoding="async"></div><div><b>${esc(r.who)}</b><small>${esc(r.what)}</small></div></div></article>`;
}
function scardHTML(s){
  return `<article class="scard eared"><div class="apic photo" style="--bg:${s.bg}"><img src="${s.photo}" alt="${esc(s.alt)}" width="560" height="560" loading="lazy" decoding="async" style="object-position:50% 45%"></div><div class="sb"><h4>${esc(s.name)}</h4><small>${esc(s.role)}</small><p>${esc(s.text)}</p></div></article>`;
}
function renderFaq(el,list){if(el)el.innerHTML=list.map(([q,a])=>`<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
function notFound(what,href,label){return `<div class="wrap nf"><div class="empty">${catSVG('grey',{label:'A puzzled grey cat'})}<p><b>We could not find that ${what}</b></p><p>The link may be old, or the ${what} may have moved.</p><a class="btn btn-sm btn-ink" href="${href}">${label}</a></div></div>`}
function ratingBar(n){return `<span class="meter5" role="img" aria-label="${n} out of 5"><i style="--w:${n/5*100}%"></i></span>`}

/* saved items (hearts) work on every page */
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]');
  if(a){addToCart(a.dataset.add,0,false,1);toast('Added '+PBY[a.dataset.add].name);return}
  const h=e.target.closest('[data-heart]');
  if(h){
    const id=h.dataset.heart;wish.has(id)?wish.delete(id):wish.add(id);save('bb_wish',[...wish]);
    $$('[data-heart="'+id+'"]').forEach(b=>{const on=wish.has(id);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'Remove from saved ':'Save ')+PBY[id].name)});
    if(window.onWishChange)window.onWishChange();
  }
});

/* ---------- basket ---------- */
const cart={items:load('bb_cart',[]).filter(i=>PBY[i.id]),promo:load('bb_promo',''),ship:load('bb_ship','pickup')};
let promoMsg='';
const unitPrice=i=>{const p=PBY[i.id];const base=p.opts?(p.opts[i.opt]||p.opts[0]).p:p.price;return i.sub?Math.round(base*90)/100:base};
function persistCart(){save('bb_cart',cart.items);save('bb_promo',cart.promo);save('bb_ship',cart.ship)}
function totals(){
  const sub=cart.items.reduce((s,i)=>s+unitPrice(i)*i.q,0);
  const disc=cart.promo==='BISCUIT10'?sub*.1:0;
  const ship=cart.ship==='delivery'?(sub>=40?0:4.5):0;
  return {sub,disc,ship,total:sub-disc+ship,n:cart.items.reduce((s,i)=>s+i.q,0)};
}
function addToCart(id,opt,sub,qty){
  const k=id+'|'+opt+'|'+(sub?1:0);const ex=cart.items.find(i=>i.k===k);
  if(ex)ex.q=Math.min(20,ex.q+qty);else cart.items.push({k,id,opt,sub:!!sub,q:qty});
  persistCart();renderCart();
  const b=$('#cartBtn');b.animate&&!reduceMotion&&b.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:300});
}
function renderCart(){
  const t=totals();
  $('#cartCount').textContent=t.n;$('#cartCount').dataset.n=t.n;$('#cartBtn').setAttribute('aria-label',`Open basket, ${t.n} ${t.n===1?'item':'items'}`);
  if(!cart.items.length){
    $('#cartBody').innerHTML=`<div class="cart-empty">${catSVG('orange',{label:'A cat waiting beside an empty basket'})}<p><b>Your basket is empty</b></p><p>Biscuit is waiting for you to add something.</p><button class="btn btn-sm" type="button" data-shopnow>Browse the shop</button></div>`;
    $('#cartFoot').innerHTML='';return;
  }
  const left=Math.max(0,40-t.sub);
  $('#cartBody').innerHTML=`<div class="meter"><span>${left>0?`Add <b>${money(left)}</b> more for free delivery`:'<b>You have free delivery</b>'}</span><i><b style="width:${Math.min(100,t.sub/40*100)}%"></b></i></div>`+cart.items.map(i=>{
    const p=PBY[i.id];const lbl=[p.opts?p.opts[i.opt].l:'',i.sub?'Every 4 weeks, 10% off':''].filter(Boolean).join(' · ');
    return `<div class="line" style="--tile:${p.tile}"><div class="lart">${prodImg(p)}</div><div><h4>${esc(p.name)}</h4>${lbl?`<small>${esc(lbl)}</small>`:''}<div class="qty"><button type="button" data-ck="${i.k}" data-d="-1" aria-label="Fewer ${esc(p.name)}">−</button><output>${i.q}</output><button type="button" data-ck="${i.k}" data-d="1" aria-label="More ${esc(p.name)}">+</button></div></div><div class="lp">${money(unitPrice(i)*i.q)}<button class="rm" type="button" data-rm="${i.k}">Remove</button></div></div>`}).join('');
  $('#cartFoot').innerHTML=`<div class="shipopts" role="radiogroup" aria-label="How do you want it?"><label class="opt"><input type="radio" name="ship" value="pickup" ${cart.ship==='pickup'?'checked':''}><span>Pick up<small>Free, ready in 2 hours</small></span></label><label class="opt"><input type="radio" name="ship" value="delivery" ${cart.ship==='delivery'?'checked':''}><span>Delivery<small>${t.sub>=40?'Free':'$4.50, free over $40'}</small></span></label></div>`+
  `<div><div class="promo"><input id="promoIn" aria-label="Promo code" placeholder="Promo code" value="${esc(cart.promo)}" autocomplete="off"><button class="btn btn-sm btn-ink" type="button" id="promoBtn">Apply</button></div><p class="fine ${cart.promo?'ok':promoMsg?'bad':''}" id="promoNote">${cart.promo?'Code applied: 10% off':promoMsg||'Try BISCUIT10 for 10% off.'}</p></div>`+
  `<div class="trow"><span>Subtotal</span><span>${money(t.sub)}</span></div>${t.disc?`<div class="trow disc"><span>Promo BISCUIT10</span><span>−${money(t.disc)}</span></div>`:''}<div class="trow"><span>${cart.ship==='delivery'?'Delivery':'Pick up in store'}</span><span>${t.ship?money(t.ship):'Free'}</span></div><div class="trow big"><span>Total</span><span>${money(t.total)}</span></div><button class="btn" type="button" id="checkoutBtn">Check out</button><p class="fine">Sample shop: no payment is taken.</p>`;
}
$('#cartBody').addEventListener('click',e=>{
  const c=e.target.closest('[data-ck]'),r=e.target.closest('[data-rm]');
  if(c){const it=cart.items.find(i=>i.k===c.dataset.ck);if(it){it.q+= +c.dataset.d;if(it.q<1)cart.items=cart.items.filter(x=>x!==it);if(it.q>20)it.q=20;persistCart();renderCart()}}
  else if(r){cart.items=cart.items.filter(i=>i.k!==r.dataset.rm);persistCart();renderCart()}
  else if(e.target.closest('[data-shopnow]')){location.href='shop.html'}
});
$('#cartFoot').addEventListener('change',e=>{if(e.target.name==='ship'){cart.ship=e.target.value;persistCart();renderCart()}});
$('#cartFoot').addEventListener('click',e=>{
  if(e.target.id==='promoBtn'||e.target.closest('#promoBtn')){
    const v=$('#promoIn').value.trim().toUpperCase();
    if(v==='BISCUIT10'){cart.promo=v;promoMsg=''}else{cart.promo='';promoMsg=v?'That code is not valid.':'Enter a code first.'}
    persistCart();renderCart();
  }else if(e.target.id==='checkoutBtn'){closeDlg($('#cart'));openCheckout()}
});
$('#cartFoot').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='promoIn'){e.preventDefault();$('#promoBtn').click()}});
$('#cartBtn').addEventListener('click',()=>{renderCart();openDlg($('#cart'))});
{const fc=$('#footCart');if(fc)fc.addEventListener('click',()=>{renderCart();openDlg($('#cart'))})}

function openCheckout(){
  const t=totals(),del=cart.ship==='delivery';
  $('#codlgBody').innerHTML=`<h3>Check out</h3><p class="fine" style="margin:.4rem 0 1rem">Sample checkout. No payment is taken and nothing is sent.</p><form id="coForm" style="display:grid;gap:1rem"><div class="formgrid"><label class="field">Your name<input id="coName" required autocomplete="name"></label><label class="field">Email<input id="coMail" type="email" required autocomplete="email"></label>${del?`<label class="field full">Delivery address<input id="coAddr" required autocomplete="street-address"></label>`:`<label class="field full">Pick-up time<select id="coWhen"><option>Today, within 2 hours</option><option>Tomorrow morning</option><option>Tomorrow afternoon</option></select></label>`}</div><div class="sumbox">${cart.items.map(i=>`<div class="trow"><span>${i.q} × ${esc(PBY[i.id].name)}</span><span>${money(unitPrice(i)*i.q)}</span></div>`).join('')}${t.disc?`<div class="trow disc"><span>Promo BISCUIT10</span><span>−${money(t.disc)}</span></div>`:''}<div class="trow"><span>${del?'Delivery':'Pick up in store'}</span><span>${t.ship?money(t.ship):'Free'}</span></div><div class="trow big"><span>Total</span><span>${money(t.total)}</span></div></div><button class="btn" type="submit">Place sample order</button></form>`;
  openDlg($('#codlg'));
  $('#coForm').addEventListener('submit',e=>{
    e.preventDefault();
    const no='BB-'+String(Math.floor(1000+Math.random()*9000)),name=$('#coName').value.trim(),where=del?$('#coAddr').value.trim():$('#coWhen').value;
    const tt=totals();
    $('#codlgBody').innerHTML=`<div class="done"><h3>Order ${no} received</h3><dl><dt>For</dt><dd>${esc(name)}</dd><dt>${del?'Deliver to':'Pick up'}</dt><dd>${esc(where)}</dd><dt>Items</dt><dd>${tt.n}</dd><dt>Total</dt><dd>${money(tt.total)}</dd></dl><p class="demo-note">This is a sample shop. Nothing was charged, saved or emailed. A live version would connect this step to payments and order emails.</p><button class="btn btn-sm btn-ink" type="button" data-close>Close</button></div>`;
    cart.items=[];cart.promo='';persistCart();renderCart();
  });
}


/* ---------- navigation, status, dialogs ---------- */
const nav=$('#nav'),links=$('#links'),menuBtn=$('#menuBtn'),sentinel=$('[data-sentinel]');
function closeMenu(){links.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')}
menuBtn.addEventListener('click',()=>{const o=links.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(o))});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){closeMenu();menuBtn.focus()}});
let navTick=false;
function onScroll(){if(navTick)return;navTick=true;requestAnimationFrame(()=>{navTick=false;nav.classList.toggle('light',sentinel?sentinel.getBoundingClientRect().bottom<90:true)})}
addEventListener('scroll',onScroll,{passive:true});onScroll();
document.addEventListener('click',e=>{
  const s=e.target.closest('[data-skip]');
  if(s){e.preventDefault();const m=$('#main');if(m){m.focus({preventScroll:true});m.scrollIntoView({block:'start'})}return}
  const j=e.target.closest('[data-jump]');
  if(j){e.preventDefault();go(j.dataset.jump)}
});

function renderHours(){
  const today=new Date().getDay();
  $('#hours tbody').innerHTML=[1,2,3,4,5,6,0].map(d=>`<tr class="${d===today?'today':''}"><td>${DAYN[d]}${d===today?' (today)':''}</td><td>${HOURS[d]?fmtH(HOURS[d][0])+' to '+fmtH(HOURS[d][1]):'Closed'}</td></tr>`).join('');
}
function renderStatus(){
  const s=shopStatus();
  $$('[data-sdot]').forEach(d=>d.classList.toggle('open',s.open));
  $$('[data-smain]').forEach(d=>d.textContent=s.main);
  $$('[data-ssub]').forEach(d=>d.textContent=s.sub);
}
document.addEventListener('click',e=>{if(e.target.tagName==='DIALOG')closeDlg(e.target);const b=e.target.closest('[data-close]');if(b){const d=b.closest('dialog');if(d)closeDlg(d)}});

(function start(){
  const yr=$('#yr');if(yr)yr.textContent='© '+new Date().getFullYear()+' Biscuit & Bell (sample)';
  $$('[data-catcount]').forEach(n=>n.textContent=KATS.length);
  $$('[data-pcat]').forEach(el=>{el.innerHTML=catSVG(el.dataset.pcat,{label:'',collar:el.dataset.collar||''})});
  renderCart();renderStatus();if($('#hours'))renderHours();setInterval(renderStatus,30000);
})();
