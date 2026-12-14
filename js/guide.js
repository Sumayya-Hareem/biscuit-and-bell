/* ---------- guide page: guide.html#switch-food ---------- */
const root=$('#guidepage');
function renderGuide(){
  const id=location.hash.slice(1),i=GUIDES.findIndex(x=>x.id===id),g=GUIDES[i];
  window.scrollTo(0,0);
  if(!g){document.title='Guide not found · Biscuit & Bell';root.innerHTML=notFound('guide','school.html','See all the guides');return}
  document.title=g.title+' · Biscuit & Bell';
  const body=g.body.concat(GUIDE_MORE[g.id]||[]);
  const related=g.rel?PRODUCTS.filter(p=>g.rel.cat?p.cat===g.rel.cat:(p.stage===g.rel.stage||p.stage==='all')).sort((a,b)=>b.n-a.n).slice(0,3):[];
  const relHref=g.rel?(g.rel.cat?'shop.html#'+SLUG[g.rel.cat]:'shop.html#stage-'+g.rel.stage):'shop.html';
  const prev=GUIDES[(i+GUIDES.length-1)%GUIDES.length],next=GUIDES[(i+1)%GUIDES.length];
  const more=GUIDES.filter(x=>x!==g).slice(0,3);
  root.innerHTML=`<article class="gp">
    <header class="gp-head" style="--gbg:${g.bg}"><div class="wrap"><nav class="crumbs onlight" aria-label="Breadcrumb"><ol><li><a href="index.html">Home</a></li><li><a href="school.html">Cat school</a></li><li aria-current="page">${esc(g.title)}</li></ol></nav><div class="gp-ti"><span class="gi" style="--gbg:#fff">${ICONSVG(g.icon,28)}</span><div><h1>${esc(g.title)}</h1><p class="rt">${g.mins} min read · ${esc(g.tease)}</p></div></div></div></header>
    <div class="wrap gp-body"><div class="art-body">${blocksHTML(body)}</div>
      <aside class="gp-side"><h2>Related</h2>${g.rel?`<a class="lcard" href="${relHref}"><span class="lc-k">Shop</span><b>${esc(g.rel.label)}</b><span>Browse ${ARROW}</span></a>`:''}<a class="lcard" href="school.html"><span class="lc-k">Cat school</span><b>Is it safe for my cat?</b><span>Quick check ${ARROW}</span></a><a class="lcard" href="services.html#behave"><span class="lc-k">Service</span><b>Talk to us about your cat</b><span>Behavior chat ${ARROW}</span></a></aside></div>
    ${related.length?`<section class="wrap gp-rel" aria-labelledby="gpRelH"><h2 id="gpRelH">From the shop</h2><div class="pgrid">${related.map(pcardHTML).join('')}</div></section>`:''}
    <section class="wrap gp-more" aria-labelledby="gpMoreH"><h2 id="gpMoreH">More from cat school</h2><div class="gcards">${more.map(m=>`<a class="gcard" href="guide.html#${m.id}"><span class="gi" style="--gbg:${m.bg}">${ICONSVG(m.icon)}</span><h3>${esc(m.title)}</h3><p>${esc(m.tease)}</p><span class="rt">${m.mins} min read</span></a>`).join('')}</div>
    <nav class="pn" aria-label="Other guides"><a href="guide.html#${prev.id}" rel="prev"><small>Previous guide</small><b>${esc(prev.title)}</b></a><a class="pn-all" href="school.html">All guides</a><a href="guide.html#${next.id}" rel="next"><small>Next guide</small><b>${esc(next.title)}</b></a></nav></section>
  </article>`;
}
addEventListener('hashchange',renderGuide);
renderGuide();
