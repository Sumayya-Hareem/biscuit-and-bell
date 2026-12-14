/* ---------- adopt page ---------- */
const A={age:'all',kids:false,dogs:false};
const AGE_LABEL={all:'All ages',kitten:'Kittens',adult:'Adults',senior:'Seniors'};
function renderAge(){
  $('#ageChips').innerHTML=['all','kitten','adult','senior'].map(k=>`<button class="chip" type="button" aria-pressed="${A.age===k}" data-age="${k}">${AGE_LABEL[k]}<small>${k==='all'?KATS.length:KATS.filter(x=>x.stage===k).length}</small></button>`).join('');
}
function renderCats(){
  const list=KATS.filter(k=>(A.age==='all'||k.stage===A.age)&&(!A.kids||k.kids)&&(!A.dogs||k.dogs));
  $('#adoptCount').textContent=`Showing ${list.length} of ${KATS.length} cats`;
  $('#agrid').innerHTML=list.length?list.map(acardHTML).join('')
  :`<div class="empty">${catSVG('grey',{label:'A grey cat looking puzzled'})}<p><b>No cats match those filters</b></p><p>Try removing one. New cats arrive most weeks.</p><button class="btn btn-sm btn-ink" type="button" id="adoptReset">Show all cats</button></div>`;
}
$('#ageChips').addEventListener('click',e=>{const b=e.target.closest('[data-age]');if(b){A.age=b.dataset.age;renderAge();renderCats()}});
$('#fKids').addEventListener('change',e=>{A.kids=e.target.checked;renderCats()});
$('#fDogs').addEventListener('change',e=>{A.dogs=e.target.checked;renderCats()});
$('#agrid').addEventListener('click',e=>{
  if(e.target.id==='adoptReset'){A.age='all';A.kids=false;A.dogs=false;$('#fKids').checked=false;$('#fDogs').checked=false;renderAge();renderCats()}
});
/* fees by life stage, taken from the cats themselves */
(function(){
  const rows=['kitten','adult','senior'].map(st=>{const f=[...new Set(KATS.filter(k=>k.stage===st).map(k=>k.fee))];return {st,fee:Math.min(...f),n:KATS.filter(k=>k.stage===st).length,age:{kitten:'Under 1 year',adult:'1 to 10 years',senior:'11 years and older'}[st]}});
  $('#feeRows').innerHTML=rows.map(r=>`<tr><th scope="row">${AGE_LABEL[r.st].slice(0,-1)}<small>${r.age}</small></th><td>${money(r.fee)}</td><td>${r.n} waiting</td></tr>`).join('');
})();
renderFaq($('#adoptFaq'),FAQ.adopt);
renderAge();renderCats();
