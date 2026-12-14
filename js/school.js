/* ---------- cat school page ---------- */
$('#gcards').innerHTML=GUIDES.map(g=>`<a class="gcard" href="guide.html#${g.id}"><span class="gi" style="--gbg:${g.bg}">${ICONSVG(g.icon)}</span><h3>${esc(g.title)}</h3><p>${esc(g.tease)}</p><span class="rt">${g.mins} min read</span></a>`).join('');

function renderSafe(){
  const q=$('#sq').value.trim().toLowerCase();
  const list=SAFETY.filter(([n,v,t])=>!q||(n+' '+t).toLowerCase().includes(q));
  $('#slist').innerHTML=list.length?list.map(([n,v,t])=>`<li class="sitem"><b>${esc(n)}<span class="vd ${v}">${VD[v]}</span></b><p>${esc(t)}</p></li>`).join(''):`<li class="sitem"><p>That is not on our list. When in doubt, ask your vet before offering it.</p></li>`;
}
$('#sq').addEventListener('input',renderSafe);
renderSafe();

/* first-week checklist, remembered on this device */
const TODO=[
  ['A quiet room with a bed, litter box, food and water',null],
  ['A hiding place, such as a covered bed or a box',['Cloud Donut Bed','product.html#cloud-bed']],
  ['A scratching post beside where they sleep',['Sisal Scratching Post','product.html#sisal-post']],
  ['The same food they ate before, for the first few days',['Switching food guide','guide.html#switch-food']],
  ['A litter box in a quiet spot, plus one spare',['Litter guide','guide.html#litter']],
  ['A feather wand for short play sessions',['Feather Wand','product.html#feather-wand']],
  ['Cables tucked away and small objects put out of reach',null],
  ['A vet visit booked for the first couple of weeks',['Vet check-in','services.html#vet']]
];
let done=new Set(load('bb_check',[]));
function renderTodo(){
  $('#todo').innerHTML=TODO.map(([t,l],i)=>`<li><label class="chk"><input type="checkbox" data-i="${i}" ${done.has(i)?'checked':''}><span>${esc(t)}</span></label>${l?`<a class="linkbtn" href="${l[1]}">${esc(l[0])}</a>`:''}</li>`).join('');
  const n=TODO.filter((_,i)=>done.has(i)).length;
  $('#todoMeter').style.setProperty('--w',(n/TODO.length*100)+'%');
  $('#todoCount').textContent=n===TODO.length?'All ready. Enjoy the first purr.':`${n} of ${TODO.length} ready`;
}
$('#todo').addEventListener('change',e=>{const i=+e.target.dataset.i;if(e.target.checked)done.add(i);else done.delete(i);save('bb_check',[...done]);renderTodo()});
$('#todoReset').addEventListener('click',()=>{done=new Set();save('bb_check',[]);renderTodo()});
renderTodo();

/* body language decoder */
const SIGNS={
  Tail:[['Held high, tip curled','A friendly hello.'],['Low or tucked','Nervous or unwell. Give them space.'],['Puffed up like a bottle brush','Scared or startled.'],['Fast thrashing or sharp flicks','Irritated. Stop petting.'],['A slow sway while staring','Focused, often before a pounce.']],
  Ears:[['Forward and upright','Curious and relaxed.'],['Turned sideways, like airplane wings','Anxious or unsure.'],['Flat against the head','Frightened or ready to defend.'],['One ear swivelling','Listening to something you cannot hear.']],
  Eyes:[['Slow blink','Affection and trust. Blink slowly back.'],['Wide, dark pupils','Excited, playing, or scared. Check the rest of the body.'],['Hard stare','A challenge. Look away and give space.'],['Half-closed and soft','Content and sleepy.']],
  Whiskers:[['Relaxed, slightly sideways','Calm.'],['Pushed forward','Interested, or about to investigate.'],['Pulled back against the face','Uneasy or scared.']]
};
(function(){
  const tabs=Object.keys(SIGNS);let cur=tabs[0];
  function draw(){
    $('#signTabs').innerHTML=tabs.map(t=>`<button class="chip" type="button" role="tab" aria-selected="${t===cur}" aria-pressed="${t===cur}" data-t="${t}">${t}</button>`).join('');
    $('#signList').innerHTML=SIGNS[cur].map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('');
  }
  $('#signTabs').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){cur=b.dataset.t;draw()}});
  draw();
})();
