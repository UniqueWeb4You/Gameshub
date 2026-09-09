'use strict';
document.documentElement.classList.add('js');
const catalog = {
  Konsolen: [
    ['SONY', 'PlayStation', 'PS1 bis PS5 · Original, Slim und Pro', '△'],
    ['NINTENDO', 'Nintendo', 'NES, SNES, N64, GameCube, Wii & Switch', '✦'],
    ['MICROSOFT', 'Xbox', 'Classic, 360, One und Series X / S', '×'],
    ['RETRO', 'SEGA & Atari', 'Master System, Mega Drive, Saturn & mehr', '◈']
  ],
  Spiele: [
    ['PLAYSTATION', 'Crash Bandicoot', 'PlayStation 1 · Jump ’n’ Run', '△'],
    ['NINTENDO', 'Super Mario 64', 'Nintendo 64 · Jump ’n’ Run', '✦'],
    ['XBOX', 'Halo 2', 'Xbox Classic · Action', '×'],
    ['SEGA', 'Sonic the Hedgehog', 'Mega Drive · Jump ’n’ Run', '◈']
  ],
  Handhelds: [
    ['SONY', 'PSP & PS Vita', 'PSP 1000 bis Go / Street · Vita OLED & Slim', '△'],
    ['NINTENDO', 'Game Boy', 'Original, Pocket, Color, Advance & mehr', '✦'],
    ['NINTENDO', 'DS & 3DS', 'DS, DSi, 2DS, 3DS und New-Modelle', '⊞'],
    ['SEGA', 'Game Gear', 'Der Handheld-Klassiker von SEGA', '◈']
  ]
};
const productContainer = document.querySelector('#products');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
function showCategory(category) {
  if (!Object.hasOwn(catalog, category)) return;
  productContainer.replaceChildren(...catalog[category].map(([brand, title, copy, symbol]) => {
    const card = document.createElement('article');
    card.className = 'product';
    const top = document.createElement('div');
    top.className = 'product-top';
    const brandLabel = document.createElement('span');
    brandLabel.textContent = brand;
    const icon = document.createElement('span');
    icon.className = 'product-symbol';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = symbol;
    top.append(brandLabel, icon);
    const heading = document.createElement('h3');
    heading.textContent = title;
    const description = document.createElement('p');
    description.textContent = copy;
    const status = document.createElement('span');
    status.className = 'label';
    status.textContent = 'SORTIMENT IN PLANUNG';
    card.append(top, heading, description, status);
    return card;
  }));
  filterButtons.forEach(button => {
    const active = button.dataset.filter === category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}
filterButtons.forEach(button => button.addEventListener('click', () => showCategory(button.dataset.filter)));
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { navigation.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
menu.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  if (link.dataset.category) showCategory(link.dataset.category);
  closeMenu();
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) { closeMenu(); menu.focus(); }
});
showCategory('Konsolen');
