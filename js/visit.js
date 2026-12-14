/* ---------- visit page ---------- */
$('#map').innerHTML=`<svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="420" fill="#e9ede5"/>
<g fill="#f4f2eb"><rect x="14" y="120" width="128" height="86" rx="10"/><rect x="14" y="226" width="128" height="84" rx="10"/><rect x="158" y="120" width="134" height="86" rx="10"/><rect x="158" y="226" width="134" height="84" rx="10"/><rect x="308" y="120" width="104" height="86" rx="10"/><rect x="308" y="226" width="104" height="84" rx="10"/><rect x="430" y="120" width="82" height="86" rx="10"/><rect x="430" y="226" width="82" height="84" rx="10"/><rect x="528" y="120" width="66" height="86" rx="10"/><rect x="528" y="226" width="66" height="84" rx="10"/><rect x="14" y="14" width="128" height="86" rx="10"/><rect x="308" y="14" width="104" height="86" rx="10"/><rect x="430" y="14" width="164" height="86" rx="10"/></g>
<rect x="158" y="14" width="134" height="86" rx="14" fill="#cfe3cf"/><g fill="#a9cfa9"><circle cx="184" cy="42" r="11"/><circle cx="214" cy="70" r="13"/><circle cx="262" cy="40" r="12"/><circle cx="250" cy="76" r="9"/><circle cx="196" cy="84" r="7"/></g>
<path d="M-10 372C110 344 250 404 390 368S545 342 610 356" fill="none" stroke="#b7d5e8" stroke-width="40" stroke-linecap="round"/>
<g stroke="#fff" fill="none"><path d="M0 110H600M0 216H600M0 316H600" stroke-width="14"/><path d="M0 216H600" stroke-width="22"/><path d="M150 0V330M300 0V330M420 0V330M520 0V330" stroke-width="14"/></g>
<g font-family="Figtree,system-ui,sans-serif" font-weight="700" font-size="12"><text x="100" y="220" fill="#7b8296">Marmalade Lane</text><text x="225" y="62" fill="#4f8f69" text-anchor="middle" font-size="11">Little Harbor Park</text><text x="130" y="376" fill="#4678b0" transform="rotate(-5 130 376)">River Fenn</text></g>
<ellipse cx="300" cy="238" rx="15" ry="5" fill="#1a2140" opacity=".2"/><g transform="translate(300 214)"><path d="M0 24L-12 5H12z" fill="#1a2140"/><g transform="translate(-19 -34) scale(.95)"><path d="M7 17L8.5 3.500 18.500 11zM33 17L31.500 3.500 21.500 11z" fill="#f3b13c"/><circle cx="20" cy="23" r="13.500" fill="#f3b13c" stroke="#1a2140" stroke-width="2"/><path d="M7.500 24h25" stroke="#1a2140" stroke-width="2.600" stroke-linecap="round"/><circle cx="20" cy="27.500" r="2.700" fill="#1a2140"/></g></g>
<rect x="324" y="156" width="112" height="30" rx="15" fill="#1a2140"/><text x="380" y="176" text-anchor="middle" font-family="Figtree,system-ui,sans-serif" font-weight="800" font-size="13" fill="#fff">Biscuit &amp; Bell</text></svg>`;
$('#copyAddr').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText('14 Marmalade Lane, Little Harbor');toast('Address copied')}catch(e){toast('Copy is not available here. Select the address text instead.')}
});
$('#contactForm').addEventListener('submit',e=>{
  e.preventDefault();const n=$('#cname').value.trim(),d=$('#contactDone');
  d.textContent=`Thanks, ${n}. This is a sample site, so your message was not sent. A live version would email it to the shop.`;d.hidden=false;e.target.reset();
});
$('#nlForm').addEventListener('submit',e=>{
  e.preventDefault();const d=$('#nlDone');
  d.textContent='Thanks. This is a sample site, so nobody was signed up. A live version would add you to the mailing list.';d.hidden=false;e.target.reset();
});


renderFaq($('#visitFaq'),FAQ.visit);
