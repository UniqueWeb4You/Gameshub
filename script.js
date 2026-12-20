'use strict';
document.documentElement.classList.add('js');

const catalog = {
  Konsolen: [
    {id:'ps2',brand:'SONY',title:'PlayStation 2',copy:'PS2 Fat & Slim · der meistverkaufte Klassiker',symbol:'△',price:75,range:'55–95 €',games:[
      ['Grand Theft Auto: San Andreas','Hit · Open World','12–18 €',15],
      ['Gran Turismo 4','Hit · Rennspiel','8–15 €',12],
      ['God of War II','Hit · Action','12–22 €',17],
      ['Shadow of the Colossus','Sammlerfavorit','25–40 €',32],
      ['Silent Hill 2','Selten · Horror','70–130 €',100,'RARITÄT'],
      ['Rule of Rose','Sehr selten · Horror','450–800 €',600,'RARITÄT'],
      ['Kuon','Sehr selten · Horror','250–450 €',350,'RARITÄT'],
      ['Haunting Ground','Selten · Survival Horror','180–320 €',250,'RARITÄT']
    ]},
    {id:'ps1',brand:'SONY',title:'PlayStation 1',copy:'PS1 · Original, Slim & Klassiker',symbol:'△',price:55,range:'40–75 €',games:[
      ['Final Fantasy VII','RPG-Klassiker','20–40 €',30],['Crash Bandicoot','Hit · Jump ’n’ Run','15–30 €',22],['Metal Gear Solid','Hit · Stealth','20–35 €',28],['Castlevania: Symphony of the Night','Sammlerfavorit','90–160 €',125,'RARITÄT']
    ]},
    {id:'ps3',brand:'SONY',title:'PlayStation 3',copy:'PS3 Fat, Slim & Super Slim',symbol:'△',price:85,range:'65–110 €',games:[
      ['The Last of Us','Hit · Action','5–12 €',9],['Red Dead Redemption','Hit · Open World','6–13 €',10],['Metal Gear Solid 4','Hit · Stealth','8–16 €',12],['Silent Hill: Downpour','Sammlerfavorit','35–65 €',50,'RARITÄT']
    ]},
    {id:'gamecube',brand:'NINTENDO',title:'GameCube',copy:'Nintendo GameCube · alle Farben',symbol:'✦',price:105,range:'80–140 €',games:[
      ['Super Smash Bros. Melee','Hit · Fighting','35–55 €',45],['Mario Kart: Double Dash!!','Hit · Racing','45–70 €',58],['The Legend of Zelda: The Wind Waker','Hit · Adventure','35–60 €',48],['Pokémon XD: Der dunkle Sturm','Selten · RPG','140–230 €',180,'RARITÄT']
    ]},
    {id:'n64',brand:'NINTENDO',title:'Nintendo 64',copy:'N64 · Controller, Expansion Pak & mehr',symbol:'✦',price:95,range:'70–125 €',games:[
      ['Super Mario 64','Hit · Jump ’n’ Run','25–40 €',32],['The Legend of Zelda: Ocarina of Time','Hit · Adventure','25–45 €',35],['Mario Kart 64','Hit · Racing','30–50 €',40],['Conker’s Bad Fur Day','Selten · Kult','100–180 €',140,'RARITÄT']
    ]},
    {id:'snes',brand:'NINTENDO',title:'Super Nintendo',copy:'SNES · 16-Bit-Klassiker',symbol:'✦',price:90,range:'65–120 €',games:[
      ['Super Mario World','Hit · Platformer','18–30 €',24],['The Legend of Zelda: A Link to the Past','Hit · Adventure','25–45 €',35],['Donkey Kong Country','Hit · Platformer','15–28 €',22],['EarthBound','Sehr selten · RPG','250–450 €',350,'RARITÄT']
    ]},
    {id:'xbox',brand:'MICROSOFT',title:'Xbox Classic',copy:'Original Xbox · Controller & Zubehör',symbol:'×',price:75,range:'55–100 €',games:[
      ['Halo: Combat Evolved','Hit · Shooter','6–12 €',9],['Halo 2','Hit · Shooter','5–10 €',8],['Fable','Hit · RPG','8–16 €',12],['Steel Battalion','Selten · Spezialcontroller','180–300 €',240,'RARITÄT']
    ]},
    {id:'xbox360',brand:'MICROSOFT',title:'Xbox 360',copy:'Xbox 360 · Slim & E-Modelle',symbol:'×',price:70,range:'50–95 €',games:[
      ['Gears of War 2','Hit · Action','4–9 €',7],['Red Dead Redemption','Hit · Open World','6–12 €',9],['Forza Motorsport 4','Hit · Racing','12–22 €',17],['Lollipop Chainsaw','Sammlerfavorit','35–60 €',48,'RARITÄT']
    ]},
    {id:'megadrive',brand:'SEGA',title:'SEGA Mega Drive',copy:'16-Bit-SEGA · Mega Drive & Zubehör',symbol:'◈',price:85,range:'60–115 €',games:[
      ['Sonic the Hedgehog 2','Hit · Platformer','12–22 €',17],['Streets of Rage 2','Hit · Beat ’em up','25–45 €',35],['The Story of Thor','Sammlerfavorit','45–80 €',62,'RARITÄT']
    ]}
  ],
  Spiele: [
    {id:'gta-sa',brand:'PLAYSTATION 2',title:'GTA: San Andreas',copy:'PS2 · Open-World-Hit',symbol:'★',price:15,range:'12–18 €',platform:'PlayStation 2',tag:'HIT'},
    {id:'gt4',brand:'PLAYSTATION 2',title:'Gran Turismo 4',copy:'PS2 · Rennspiel-Klassiker',symbol:'★',price:12,range:'8–15 €',platform:'PlayStation 2',tag:'HIT'},
    {id:'gow2',brand:'PLAYSTATION 2',title:'God of War II',copy:'PS2 · Action-Adventure',symbol:'★',price:17,range:'12–22 €',platform:'PlayStation 2',tag:'HIT'},
    {id:'shadow',brand:'PLAYSTATION 2',title:'Shadow of the Colossus',copy:'PS2 · Kult-Adventure',symbol:'✦',price:32,range:'25–40 €',platform:'PlayStation 2',tag:'SAMMLERFAVORIT'},
    {id:'rule-rose',brand:'PLAYSTATION 2',title:'Rule of Rose',copy:'PS2 · seltenes Survival-Horror-Spiel',symbol:'◆',price:600,range:'450–800 €',platform:'PlayStation 2',tag:'RARITÄT'},
    {id:'kuon',brand:'PLAYSTATION 2',title:'Kuon',copy:'PS2 · seltenes Horror-RPG',symbol:'◆',price:350,range:'250–450 €',platform:'PlayStation 2',tag:'RARITÄT'},
    {id:'mario64',brand:'NINTENDO 64',title:'Super Mario 64',copy:'N64 · Jump ’n’ Run',symbol:'★',price:32,range:'25–40 €',platform:'Nintendo 64',tag:'HIT'},
    {id:'wind-waker',brand:'GAMECUBE',title:'Zelda: The Wind Waker',copy:'GameCube · Adventure',symbol:'★',price:48,range:'35–60 €',platform:'GameCube',tag:'HIT'},
    {id:'pokemon-xd',brand:'GAMECUBE',title:'Pokémon XD',copy:'GameCube · Der dunkle Sturm',symbol:'◆',price:180,range:'140–230 €',platform:'GameCube',tag:'RARITÄT'},
    {id:'halo2',brand:'XBOX',title:'Halo 2',copy:'Xbox Classic · Shooter',symbol:'★',price:8,range:'5–10 €',platform:'Xbox',tag:'HIT'}
  ],
  Handhelds: [
    {id:'psp',brand:'SONY',title:'PSP',copy:'PSP 1000, 2000, 3000, Go & Street',symbol:'△',price:85,range:'60–120 €',games:[['God of War: Chains of Olympus','Hit','12–22 €',17],['GTA: Vice City Stories','Hit','35–55 €',45],['Crisis Core: Final Fantasy VII','Hit','18–30 €',24]]},
    {id:'vita',brand:'SONY',title:'PS Vita',copy:'OLED & Slim · Handheld-Klassiker',symbol:'△',price:130,range:'100–170 €',games:[['Persona 4 Golden','Hit · RPG','20–35 €',27],['Gravity Rush','Sammlerfavorit','25–45 €',35],['Soul Sacrifice Delta','Selten','35–60 €',48,'RARITÄT']]},
    {id:'gameboy',brand:'NINTENDO',title:'Game Boy',copy:'Original, Pocket, Color & Advance',symbol:'✦',price:65,range:'45–95 €',games:[['Pokémon Rot / Blau','Hit · RPG','35–60 €',48],['Tetris','Hit · Puzzle','8–18 €',13],['The Legend of Zelda: Link’s Awakening DX','Hit · Adventure','30–55 €',42]]},
    {id:'ds3ds',brand:'NINTENDO',title:'Nintendo DS & 3DS',copy:'DS, DSi, 2DS, 3DS & New-Modelle',symbol:'⊞',price:85,range:'60–130 €',games:[['Pokémon HeartGold','Hit · RPG','100–160 €',130,'RARITÄT'],['Mario Kart DS','Hit · Racing','12–22 €',17],['Zelda: Ocarina of Time 3D','Hit · Adventure','18–32 €',25]]}
  ]
};
const productContainer=document.querySelector('#products');
const filterButtons=[...document.querySelectorAll('[data-filter]')];
const modal=document.querySelector('#product-modal');
const modalContent=document.querySelector('#modal-content');
const cartModal=document.querySelector('#cart-modal');
const cartContent=document.querySelector('#cart-content');
const search=document.querySelector('#shop-search');
let currentCategory='Konsolen';
let cart=JSON.parse(localStorage.getItem('gameshub-cart')||'[]');

function euro(value){return new Intl.NumberFormat('de-AT',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(value)}
function allProducts(){return [...catalog.Konsolen,...catalog.Spiele,...catalog.Handhelds]}
function productById(id){return allProducts().find(p=>p.id===id)}
function saveCart(){localStorage.setItem('gameshub-cart',JSON.stringify(cart));updateCartCount()}
function updateCartCount(){document.querySelector('#cart-count').textContent=cart.reduce((n,x)=>n+x.qty,0)}
function addToCart(id){const p=productById(id);if(!p)return;const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});saveCart();renderCart()}
function openProduct(p){
  document.querySelector('#modal-title').textContent=p.title;
  const games=p.games||[];
  const gameMarkup=games.length?'<h3>Passende Spiele, Hits & Raritäten</h3><div class="game-grid">'+games.map(g=>'<article class="game"><span class="tag">'+(g[4]||g[1]).toUpperCase()+'</span><h4>'+g[0]+'</h4><p>'+g[1]+'</p><div class="game-foot"><span class="game-price">Ø '+g[2]+'</span><button class="small-button" data-add-game="'+g[0]+'" data-price="'+g[3]+'">In den Warenkorb</button></div></article>').join('')+'</div>':'';
  modalContent.innerHTML='<p class="modal-intro">'+p.copy+'</p><p class="price-hint">Gebraucht-Richtwert Konsole: Ø '+euro(p.price)+' · Marktspanne '+p.range+'</p><p class="disclaimer">Orientierungswert für gebrauchte PAL-Ware. Zustand, Zubehör, Originalverpackung und Region beeinflussen den Preis. Keine Live-Preisabfrage.</p>'+gameMarkup+'<div style="margin-top:22px"><button class="button" id="add-console">Konsole vormerken · '+euro(p.price)+'</button></div>';
  modalContent.querySelector('#add-console')?.addEventListener('click',()=>addToCart(p.id));
  modalContent.querySelectorAll('[data-add-game]').forEach(btn=>btn.addEventListener('click',()=>{const name=btn.dataset.addGame;const id='game-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-');let item=productById(id);if(!item){item={id,title:name,brand:p.title,copy:'Spiel · Preis-Richtwert',symbol:'★',price:Number(btn.dataset.price),range:'siehe Detailfenster'};catalog.Spiele.push(item)}addToCart(id)}));
  modal.showModal();
}
function renderProducts(){
  const q=(search.value||'').trim().toLowerCase();
  const items=catalog[currentCategory].filter(p=>(p.title+' '+p.brand+' '+p.copy).toLowerCase().includes(q));
  productContainer.replaceChildren(...items.map(p=>{
    const card=document.createElement('article');card.className='product';card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label','Details zu '+p.title+' öffnen');
    const top=document.createElement('div');top.className='product-top';
    const brand=document.createElement('span');brand.textContent=p.brand;
    const icon=document.createElement('span');icon.className='product-symbol';icon.textContent=p.symbol;top.append(brand,icon);
    const heading=document.createElement('h3');heading.textContent=p.title;
    const desc=document.createElement('p');desc.textContent=p.copy;
    const price=document.createElement('p');price.className='price-hint';price.textContent='Ø '+euro(p.price)+' · '+p.range;
    const label=document.createElement('span');label.className='label';label.textContent=p.tag||'KONSOLE & SPIELE ENTDECKEN';
    card.append(top,heading,desc,price,label);card.addEventListener('click',()=>openProduct(p));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProduct(p)}});return card;
  }));
  if(!items.length){const empty=document.createElement('p');empty.className='empty';empty.textContent='Keine passenden Produkte gefunden.';productContainer.append(empty)}
  filterButtons.forEach(b=>{const active=b.dataset.filter===currentCategory;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
}
function cartTotal(){return cart.reduce((sum,item)=>{const p=productById(item.id);return sum+(p?p.price*item.qty:0)},0)}
function renderCart(){
  if(!cart.length){cartContent.innerHTML='<p class="empty">Dein Warenkorb ist noch leer.</p>';return}
  cartContent.innerHTML='<div class="cart-list">'+cart.map(item=>{const p=productById(item.id);if(!p)return '';return '<div class="cart-line"><div><strong>'+p.title+'</strong><small>'+euro(p.price)+' pro Stück · Richtwert</small></div><input class="qty" type="number" min="1" max="99" value="'+item.qty+'" aria-label="Menge '+p.title+'" data-qty="'+p.id+'"><button class="small-button remove" data-remove="'+p.id+'">Entfernen</button></div>'}).join('')+'</div><div class="cart-total"><span>Zwischensumme</span><span>'+euro(cartTotal())+'</span></div><p class="disclaimer">Versandkosten und endgültige Preise werden vor Bestätigung mitgeteilt. Noch keine Zahlung wird ausgelöst.</p><button class="button" id="start-checkout" style="margin-top:16px" '+(!cart.length?'disabled':'')+'>Zur Kasse ↗</button>';
  cartContent.querySelectorAll('[data-qty]').forEach(input=>input.addEventListener('change',()=>{const item=cart.find(x=>x.id===input.dataset.qty);if(item)item.qty=Math.max(1,Math.min(99,Number(input.value)||1));saveCart();renderCart()}));
  cartContent.querySelectorAll('[data-remove]').forEach(btn=>btn.addEventListener('click',()=>{cart=cart.filter(x=>x.id!==btn.dataset.remove);saveCart();renderCart()}));
  document.querySelector('#start-checkout')?.addEventListener('click',()=>{if(!cart.length)return;cartModal.close();document.querySelector('#checkout-modal').showModal()});
}

filterButtons.forEach(b=>b.addEventListener('click',()=>{currentCategory=b.dataset.filter;renderProducts()}));
search.addEventListener('input',renderProducts);
document.querySelector('#open-cart').addEventListener('click',()=>{renderCart();cartModal.showModal()});
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.close).close()));
[modal,cartModal].forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
const menu=document.querySelector('.menu-toggle');const navigation=document.querySelector('#navigation');
function closeMenu(){navigation.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=navigation.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{if(link.dataset.category){currentCategory=link.dataset.category;renderProducts()}closeMenu()}));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
updateCartCount();renderProducts();

const checkoutModal=document.querySelector('#checkout-modal');
document.querySelector('#checkout-form').addEventListener('submit',event=>{
  event.preventDefault();
  if(!cart.length){alert('Dein Warenkorb ist leer.');checkoutModal.close();return}
  const form=event.currentTarget;
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const lines=cart.map(item=>{const p=productById(item.id);return p?p.title+' × '+item.qty+' — '+euro(p.price*item.qty):''}).filter(Boolean);
  const body=[
    'Neue Gameshub-Bestellanfrage','',
    'Kundendaten:',
    'Name: '+data.get('firstName')+' '+data.get('lastName'),
    'E-Mail: '+data.get('email'),
    'Telefon: '+(data.get('phone')||'—'),
    'Adresse: '+data.get('street')+', '+data.get('postalCode')+' '+data.get('city')+', '+data.get('country'),
    'Gewünschte Zahlungsmethode: '+data.get('payment'),
    '',
    'Warenkorb:',...lines,
    '',
    'Zwischensumme (unverbindliche Richtwerte): '+euro(cartTotal()),
    'Versandkosten: noch zu bestätigen',
    '',
    'Hinweise: '+(data.get('notes')||'—'),
    '',
    'Hinweis: Bitte Verfügbarkeit, Endpreis, Versand und Zahlungsdetails manuell bestätigen.'
  ].join('\\n');
  const subject='Gameshub Bestellanfrage – '+data.get('firstName')+' '+data.get('lastName');
  window.location.href='mailto:gameshub011@outlook.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
});
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.close).close()));
