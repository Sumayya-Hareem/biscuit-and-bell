/* ---------- services and booking ---------- */
const ds=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const parseDs=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const niceDate=s=>parseDs(s).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function slotsFor(dateStr,svc){
  if(!dateStr)return {closed:'Pick a date to see times.'};
  const dt=parseDs(dateStr),day=dt.getDay(),hrs=HOURS[day];
  if(!hrs)return {closed:'We are closed on '+DAYN[day]+'s. Please pick another day.'};
  if(svc.days&&!svc.days.includes(day))return {closed:svc.name+' runs on '+svc.daysText.toLowerCase().replace(' only','')+'. Please pick one of those days.'};
  const now=new Date(),isToday=dateStr===ds(now),nowH=now.getHours()+now.getMinutes()/60,dur=svc.mins/60,out=[];
  for(let t=hrs[0];t+dur<=hrs[1]+1e-9;t+=.5){
    if(isToday&&t<=nowH+.5)continue;
    out.push({t,taken:hash(dateStr+svc.id+t)%4===0});
  }
  return out.length?{slots:out}:{closed:'No times left today. Try tomorrow.'};
}
function nextValidDate(svc){
  for(let i=0;i<=90;i++){const d=new Date();d.setDate(d.getDate()+i);const r=slotsFor(ds(d),svc);if(r.slots&&r.slots.some(s=>!s.taken))return ds(d)}
  return ds(new Date());
}
const B={svc:SVC[0],slot:null};
function renderSvcList(){
  $('#svcList').innerHTML=SVC.map(s=>`<button class="svc" type="button" data-svc="${s.id}" aria-pressed="${B.svc.id===s.id}"><span class="si"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s.icon}</svg></span><span><h3>${s.name}</h3><p>${s.desc}${s.daysText?' <b>'+s.daysText+'.</b>':''}</p></span><span class="sp">from ${money(s.price)}<small>${s.len}</small></span></button>`).join('');
}
function selectSvc(id,keepDate){
  B.svc=SVC.find(s=>s.id===id);B.slot=null;renderSvcList();
  const hotel=B.svc.id==='hotel';
  $('#bookTitle').textContent=hotel?'Book the cat hotel':'Book '+B.svc.name.toLowerCase();
  $('#bookSub').textContent=hotel?'Choose a drop-off time and how many nights.':`Takes about ${B.svc.len.replace('min','minutes')}. ${B.svc.daysText?B.svc.daysText+'.':'Open days only.'}`;
  $('#nightsWrap').hidden=!hotel;$('#slotLegend').textContent=hotel?'Drop-off time':'Time';
  const bd=$('#bdate'),today=new Date(),max=new Date();max.setDate(max.getDate()+90);bd.min=ds(today);bd.max=ds(max);
  if(!keepDate||!bd.value)bd.value=nextValidDate(B.svc);
  renderSlots();renderSum();
}
function renderSlots(){
  const r=slotsFor($('#bdate').value,B.svc),box=$('#slots'),msg=$('#slotMsg');
  if(!r.slots){box.innerHTML='';msg.textContent=r.closed;B.slot=null;return}
  if(B.slot!=null&&!r.slots.some(s=>s.t===B.slot&&!s.taken))B.slot=null;
  box.innerHTML=r.slots.map(s=>`<label class="slot"><input type="radio" name="slot" value="${s.t}" ${s.taken?'disabled':''} ${B.slot===s.t?'checked':''}><span>${fmtH(s.t)}</span></label>`).join('');
  msg.textContent=r.slots.every(s=>s.taken)?'Fully booked that day. Please try another date.':'Struck-through times are already taken.';
}
function renderSum(){
  const s=B.svc,hotel=s.id==='hotel',n=Math.max(1,Math.min(21,+$('#nights').value||1)),d=$('#bdate').value;
  const price=hotel?s.price*n:s.price;
  $('#bsum').innerHTML=`<div class="trow"><span>Service</span><b>${s.name}</b></div><div class="trow"><span>When</span><b>${d?niceDate(d):'Pick a date'}${B.slot!=null?' at '+fmtH(B.slot):''}</b></div>${hotel?`<div class="trow"><span>${n} ${n===1?'night':'nights'} at ${money(s.price)}</span><b>${money(price)}</b></div>`:`<div class="trow"><span>Price</span><b>from ${money(price)}</b></div>`}<p class="fine">You pay in store. Nothing is charged online.</p>`;
}
$('#svcList').addEventListener('click',e=>{
  const b=e.target.closest('[data-svc]');if(!b)return;selectSvc(b.dataset.svc,true);
  if(innerWidth<=960){$('#bookForm').style.scrollMarginTop='84px';$('#bookForm').scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'})}
});
$('#bdate').addEventListener('change',()=>{B.slot=null;renderSlots();renderSum()});
$('#nights').addEventListener('input',renderSum);
$('#slots').addEventListener('change',e=>{if(e.target.name==='slot'){B.slot=+e.target.value;renderSum()}});
$('#bookForm').addEventListener('submit',e=>{
  e.preventDefault();
  if(B.slot==null){$('#slotMsg').textContent='Choose a time to continue.';const f=$('#slots input:not(:disabled)');f&&f.focus();return}
  const s=B.svc,hotel=s.id==='hotel',n=Math.max(1,Math.min(21,+$('#nights').value||1));
  const rows=[['Service',s.name],['When',niceDate($('#bdate').value)+' at '+fmtH(B.slot)],...(hotel?[['Nights',String(n)]]:[]),['Cat',$('#bcat').value.trim()+($('#bage').value?', '+$('#bage').value+' years':'')],['Name',$('#bname').value.trim()],['Email',$('#bmail').value.trim()],['Price',hotel?money(s.price*n):'from '+money(s.price)]];
  $('#bookFields').hidden=true;
  const done=$('#bookDone');
  done.innerHTML=`<h4>Booking request ready</h4><dl>${rows.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl><p class="demo-note">This is a sample site, so the request was not sent to anyone. A live version would email this to the shop and send you a confirmation.</p><button class="btn btn-sm btn-ink" type="button" id="bookAgain">Book something else</button>`;
  done.hidden=false;done.scrollIntoView({block:'nearest'});
});
$('#bookDone').addEventListener('click',e=>{
  if(e.target.id==='bookAgain'){$('#bookDone').hidden=true;$('#bookFields').hidden=false;$('#bookForm').reset();B.slot=null;selectSvc(B.svc.id,false)}
});


/* price table, what to expect, FAQ */
const EXPECT={
  groom:[['Before','A light brush the day before helps, if your cat allows it.'],['During','Bath, gentle blow-dry, coat care and a nail trim. About 90 minutes.'],['After','You get a note about their coat, skin and nails, and a photo.']],
  hotel:[['Before','Bring the vaccination record, their usual food and a blanket from home.'],['During','A private suite with a window perch, a litter box and daily play.'],['After','You get a webcam link to check in, and collect any time in opening hours.']],
  vet:[['Before','Bring any vaccination records you have. Thursdays only.'],['During','A partner vet does a wellness check, and vaccines if they are due.'],['After','You leave with notes for your own records.']],
  chip:[['Before','Bring your cat in a carrier.'],['During','A quick, one-time chip. About 20 minutes with the paperwork.'],['After','We help you register it, so your details are on file.']],
  behave:[['Before','Tell us about the problem in the notes box: scratching, litter trouble or 3 am zoomies.'],['During','An hour of chat, with practical changes you can make at home.'],['After','You leave with a plan to try over the next few weeks.']]
};
$('#priceRows').innerHTML=SVC.map(s=>`<tr><th scope="row">${s.name}<small>${s.desc}</small></th><td>${s.len}</td><td>${s.daysText||'Open days'}</td><td class="pr">from ${money(s.price)}</td><td><button class="btn btn-sm btn-ink" type="button" data-book="${s.id}">Book</button></td></tr>`).join('');
$('#expect').innerHTML=SVC.map(s=>`<article class="xcard"><span class="si">${ICONSVG(s.icon,24)}</span><h3>${s.name}</h3><dl>${EXPECT[s.id].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></article>`).join('');
$('#priceRows').addEventListener('click',e=>{
  const b=e.target.closest('[data-book]');if(!b)return;
  selectSvc(b.dataset.book,true);
  const f=$('#bookForm');f.style.scrollMarginTop='84px';f.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});
});
renderFaq($('#svcFaq'),FAQ.services);

/* start, and links such as services.html#hotel */
const fromHash=()=>{const h=location.hash.slice(1);return SVC.some(s=>s.id===h)?h:'groom'};
selectSvc(fromHash(),false);
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(SVC.some(s=>s.id===h)){selectSvc(h,true);const f=$('#bookForm');f.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'})}});
