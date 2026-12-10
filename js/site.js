{
  const menu=[
    {t:'Cakes',d:'Sponge in buttercream, fondant or wafer paper, finished to your theme.',w:'Birthday cake',items:[
      ['Birthday cakes','','gold',"White buttercream birthday cake with gold butterflies"],
      ['Tiered and wedding','','chef','Five-tier white cake with a lit cotton-candy spiral'],
      ['Themed and custom','','class',"School-themed cake with pupils' names"],
      ['Wafer-paper cakes','','wafer',"Wafer-paper sheet cake with pink baby's breath"],
      ['Drip cakes','','drip','Two-tier drip cake with lilac piping'],
      ['Pearl and gold','','pearl','Tall white buttercream cake with gold spheres and pearls'],
      ['Loaf cakes','','loaves','Red velvet and marble loaf cakes in foil trays']]},
    {t:'Pastries',d:'Doughnuts, cupcakes, chin chin and buns, boxed or jarred for gifts and offices.',w:'Pastries',items:[
      ['Meat pies','','pies','Row of baked meat pies in a tray'],
      ['Milky doughnuts','','milky','Three milky doughnuts dusted in milk powder, in a white box'],
      ['Cupcakes','','cupcakes','Vanilla cupcakes, each sealed in a clear wrapper'],
      ['Chin chin','','chinchin','Three branded jars of chin chin stacked in a pyramid'],
      ['Buns','','buns','Golden baked buns in a tray']]},
    {t:'Small chops',d:'Puff-puff, samosa and spring rolls, packed in party trays.',w:'Small chops tray',items:[
      ['Mixed party tray','','chops','Tray of puff-puff, samosas and spring rolls'],
      ['Puff-puff','','puff','Golden puff-puff'],
      ['Samosa','','samosa','Fried samosas'],
      ['Spring rolls','','rolls','Fried spring rolls']]}
  ];
  if(document.getElementById('cards')){
  document.getElementById('cards').innerHTML=menu.map((m,ci)=>{
    const ph=m.items.filter(i=>i[2]);
    return `<article class="card"><div class="slides"><div class="track" id="tr${ci}">${ph.map(i=>`<figure><img src="img/${i[2]}.${i[4]||'jpg'}" alt="${i[3]}" loading="lazy"><figcaption>${i[0]}${i[4]?' · Illustration':''}</figcaption></figure>`).join('')}</div>${ph.length>1?`<button class="arw p" data-c="${ci}" data-d="-1" aria-label="Previous photo">&#8249;</button><button class="arw n" data-c="${ci}" data-d="1" aria-label="Next photo">&#8250;</button><span class="count" id="ct${ci}">1 / ${ph.length}</span>`:''}</div><div class="in"><h3>${m.t}</h3><p>${m.d}</p><ul>${m.items.map(i=>`<li>${i[2]?`<button data-c="${ci}" data-k="${ph.indexOf(i)}"><img src="img/${i[2]}.${i[4]||'jpg'}" alt="" loading="lazy"><span>${i[0]}</span></button>`:`<span>${i[0]}</span>`}${i[1]?`<i>${i[1]}</i>`:''}</li>`).join('')}</ul><a class="link" href="#order" data-w="${m.w}">Order ${m.t.toLowerCase()}</a></div></article>`;
  }).join('');
  const go=(ci,k)=>{const tr=document.getElementById('tr'+ci);const n=tr.children.length;k=(k+n)%n;tr.scrollTo({left:k*tr.clientWidth,behavior:'smooth'});};
  const cur=ci=>{const tr=document.getElementById('tr'+ci);return Math.round(tr.scrollLeft/Math.max(1,tr.clientWidth));};
  document.querySelectorAll('.arw').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.c,cur(+b.dataset.c)+(+b.dataset.d))));
  document.querySelectorAll('.card li button').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.c,+b.dataset.k)));
  menu.forEach((m,ci)=>{const tr=document.getElementById('tr'+ci),ct=document.getElementById('ct'+ci);if(!ct)return;tr.addEventListener('scroll',()=>{ct.textContent=`${cur(ci)+1} / ${tr.children.length}`;},{passive:true});
    tr.tabIndex=0;tr.setAttribute('aria-label',m.t+' photos');tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(ci,cur(ci)+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(ci,cur(ci)-1)}});});

  }
  const work=[
    ['chef','Five-tier white cake with a lit cotton-candy spiral','Five-tier spiral','Fondant tiers, pearl piping, warm-white lights.'],
    ['wafer','Wafer-paper sheet cake with pink flowers and gold candles','Wafer ruffle sheet',"Torn wafer paper, dried baby's breath, gold tapers."],
    ['gold','White buttercream cake with gold butterflies','Gold butterflies','Combed buttercream, piped ruffles, gold spheres.'],
    ['class','Round school cake with pencils, books and pupils\' names','Class celebration','Edible prints and a name for every pupil.'],
    ['drip','Two-tier lemon buttercream cake with chocolate drip','Two-tier drip','Chocolate drip with lilac rosette borders.'],
    ['wafer2','Small round wafer-paper cake with a gold topper','Petite wafer round','The same ruffle finish on a small single tier.'],
    ['pearl','Tall white cake with gold spheres and a gold butterfly','Pearl and gold','Combed buttercream, gold pearls, shell-piped base.'],
    ['loaves','Red velvet and marble loaf cakes in foil trays','Red velvet and marble','Loaf cakes swirled by hand, baked in foil trays.'],
    ['chinchin','Branded jars of chin chin','Chin chin jars','Crunchy chin chin, sealed in labelled BCS jars.']
  ];
  if(document.getElementById('grid'))document.getElementById('grid').innerHTML=work.map(w=>`<figure><div class="ph"><img src="img/${w[0]}.jpg" alt="${w[1]}" loading="lazy"></div><figcaption><b>${w[2]}</b><span>${w[3]}</span></figcaption></figure>`).join('');

  const $=id=>document.getElementById(id);
  if($('f')){
  const send=$('send');
  const build=()=>{
    const l=['Hello Beeroh Cakes & Surprise, I would like to place an order.'];
    if($('nm').value.trim())l.push('Name: '+$('nm').value.trim());
    l.push('Order: '+$('it').value);
    if($('dt').value){const [y,mo,da]=$('dt').value.split('-').map(Number);l.push('Date: '+new Date(y,mo-1,da).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long',year:'numeric'}));}
    if($('ppl').value.trim())l.push('Guests: '+$('ppl').value.trim());
    if($('msg').value.trim())l.push('Details: '+$('msg').value.trim());
    send.href='https://wa.me/2348119858053?text='+encodeURIComponent(l.join('\n'));
  };
  ['nm','dt','it','ppl','msg'].forEach(id=>$(id).addEventListener('input',build));
  $('f').addEventListener('submit',e=>e.preventDefault());
  const t=new Date();$('dt').min=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
  let pre=null;try{pre=new URLSearchParams(location.search).get('w')||sessionStorage.getItem('bcs-w');sessionStorage.removeItem('bcs-w');}catch(e){}
  if(pre&&[...$('it').options].some(o=>o.value===pre))$('it').value=pre;
  build();
  }
  document.querySelectorAll('[data-w]').forEach(a=>{a.href='order.html?w='+encodeURIComponent(a.dataset.w);a.addEventListener('click',()=>{try{sessionStorage.setItem('bcs-w',a.dataset.w)}catch(e){}});});
  const t2=new Date();$('yr').textContent=t2.getFullYear();
  {
    const lb=$('lb'),li=lb.querySelector('img'),lc=lb.querySelector('p');let set=[],k=0,back=null;
    const sel='.pair img,.track img,#grid img,.portrait img';
    const show=()=>{const im=set[k];li.src=im.src;li.alt=im.alt;lc.textContent=im.alt;lb.querySelector('.lp').hidden=lb.querySelector('.ln').hidden=set.length<2;};
    const open=im=>{const g=im.closest('.track,#grid,.pair')||im.parentNode;set=[...g.querySelectorAll('img')];k=set.indexOf(im);back=document.activeElement;show();lb.classList.add('on');document.body.style.overflow='hidden';lb.querySelector('.x').focus();};
    const close=()=>{lb.classList.remove('on');document.body.style.overflow='';li.removeAttribute('src');if(back)back.focus();};
    const step=d=>{k=(k+d+set.length)%set.length;show();};
    document.querySelectorAll(sel).forEach(im=>{im.classList.add('zoomable');im.tabIndex=0;im.setAttribute('role','button');im.addEventListener('click',()=>open(im));im.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(im);}});});
    lb.querySelector('.x').addEventListener('click',close);
    lb.querySelector('.lp').addEventListener('click',()=>step(-1));
    lb.querySelector('.ln').addEventListener('click',()=>step(1));
    lb.addEventListener('click',e=>{if(e.target===lb)close();});
    document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});
  }

  // Load the remaining background photos once the page has shown, and warm up other pages on hover or touch
  const later=()=>document.querySelectorAll('img[data-src]').forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src');});
  if(document.readyState==='complete')later();else addEventListener('load',later);
  const seen=new Set();
  const warm=e=>{const a=e.target.closest&&e.target.closest('a[href$=".html"]');if(!a||seen.has(a.href)||a.href===location.href.split(/[?#]/)[0])return;seen.add(a.href);const l=document.createElement('link');l.rel='prefetch';l.href=a.href;document.head.appendChild(l);};
  document.addEventListener('pointerover',warm,{passive:true});document.addEventListener('touchstart',warm,{passive:true});
}
