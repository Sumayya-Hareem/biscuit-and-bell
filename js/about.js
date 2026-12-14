/* ---------- about page ---------- */
$('#staff').innerHTML=STAFF.map(scardHTML).join('');
$('#nums').innerHTML=[[PRODUCTS.length,'products on the shelves'],[KATS.length,'cats waiting for homes'],[SVC.length,'services you can book'],[GUIDES.length,'guides in cat school']].map(([n,l])=>`<li><b>${n}</b><span>${l}</span></li>`).join('');
