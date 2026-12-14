/* ---------- cat profile page: cat.html#mochi ---------- */
const root=$('#catpage');
const KIT={kitten:['kitten-dry','feather-wand','crinkle-tunnel'],adult:['salmon-dry','sisal-post','cloud-bed'],senior:['gentle-senior','cloud-bed','fountain']};
const TICK='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

function openAsk(k){
  const head=(t)=>`<div class="adlg-head" style="--bg:${k.bg}"><img class="adlg-ph" src="${k.photo}" alt="${esc(k.alt)}" width="150" height="150" style="object-position:${k.pos}"><div class="copy"><h3>${t}</h3>${t===esc(k.name)?`<p class="ameta" style="color:#3a4160">${k.age} · ${k.sex} · Fee ${money(k.fee)}</p>`:''}</div></div>`;
  $('#adlgBody').innerHTML=head(esc(k.name))+`<form class="adlg-form" id="adForm"><p>Tell us a little about your home and we will be in touch to arrange a visit with ${esc(k.name)}.</p>
  <div class="formgrid"><label class="field">Your name<input id="adName" required autocomplete="name"></label><label class="field">Email<input id="adMail" type="email" required autocomplete="email"></label>
  <label class="field">Home<select id="adHome"><option>House with a garden</option><option>House, no garden</option><option>Apartment</option><option>Something else</option></select></label>
  <label class="field">Other pets<select id="adPets"><option>None</option><option>Cats</option><option>Dogs</option><option>Cats and dogs</option><option>Something else</option></select></label>
  <label class="field full">Anything else?<textarea id="adMsg" rows="3" placeholder="Who lives with you, how long you are out each day, what you hope for"></textarea></label></div>
  <button class="btn btn-ink" type="submit">Send enquiry</button></form>`;
  $('#adForm').addEventListener('submit',e=>{
    e.preventDefault();
    const v={name:$('#adName').value.trim(),mail:$('#adMail').value.trim(),home:$('#adHome').value,pets:$('#adPets').value,msg:$('#adMsg').value.trim()};
    $('#adlgBody').innerHTML=head('Enquiry about '+esc(k.name))+`<div class="adlg-form done"><dl><dt>From</dt><dd>${esc(v.name)}</dd><dt>Email</dt><dd>${esc(v.mail)}</dd><dt>Home</dt><dd>${esc(v.home)}</dd><dt>Other pets</dt><dd>${esc(v.pets)}</dd>${v.msg?`<dt>Note</dt><dd>${esc(v.msg)}</dd>`:''}</dl><p class="demo-note">This is a sample site, so your enquiry was not sent. A live version would email it to the shop and we would call you to arrange a visit.</p><button class="btn btn-sm btn-ink" type="button" data-close>Close</button></div>`;
  },{once:true});
  openDlg($('#adlg'));
}

function renderCat(){
  const id=location.hash.slice(1),i=KATS.findIndex(x=>x.id===id),k=KATS[i];
  window.scrollTo(0,0);
  if(!k){document.title='Cat not found · Biscuit & Bell';root.innerHTML=notFound('cat','adopt.html','See all the cats');return}
  const x=KEXTRA[k.id],pron=k.sex==='Female'?{s:'she',o:'her',p:'her'}:{s:'he',o:'him',p:'his'};
  document.title='Meet '+k.name+' · Biscuit & Bell';
  const kit=KIT[k.stage].map(q=>PBY[q]),guide=GUIDES.find(g=>g.id===(k.stage==='kitten'?'kitten':k.stage==='senior'?'senior':'rescue-home'));
  const others=[1,2,3].map(n=>KATS[(i+n)%KATS.length]),prev=KATS[(i+KATS.length-1)%KATS.length],next=KATS[(i+1)%KATS.length];
  const fits=[['Children',k.kids],['Dogs',k.dogs]];
  root.innerHTML=`<div class="wrap">
    <nav class="crumbs onlight" aria-label="Breadcrumb"><ol><li><a href="index.html">Home</a></li><li><a href="adopt.html">Adopt</a></li><li aria-current="page">${esc(k.name)}</li></ol></nav>
    <div class="cp">
      <div class="cp-photo eared" style="--bg:${k.bg}"><img src="${k.photo}" alt="${esc(k.alt)}" width="800" height="800" style="object-position:${k.pos}"><span class="agetag">${esc(k.age)}</span></div>
      <div class="cp-info">
        <p class="pmeta">${esc(k.breed)} · ${k.sex} · ${esc(k.age)}</p>
        <h1>${esc(k.name)}</h1>
        <div class="tags">${[...k.tags,...(k.kids?['Good with children']:[]),...(k.dogs?['Good with dogs']:[])].map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
        <p class="cp-lead">${esc(k.bio)}</p>
        <div class="cp-fee"><span class="fee">Adoption fee<br><b>${money(k.fee)}</b></span><button class="btn btn-ink" type="button" id="askBtn">Ask about ${esc(k.name)}</button></div>
        <p class="fine"><span class="dot" data-sdot></span><span data-smain></span>. <span data-ssub></span>. You can meet ${esc(k.name)} without an appointment.</p>
      </div>
    </div>
    <div class="cp-grid">
      <section aria-labelledby="cpStoryH"><h2 id="cpStoryH">${esc(k.name)}'s story</h2><p>${esc(x.story)}</p>
        <h3>Likes</h3><ul class="ticks">${x.likes.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
        <h3>Needs</h3><ul class="ticks">${x.needs.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></section>
      <section aria-labelledby="cpTraitH"><h2 id="cpTraitH">Personality</h2>
        <dl class="traits">${Object.entries(x.traits).map(([n,v])=>`<div><dt>${n}</dt><dd>${ratingBar(v)}</dd></div>`).join('')}</dl>
        <h3>Gets along with</h3>
        <ul class="fits">${fits.map(([n,ok])=>`<li class="${ok?'yes':'no'}"><b>${n}</b>${ok?'Yes':'Better without'}</li>`).join('')}</ul>
        <h3>The ideal home</h3><p>${esc(x.ideal)}</p></section>
      <section aria-labelledby="cpHealthH"><h2 id="cpHealthH">Health and paperwork</h2>
        <ul class="checks">${['Neutered or spayed before going home','First vaccines given','Microchipped and registered to you','Checked over by our partner vet'].map(t=>`<li>${TICK}${t}</li>`).join('')}</ul>
        <p class="fine">The ${money(k.fee)} fee covers all of this. ${esc(k.name)} goes home with a starter kit: two weeks of the food ${pron.s} knows and a blanket that smells like the shop.</p></section>
    </div>
    <section class="cp-kit" aria-labelledby="cpKitH">
      <div class="sec-head"><h2 id="cpKitH">Ready for ${esc(k.name)}</h2><p>A few things that help a ${k.stage==='kitten'?'kitten':k.stage==='senior'?'senior cat':'cat'} settle in. ${guide?`<a class="linkbtn" href="guide.html#${guide.id}">${esc(guide.title)}</a>`:''}</p></div>
      <div class="pgrid">${kit.map(pcardHTML).join('')}</div>
    </section>
    <section class="cp-others" aria-labelledby="cpOthH">
      <h2 id="cpOthH">More cats to meet</h2>
      <div class="kmini">${others.map(o=>`<a class="km" href="cat.html#${o.id}" style="--bg:${o.bg}"><img src="${o.photo}" alt="${esc(o.alt)}" width="320" height="320" loading="lazy" style="object-position:${o.pos}"><span><b>${esc(o.name)}</b><small>${esc(o.age)} · ${esc(o.breed)}</small></span></a>`).join('')}</div>
    </section>
    <nav class="pn" aria-label="Other cats"><a href="cat.html#${prev.id}" rel="prev"><small>Previous cat</small><b>${esc(prev.name)}</b></a><a class="pn-all" href="adopt.html">All cats</a><a href="cat.html#${next.id}" rel="next"><small>Next cat</small><b>${esc(next.name)}</b></a></nav>
  </div>`;
  $('#askBtn').addEventListener('click',()=>openAsk(k));
  renderStatus();
}
addEventListener('hashchange',renderCat);
renderCat();
