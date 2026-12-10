'use strict';

const catalog = window.newsstandCatalog;
const embeddedAssets = window.newsstandPreviewAssets || {};
const assetURL = path => embeddedAssets[path] || path;
const byID = new Map(catalog.map(shelf => [shelf.id, shelf]));
const objects = document.querySelector('#objects');
const directory = document.querySelector('#shelf-nav');
const reader = document.querySelector('#reader');
const body = document.querySelector('#reader-body');
const back = document.querySelector('#back-to-shelf');
const close = document.querySelector('.close');
const coverTemplate = document.querySelector('#cover-template');
let returnFocus;
let currentShelf;
let lastCover;

function make(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function itemControl(shelf, item, className, trigger) {
  if (item && shelf.direct) {
    const link = make('a', null, className);
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', (item.action || shelf.action) + ': ' + item.title + ' (opens in a new tab)');
    return link;
  }
  const button = make('button', null, className);
  button.type = 'button';
  button.setAttribute('aria-label', item ? 'Examine ' + item.title : 'Browse ' + shelf.title);
  button.addEventListener('click', () => item ? showItem(shelf, item, trigger || button) : showShelf(shelf, button));
  return button;
}

function cover(shelf, item, small = false, onStand = false) {
  const print = coverTemplate.content.firstElementChild.cloneNode(true);
  print.classList.add(shelf.layout);
  print.querySelector('.cover-code').textContent = shelf.layout === 'magazine'
    ? 'Slate & Signal' : shelf.title;
  const title = small ? item.short || item.title : item.title;
  print.querySelector('.cover-name').textContent = (onStand && item.standTitle) || title;
  if (item.cover) {
    const picture = new Image();
    picture.src = assetURL(item.cover);
    picture.alt = '';
    picture.decoding = 'async';
    if (item.imagePosition) picture.style.objectPosition = item.imagePosition;
    picture.addEventListener('error', () => picture.remove(), { once: true });
    print.querySelector('.cover-image').append(picture);
  }
  if (small) print.setAttribute('aria-hidden', 'true');
  return print;
}

function openReader(shelf, trigger) {
  currentShelf = shelf;
  document.querySelector('#reader-label').textContent = shelf.detail;
  document.querySelector('#back-label').textContent = shelf.title;
  if (!reader.open) {
    returnFocus = trigger;
    reader.showModal();
  }
  reader.scrollTop = 0;
}

function title(text) {
  const heading = make('h2', text);
  heading.id = 'reader-title';
  return heading;
}

function showShelf(shelf, trigger, focusItem) {
  back.hidden = true;
  const grid = make('div', null, 'reader-grid');
  const covers = shelf.items.map(item => {
    const button = itemControl(shelf, item, 'shelf-item', trigger);
    button.dataset.item = item.id;
    button.append(cover(shelf, item, true));
    grid.append(button);
    return button;
  });
  body.replaceChildren(title(shelf.title), grid);
  openReader(shelf, trigger);
  (covers.find(button => button.dataset.item === focusItem) || close).focus();
}

function showItem(shelf, item, trigger) {
  lastCover = item.id;
  back.hidden = false;
  const layout = make('div', null, 'item-layout');
  const front = cover(shelf, item);
  front.setAttribute('aria-hidden', 'true');
  const details = make('div');
  if (item.status) details.append(make('div', item.status, 'eyebrow'));
  const link = make('a', (item.action || shelf.action) + ' ↗', 'open-link');
  link.href = item.url;
  if (embeddedAssets[item.url]) {
    link.addEventListener('click', () => {
      const encoded = embeddedAssets[item.url].split(',')[1];
      const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
      const previewURL = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
      link.href = previewURL;
      setTimeout(() => URL.revokeObjectURL(previewURL), 60000);
    });
  }
  link.target = '_blank';
  link.rel = 'noopener';
  link.setAttribute('aria-label', (item.action || shelf.action) + ' (opens in a new tab)');
  details.append(title(item.title), make('p', item.description), link);
  layout.append(front, details);
  body.replaceChildren(layout);
  openReader(shelf, trigger);
  close.focus();
}

back.addEventListener('click', () => showShelf(currentShelf, returnFocus, lastCover));
close.addEventListener('click', () => reader.close());
reader.addEventListener('close', () => returnFocus?.focus({ preventScroll: true }));
reader.addEventListener('click', event => {
  if (event.target === reader) reader.close();
});

for (const shelf of catalog) {
  const button = make('button', null, 'directory-link');
  button.type = 'button';
  button.append(make('strong', shelf.title), make('small', shelf.detail));
  button.addEventListener('click', () => showShelf(shelf, button));
  directory.append(button);
}

// Positions are percentages of the reference photo, independent of the catalog.
const display = [
  { shelf: 'magazines', item: 0, x: 33.4, y: 30.6, width: 13.0, height: 23.6, tilt: -1.9 },
  { shelf: 'magazines', item: 2, x: 48.4, y: 31.6, width: 13.1, height: 23.2, tilt: 1.7 },
  { shelf: 'newspapers', item: 0, x: 63.1, y: 32.3, width: 13.0, height: 22.5, tilt: 2.2 },
  { shelf: 'newspapers', item: 1, x: 34.2, y: 54.0, width: 13.1, height: 19.6, tilt: -1.3 },
  { shelf: 'newspapers', item: 2, x: 49.2, y: 54.0, width: 13.0, height: 19.0, tilt: .9 },
  { shelf: 'magazines', item: 3, x: 64.0, y: 54.0, width: 13.0, height: 19.0, tilt: 1.8 },
  { shelf: 'editions', item: 0, x: 34.9, y: 76.7, width: 13.6, height: 20.3, tilt: -1.5 },
  { shelf: 'editions', item: 1, x: 49.9, y: 76.7, width: 13.2, height: 20.0, tilt: -.5 },
  { shelf: 'editions', item: 2, x: 64.8, y: 76.5, width: 13.2, height: 20.0, tilt: 1.0 },
  { shelf: 'editions', x: 17.4, y: 69.6, width: 14.5, height: 9.3, type: 'portfolio-sign' },
  { shelf: 'radio', x: 53, y: 92.2, width: 12.5, height: 9.1, type: 'radio' },
  { shelf: 'radio', x: 70.2, y: 92.2, width: 18.1, height: 9.6, type: 'podcast-sign' },
  { shelf: 'postcards', x: 79.9, y: 47.5, width: 10, height: 32, type: 'rack' },
  { shelf: 'postcards', item: 9, x: 81.4, y: 67.3, width: 5.6, height: 9.9, type: 'rackcard' },
  { shelf: 'postcards', item: 1, x: 79.3, y: 78.4, width: 9.6, height: 8.2, type: 'rackcard' },
  { shelf: 'services', x: 58, y: 8, width: 51, height: 14, type: 'awning' },
  { shelf: 'services', x: 90, y: 75.1, width: 12.2, height: 23.3, type: 'sign' }
];

for (const slot of display) {
  const shelf = byID.get(slot.shelf);
  const item = shelf.items[slot.item];
  const button = itemControl(shelf, item, 'stage-object ' + (slot.type || 'print'));
  button.style.left = slot.x + '%';
  button.style.top = slot.y + '%';
  button.style.width = slot.width + '%';
  button.style.height = slot.height + '%';
  button.style.setProperty('--tilt', (slot.tilt || 0) + 'deg');
  if (item) {
    button.append(cover(shelf, item, true, true));
    const illuminate = () => {
      const scene = document.querySelector('#plate');
      scene.style.setProperty('--print-x', slot.x + '%');
      scene.style.setProperty('--print-y', slot.y + '%');
      scene.classList.add('print-lit');
    };
    const clearLight = () => document.querySelector('#plate').classList.remove('print-lit');
    button.addEventListener('focus', illuminate);
    button.addEventListener('pointerenter', illuminate);
    button.addEventListener('blur', clearLight);
    button.addEventListener('pointerleave', clearLight);
  }
  if (slot.type === 'radio') {
    const radio = new Image();
    radio.src = assetURL('assets/radio.jpg');
    radio.alt = '';
    button.append(radio);
  }
  if (slot.type === 'podcast-sign' || slot.type === 'portfolio-sign') {
    const sign = make('span', null, 'counter-sign');
    const podcast = slot.type === 'podcast-sign';
    if (podcast) {
      const art = new Image();
      art.src = assetURL('assets/slate-signal-podcast.jpg');
      art.alt = '';
      sign.append(art);
    }
    const arrow = make('span', podcast ? '←' : '↘', 'counter-arrow');
    const wording = make('span', podcast ? 'Podcast' : 'Portfolios', 'counter-label');
    sign.append(wording, arrow);
    sign.setAttribute('aria-hidden', 'true');
    if (podcast) button.setAttribute('aria-label', 'Browse podcasts at the radio');
    button.append(sign);
  }
  if (slot.type === 'rack') {
    const tag = make('span', null, 'rack-tag');
    tag.setAttribute('aria-hidden', 'true');
    tag.append(
      make('span', 'Postcards', 'rack-tag-title'),
      make('span', 'Browse ↓', 'rack-tag-action')
    );
    button.append(tag);
  }
  if (slot.type === 'sign') {
    const sign = make('span', 'Brand Services', 'scene-sign');
    sign.append(make('small', 'Slate & Signal'));
    sign.setAttribute('aria-hidden', 'true');
    button.append(sign);
  }
  const marker = make('span', null, 'marker');
  marker.setAttribute('aria-hidden', 'true');
  button.append(marker);
  objects.append(button);
}

const plate = document.querySelector('#plate');
const reflection = document.querySelector('#street-reflection');
const motion = document.querySelector('#motion');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const nyClock = new Intl.DateTimeFormat('en-GB', {
  hour: 'numeric', minute: 'numeric', hourCycle: 'h23', timeZone: 'America/New_York'
});
const streetTimers = new Map();
let paused = preference.matches;
let lastGust;

function between(min, max) {
  return min + Math.random() * (max - min);
}

function choose(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function queue(name, delay, callback) {
  streetTimers.set(name, setTimeout(callback, delay));
}

function sweepReflection() {
  const direction = Math.random() < .72 ? 1 : -1;
  const duration = between(5500, 7200);
  const strength = between(.14, .27);

  reflection.getAnimations().forEach(animation => animation.cancel());
  const lightPath = [
    { opacity: 0, transform: 'translateX(18%)' },
    { opacity: strength, transform: 'translateX(0%)', offset: .40 },
    { opacity: .09, transform: 'translateX(-38%)', offset: .74 },
    { opacity: 0, transform: 'translateX(-62%)' }
  ];
  if (direction > 0) lightPath.reverse().forEach(frame => {
    if (frame.offset) frame.offset = 1 - frame.offset;
  });
  reflection.animate(lightPath, { duration, easing: 'ease-in-out' });
}

function gust() {
  const covers = [...objects.querySelectorAll('.newspaper, .magazine')].filter(cover => cover !== lastGust);
  const paper = choose(covers);
  if (paper) {
    lastGust = paper;
    paper.animate([
      { filter: 'brightness(1)', transform: 'perspective(380px) rotateX(0deg)' },
      { filter: 'brightness(1.13)', transform: 'perspective(380px) rotateX(-12deg)', offset: .27 },
      { filter: 'brightness(.96)', transform: 'perspective(380px) rotateX(4deg)', offset: .54 },
      { filter: 'brightness(1.04)', transform: 'perspective(380px) rotateX(-5deg)', offset: .72 },
      { filter: 'brightness(1)', transform: 'perspective(380px) rotateX(0deg)' }
    ], { duration: between(950, 1350), easing: 'ease-in-out' });
  }
}

function cycle(name, event, delay, min, max) {
  queue(name, delay, () => {
    event();
    cycle(name, event, between(min, max), min, max);
  });
}

function updateLight() {
  const [hour, minutes] = nyClock.format().split(':').map(Number);
  const time = hour + minutes / 60;
  const daylight = Math.max(0, Math.cos((time - 12.5) * Math.PI / 13));
  plate.style.setProperty('--light', String(.30 - daylight * .27));
  plate.style.setProperty('--glass-warmth', String(.56 - daylight * .28));
}

function updateMotion() {
  streetTimers.forEach(timer => clearTimeout(timer));
  streetTimers.clear();
  reflection.getAnimations().forEach(animation => animation.cancel());
  objects.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
  motion.setAttribute('aria-pressed', String(paused));
  motion.textContent = paused ? 'Resume motion' : 'Pause motion';
  if (!paused && !document.hidden) {
    cycle('reflection', sweepReflection, between(1500, 2200), 8700, 16500);
    cycle('wind', gust, between(6800, 9200), 8800, 23000);
  }
}

motion.addEventListener('click', () => { paused = !paused; updateMotion(); });
preference.addEventListener('change', event => { paused = event.matches; updateMotion(); });
document.addEventListener('visibilitychange', () => {
  updateMotion();
});
updateLight();
setInterval(updateLight, 120000);
updateMotion();
