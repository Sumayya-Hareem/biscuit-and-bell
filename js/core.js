'use strict';
/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+(Math.round(n*100)/100).toFixed(2);
/* Small per-viewer store. localStorage first; window.name as a fallback so the basket still survives moving between pages when storage is blocked. */
const MEM=(()=>{let o={};try{const n=window.name;if(n&&n.charAt(0)==='{'){const j=JSON.parse(n);if(j&&j.bbv)o=j}}catch(e){}return o})();
const load=(k,d)=>{try{const v=localStorage.getItem(k);if(v!==null&&v!=='')return JSON.parse(v)}catch(e){}return (k in MEM)?MEM[k]:d};
const save=(k,v)=>{MEM[k]=v;MEM.bbv=1;try{window.name=JSON.stringify(MEM)}catch(e){}try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const STAR='<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.2 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="#f3b13c" stroke="#b9831a" stroke-width="1.2" stroke-linejoin="round"/></svg>';
function openDlg(d){if(d.open)return;try{d.showModal()}catch(e){d.setAttribute('open','')}}
function closeDlg(d){try{d.close()}catch(e){d.removeAttribute('open')}}
let toastTimer;
function toast(msg){const t=$('#toast');t.textContent=msg;try{t.showPopover&&t.showPopover()}catch(e){}t.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.classList.remove('on');try{t.hidePopover&&t.hidePopover()}catch(e){}},2600)}
function go(id){const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'})}

/* ---------- illustrated cats ---------- */
const HEAD='M100 54C128 54 152 70 154 98C156 126 132 148 100 148C68 148 44 126 46 98C48 70 72 54 100 54Z';
const EAR_L='M48 84C44 64 44 44 46 30C46 26 50 26 53 28C66 36 80 46 90 56Z';
const EAR_R='M152 84C156 64 156 44 154 30C154 26 150 26 147 28C134 36 120 46 110 56Z';
const EARIN_L='M54 76C52 62 52 50 53 40C61 46 69 52 77 58C69 62 60 68 54 76Z';
const EARIN_R='M146 76C148 62 148 50 147 40C139 46 131 52 123 58C131 62 140 68 146 76Z';
const BODY='M50 142C38 162 34 184 38 206L162 206C166 184 162 162 150 142C132 152 68 152 50 142Z';
const EYE_L='M62 98Q76 84 90 98Q76 112 62 98Z', EYE_R='M110 98Q124 84 138 98Q124 112 110 98Z';
const COAT={
  orange:{base:'#e8873a',dark:'#b9591b',muzzle:'#f7d9b8',eye:'#8fc24f',ear:'#f2a9b8',nose:'#e88aa1',pat:'tabby'},
  grey:{base:'#8f98aa',dark:'#5e6879',muzzle:'#d8dce4',eye:'#e0a82a',ear:'#f0a7b6',nose:'#e88aa1',pat:'tabby'},
  black:{base:'#262936',dark:'#12141d',muzzle:'#3b3f50',eye:'#f0b52a',ear:'#8c5b6e',nose:'#c9788f',pat:'solid'},
  tuxedo:{base:'#22253a',dark:'#12141d',muzzle:'#ffffff',eye:'#a3d15a',ear:'#f0a7b6',nose:'#e88aa1',pat:'tuxedo'},
  calico:{base:'#fbf7f0',dark:'#2b2e3b',o:'#e2893b',muzzle:'#ffffff',eye:'#d0aa3a',ear:'#f2a9b8',nose:'#e88aa1',pat:'calico'},
  points:{base:'#f0e4cf',dark:'#6a4a3c',muzzle:'#f8efe0',eye:'#5aa9e6',ear:'#c98a8a',nose:'#b86f7c',pat:'points'},
  smoke:{base:'#7e8695',dark:'#596271',muzzle:'#a6adba',eye:'#e8a92a',ear:'#e49aac',nose:'#d9869b',pat:'solid'},
  cap:{base:'#f4f2ee',dark:'#9aa1ad',muzzle:'#ffffff',eye:'#7fb8d8',ear:'#f2a9b8',nose:'#e88aa1',pat:'cap'}
};
function coatLayers(c,id){
  const d=c.dark;let defs='',body='',head='';
  if(c.pat==='tabby'){
    head=`<g stroke="${d}" stroke-width="4.5" stroke-linecap="round" fill="none" opacity=".85"><path d="M100 58V76"/><path d="M87 60Q89 70 92 77"/><path d="M113 60Q111 70 108 77"/><path d="M47 98Q56 98 62 101"/><path d="M48 111Q56 110 62 112"/><path d="M153 98Q144 98 138 101"/><path d="M152 111Q144 110 138 112"/></g>`;
    body=`<ellipse cx="100" cy="184" rx="22" ry="28" fill="${c.muzzle}" opacity=".85"/><g stroke="${d}" stroke-width="5" stroke-linecap="round" fill="none" opacity=".85"><path d="M42 164Q57 166 66 179"/><path d="M40 182Q55 182 62 194"/><path d="M158 164Q143 166 134 179"/><path d="M160 182Q145 182 138 194"/></g>`;
  }else if(c.pat==='tuxedo'){
    head=`<path d="M100 84Q97 104 86 120L114 120Q103 104 100 84Z" fill="#fff"/>`;
    body=`<ellipse cx="100" cy="186" rx="26" ry="32" fill="#fff"/>`;
  }else if(c.pat==='calico'){
    head=`<ellipse cx="62" cy="62" rx="34" ry="44" fill="${c.o}"/><ellipse cx="142" cy="64" rx="30" ry="40" fill="${d}"/><circle cx="106" cy="62" r="7" fill="${c.o}"/>`;
    body=`<circle cx="58" cy="172" r="30" fill="${c.o}"/><circle cx="150" cy="182" r="26" fill="${d}"/>`;
  }else if(c.pat==='points'){
    defs=`<radialGradient id="${id}g" cx="100" cy="116" r="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${d}" stop-opacity=".9"/><stop offset=".6" stop-color="${d}" stop-opacity=".45"/><stop offset="1" stop-color="${d}" stop-opacity="0"/></radialGradient>`;
    head=`<circle cx="100" cy="116" r="42" fill="url(#${id}g)"/><path d="${EAR_L}" fill="${d}" opacity=".85"/><path d="${EAR_R}" fill="${d}" opacity=".85"/>`;
    body=`<ellipse cx="100" cy="198" rx="42" ry="22" fill="${d}" opacity=".3"/>`;
  }else if(c.pat==='cap'){
    head=`<path d="M30 20H170V86C150 78 128 76 100 76C72 76 50 78 30 86Z" fill="${d}"/>`;
    body=`<circle cx="60" cy="178" r="30" fill="${d}"/>`;
  }
  return {defs,body,head};
}
let uid=0;
function catSVG(k,o={}){
  const c=COAT[k]||COAT.orange,id='c'+(++uid),L=coatLayers(c,id);
  const mouth=k==='black'?'#a79bb8':'#4a4260';
  const collar=o.collar?`<path d="M58 146Q100 166 142 146L140 156Q100 176 60 156Z" fill="${o.collar}"/><circle cx="100" cy="169" r="7" fill="#f3b13c" stroke="#b9831a" stroke-width="1.5"/><path d="M95 169h10" stroke="#b9831a" stroke-width="1.6" stroke-linecap="round"/>`:'';
  const eye=(cl,cx,hx)=>`<g class="eye"><g clip-path="url(#${id}${cl})"><rect x="${cx-16}" y="82" width="32" height="32" fill="${c.eye}"/><ellipse cx="${cx}" cy="98" rx="3.6" ry="10.5" fill="#151726"/></g><circle cx="${hx}" cy="93.5" r="2.4" fill="#fff"/></g>`;
  return `<svg class="cat" viewBox="0 0 200 200" role="img" aria-label="${esc(o.label||'Illustrated cat')}"><defs><clipPath id="${id}b"><path d="${BODY}"/></clipPath><clipPath id="${id}h"><path d="${HEAD}"/><path d="${EAR_L}"/><path d="${EAR_R}"/></clipPath><clipPath id="${id}l"><path d="${EYE_L}"/></clipPath><clipPath id="${id}r"><path d="${EYE_R}"/></clipPath>${L.defs}</defs>`+
  `<g clip-path="url(#${id}b)"><rect width="200" height="210" fill="${c.base}"/>${L.body}<ellipse cx="100" cy="151" rx="46" ry="11" fill="#000" opacity=".17"/></g>${collar}`+
  `<g clip-path="url(#${id}h)"><rect width="200" height="160" fill="${c.base}"/>${L.head}</g>`+
  `<path d="${EARIN_L}" fill="${c.ear}" opacity=".9"/><path d="${EARIN_R}" fill="${c.ear}" opacity=".9"/>`+
  `<ellipse cx="89" cy="126" rx="15" ry="11" fill="${c.muzzle}"/><ellipse cx="111" cy="126" rx="15" ry="11" fill="${c.muzzle}"/><circle cx="64" cy="117" r="7" fill="#e88aa1" opacity=".22"/><circle cx="136" cy="117" r="7" fill="#e88aa1" opacity=".22"/>`+
  eye('l',76,80)+eye('r',124,128)+
  `<path d="M61 99Q76 83 91 99M109 99Q124 83 139 99" fill="none" stroke="#151726" stroke-width="2.6" stroke-linecap="round"/>`+
  `<path d="M94 111Q100 108.500 106 111Q103.500 118.500 100 120Q96.500 118.500 94 111Z" fill="${c.nose}"/>`+
  `<path d="M100 120V125M100 125Q95 131 88.500 127.500M100 125Q105 131 111.500 127.500" fill="none" stroke="${mouth}" stroke-width="1.8" stroke-linecap="round"/>`+
  `<path d="M62 120L24 112M62 126L22 128M64 132L30 144M138 120L176 112M138 126L178 128M136 132L170 144" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.6" stroke-linecap="round"/></svg>`;
}

/* ---------- product illustrations ---------- */
const ICON={
  fish:'<path d="M-15 0Q-2 -11 12 0Q-2 11 -15 0ZM11 0L23 -9V9Z"/>',
  paw:'<ellipse cx="0" cy="5" rx="9" ry="7.5"/><circle cx="-10" cy="-5" r="3.6"/><circle cx="-3.600" cy="-11" r="3.6"/><circle cx="3.600" cy="-11" r="3.6"/><circle cx="10" cy="-5" r="3.6"/>',
  heart:'<path d="M0 12C-16 2 -14 -10 -6 -11 -2 -11 0 -8 0 -8 0 -8 2 -11 6 -11 14 -10 16 2 0 12Z"/>',
  chick:'<ellipse cx="4" cy="-3" rx="12" ry="8.500" transform="rotate(-40 4 -3)"/><path d="M-7 8L-14 15" stroke-width="5" stroke-linecap="round"/><circle cx="-16" cy="16" r="3"/>',
  pellet:'<circle cx="-7" cy="3" r="5.500"/><circle cx="7" cy="3" r="5.500"/><circle cx="0" cy="-7" r="5.500"/>'
};
const rope=(x,y0,n,w)=>Array.from({length:n},(_,i)=>`<path d="M${x} ${y0+i*6}h${w}" stroke="#b4925c" stroke-width="1.6"/>`).join('');
const can=(x,y,a,ic)=>`<g transform="translate(${x} ${y})"><path d="M0 14v58a30 10 0 0 0 60 0V14z" fill="#d9dde6"/><rect y="26" width="60" height="36" fill="${a}"/><ellipse cx="30" cy="14" rx="30" ry="10" fill="#eef0f5"/><ellipse cx="30" cy="14" rx="22" ry="6.500" fill="#c9cedb"/><g transform="translate(30 46) scale(.7)" fill="#fff" stroke="#fff">${ICON[ic]}</g></g>`;
const mouse=(x,y,r,col)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-30 6Q-52 4 -54 -10" fill="none" stroke="#6b7088" stroke-width="2.400" stroke-linecap="round"/><ellipse rx="30" ry="19" fill="${col}"/><circle cx="14" cy="-14" r="9" fill="${col}"/><circle cx="14" cy="-14" r="5" fill="#f2a9b8"/><circle cx="22" cy="-3" r="2.400" fill="#1a2140"/><circle cx="31" cy="3" r="2.600" fill="#e88aa1"/></g>`;
const ART={
  bag:(c,a,ic,o)=>`<path d="M72 36h96l7 112q-55 10-110 0z" fill="${c}"/><path d="M72 36h96l1 11H71z" fill="${a}"/><rect x="87" y="62" width="66" height="62" rx="13" fill="#fff"/><g transform="translate(120 86)" fill="${a}" stroke="${a}">${ICON[ic]}</g><rect x="99" y="108" width="42" height="5" rx="2.500" fill="${a}" opacity=".35"/><rect x="106" y="116" width="28" height="4" rx="2" fill="${a}" opacity=".22"/>${o?'<g fill="#efe3c6" stroke="#cdbb93" stroke-width="1"><ellipse cx="190" cy="148" rx="7" ry="4.500"/><ellipse cx="204" cy="151" rx="6" ry="4"/><ellipse cx="180" cy="155" rx="6" ry="4"/><ellipse cx="197" cy="158" rx="7" ry="4.500"/></g>':''}`,
  can:(c,a,ic)=>can(46,40,c,ic)+can(134,40,c,ic)+can(90,58,a,ic),
  box:(c,a)=>`<path d="M52 142V92Q52 40 120 40T188 92V142Q188 150 180 150H60Q52 150 52 142Z" fill="${c}"/><rect x="52" y="128" width="136" height="12" fill="${a}"/><rect x="104" y="32" width="32" height="10" rx="5" fill="${a}"/><path d="M90 150V108Q90 86 120 86T150 108V150Z" fill="#20253f"/><ellipse cx="111" cy="120" rx="3.500" ry="5" fill="#f3b13c"/><ellipse cx="129" cy="120" rx="3.500" ry="5" fill="#f3b13c"/>`,
  wand:(c,a)=>`<path d="M58 146L158 46" stroke="#a4783f" stroke-width="7" stroke-linecap="round"/><path d="M58 146L84 120" stroke="${a}" stroke-width="12" stroke-linecap="round"/><path d="M158 46Q198 54 190 100" fill="none" stroke="#6b7088" stroke-width="2"/><g transform="translate(190 100)"><path d="M0 0Q-12 18 -4 34Q8 20 0 0Z" fill="${a}"/><path d="M0 0Q8 18 22 24Q14 8 0 0Z" fill="#f3b13c"/><path d="M0 0Q-18 8 -28 22Q-8 22 0 0Z" fill="${c}"/></g>`,
  mice:()=>mouse(92,66,-8,'#9aa1b3')+mouse(152,98,8,'#e9a6b8')+mouse(98,128,-4,'#8fc7c2'),
  tunnel:(c,a)=>`<path d="M62 56H178a24 44 0 0 1 0 88H62z" fill="${c}"/>${[92,114,136,158].map(x=>`<path d="M${x} 58Q${x+8} 100 ${x} 142" fill="none" stroke="#000" opacity=".13" stroke-width="3"/>`).join('')}<ellipse cx="62" cy="100" rx="24" ry="44" fill="${a}"/><ellipse cx="62" cy="100" rx="17" ry="35" fill="#171b33"/><ellipse cx="56" cy="97" rx="3" ry="4.500" fill="#f3b13c"/><ellipse cx="69" cy="97" rx="3" ry="4.500" fill="#f3b13c"/>`,
  post:(c,a)=>`<rect x="66" y="136" width="108" height="14" rx="5" fill="${a}"/><rect x="108" y="40" width="24" height="98" fill="#d9bd8c"/>${rope(108,46,16,24)}<rect x="80" y="30" width="80" height="12" rx="6" fill="${a}"/><path d="M160 36Q178 40 178 72" stroke="#6b7088" fill="none" stroke-width="1.800"/><circle cx="178" cy="78" r="7" fill="${c}"/>`,
  tree:(c,a)=>`<rect x="50" y="146" width="140" height="12" rx="5" fill="${a}"/><rect x="108" y="34" width="22" height="114" fill="#d9bd8c"/>${rope(108,40,18,22)}<rect x="76" y="24" width="86" height="12" rx="6" fill="${a}"/><rect x="30" y="72" width="80" height="11" rx="5.500" fill="${a}"/><rect x="124" y="94" width="62" height="52" rx="9" fill="${c}"/><circle cx="155" cy="124" r="14" fill="#262b4a"/><rect x="118" y="86" width="74" height="9" rx="4.500" fill="${a}"/><path d="M40 83Q40 108 60 112" fill="none" stroke="#6b7088" stroke-width="1.800"/><circle cx="62" cy="116" r="6" fill="${c}"/>`,
  bed:(c,a)=>`<ellipse cx="120" cy="118" rx="88" ry="38" fill="${a}"/><ellipse cx="120" cy="110" rx="88" ry="38" fill="${c}"/><ellipse cx="120" cy="108" rx="54" ry="21" fill="${a}" opacity=".5"/><g transform="translate(120 100)"><ellipse rx="34" ry="14" fill="#e8873a"/><circle cx="-22" cy="-4" r="12" fill="#e8873a"/><path d="M-31 -11l-2 -10 9 6zM-15 -13l3 -10 7 8z" fill="#e8873a"/><path d="M-28 -3q4 3 8 0" stroke="#1a2140" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M32 4Q50 0 42 -11" fill="none" stroke="#e8873a" stroke-width="7" stroke-linecap="round"/></g>`,
  perch:(c,a)=>`<rect x="40" y="18" width="160" height="104" rx="6" fill="#cfe3f3"/><path d="M120 18V122M40 70H200" stroke="#fff" stroke-width="6"/><circle cx="52" cy="112" r="5" fill="#9aa4b8"/><circle cx="188" cy="112" r="5" fill="#9aa4b8"/><path d="M48 112Q120 172 192 112V124Q120 184 48 124Z" fill="${a}"/><path d="M52 112Q120 160 188 112Q120 134 52 112Z" fill="${c}"/>`,
  fountain:(c,a)=>`<path d="M48 104Q48 152 120 152T192 104Z" fill="${c}"/><ellipse cx="120" cy="104" rx="72" ry="17" fill="${a}"/><ellipse cx="120" cy="105" rx="60" ry="12" fill="#a9d3ea"/><path d="M104 104Q104 72 120 68Q136 72 136 104Z" fill="${c}"/><ellipse cx="120" cy="68" rx="16" ry="6" fill="#eef0f5"/><path d="M107 64Q120 24 133 64" fill="none" stroke="#a9d3ea" stroke-width="3.500" stroke-linecap="round"/><path d="M114 62Q120 40 126 62" fill="none" stroke="#d3ebf7" stroke-width="2.500" stroke-linecap="round"/>`,
  bowl:(c,a)=>`<path d="M52 100Q52 150 120 150T188 100Z" fill="${c}"/><ellipse cx="120" cy="100" rx="68" ry="18" fill="${a}"/><ellipse cx="120" cy="102" rx="56" ry="12" fill="${c}"/><g fill="${a}"><ellipse cx="96" cy="100" rx="10" ry="4"/><ellipse cx="144" cy="100" rx="10" ry="4"/><ellipse cx="120" cy="106" rx="12" ry="4"/></g><g fill="#8a5a3a"><circle cx="82" cy="104" r="3.500"/><circle cx="110" cy="98" r="3.500"/><circle cx="132" cy="97" r="3.500"/><circle cx="158" cy="105" r="3.500"/><circle cx="104" cy="110" r="3.500"/><circle cx="140" cy="110" r="3.500"/></g>`,
  brush:(c,a)=>`<g transform="rotate(-24 120 90)"><rect x="84" y="26" width="72" height="52" rx="12" fill="${c}"/>${[0,1,2].map(j=>[0,1,2,3,4,5].map(i=>`<circle cx="${95+i*10.200}" cy="${40+j*14}" r="2.300" fill="#1a2140"/>`).join('')).join('')}<path d="M104 76H136V138Q136 152 120 152T104 138Z" fill="${a}"/></g>`,
  carrier:(c,a)=>`<path d="M92 68Q92 30 120 30T148 68" fill="none" stroke="${a}" stroke-width="9" stroke-linecap="round"/><rect x="46" y="66" width="148" height="80" rx="16" fill="${c}"/><rect x="46" y="66" width="148" height="18" rx="9" fill="${a}"/><rect x="68" y="92" width="104" height="40" rx="10" fill="#262b4a"/><ellipse cx="108" cy="110" rx="4" ry="6" fill="#f3b13c"/><ellipse cx="132" cy="110" rx="4" ry="6" fill="#f3b13c"/>${[80,92,104,116,128,140,152,162].map(x=>`<path d="M${x} 93V131" stroke="#e9ecf7" stroke-width="2.200"/>`).join('')}`,
  harness:(c,a)=>`<ellipse cx="112" cy="62" rx="24" ry="19" fill="none" stroke="${c}" stroke-width="10"/><ellipse cx="112" cy="116" rx="36" ry="28" fill="none" stroke="${c}" stroke-width="10"/><path d="M112 80V90" stroke="${c}" stroke-width="10"/><rect x="144" y="108" width="12" height="16" rx="3" fill="#f3b13c"/><circle cx="112" cy="40" r="6.500" fill="none" stroke="#f3b13c" stroke-width="3.500"/><path d="M118 38Q198 20 196 118" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round"/><circle cx="196" cy="126" r="8" fill="none" stroke="${a}" stroke-width="4.500"/>`
};
function prodSVG(p){return `<svg viewBox="0 0 240 180" role="img" aria-label="${esc(p.name)}"><ellipse cx="120" cy="156" rx="78" ry="8" fill="#1a2140" opacity=".12"/>${ART[p.art](p.c,p.a,p.icon,p.pellets)}</svg>`}

const PALT={'salmon-dry':'A calico cat eating dry kibble','kitten-dry':'Kittens sharing a terracotta bowl of food','gentle-senior':'A tabby cat with green eyes crouched beside kibble','chicken-pate':'A white and tabby cat licking its lips over its meal','tofu-litter':'A ginger and white cat stepping out of a litter box','hood-box':'A cat sitting in a hooded self-cleaning litter box','feather-wand':'A tabby cat batting at a feather toy','catnip-mice':'An orange kitten lying beside a toy mouse','crinkle-tunnel':'A tabby cat peering out of a play tunnel','sisal-post':'A grey cat lounging beside a sisal scratching post','cat-tree':'A black and white cat on a multi-level cat tree','cloud-bed':'A silver tabby curled up in a round bed','window-perch':'Two cats resting on a window perch','fountain':'A black cat watching fresh running water','slow-bowl':'A grey cat eating from a green bowl','deshed-brush':'A person brushing a fluffy cat with a red brush','carrier':'A ginger cat looking out of a green bubble backpack carrier','harness':'A man holding a kitten wearing a pink harness and lead'};
function prodImg(p){return `<img class="pimg" src="img/prod-${p.id}.jpg" alt="${esc(PALT[p.id]||p.name)}" width="640" height="480" loading="lazy" decoding="async">`}
