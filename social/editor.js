// Alba+ Social media editor (prototype). Geen backend: alles draait in de browser.
import { TEMPLATES, FORMATS, PALETTES, SUN_STYLES, defaultText, render, loadFonts } from './templates.js?v=1.0';

const BASE = '../';
const STORE = 'alba-social-v2';
const LIBRARY = [
  'social-lach-handen.jpg', 'social-ingredienten.jpg', 'social-slaap-pouch.jpg', 'social-focus-hand.jpg',
  'beeldtaal-lach-liggend.jpg', 'hero-ogen-hr.jpg', 'beeldtaal-lach.jpg', 'beeldtaal-koelkast.jpg',
  'beeldtaal-dekbed.jpg', 'identiteit-wandelaar.jpg', 'dageraad-ingredienten.jpg', 'dageraad-inkt.jpg',
  'evidence-pipet.jpg', 'sfeer-etalage.jpg', 'sfeer-collage.jpg', 'textuur-water.jpg', 'textuur-steen.jpg',
  'packaging-slaap-pouch.jpg', 'packaging-omega3.jpg', 'packaging-brainfog.jpg', 'packaging-slaap-patroon.jpg',
  ...Array.from({ length: 9 }, (_, i) => `moodboard-${i + 1}.jpg`),
].map(f => 'assets/img/' + f);

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const canvas = $('preview'), ctx = canvas.getContext('2d');

/* ---------- Status ---------- */

function freshState() {
  const text = {}, palette = {};
  const photos = {};
  for (const k of Object.keys(TEMPLATES)) {
    text[k] = defaultText(k); palette[k] = TEMPLATES[k].palettes[0];
    if (TEMPLATES[k].photo) photos[k] = freshPhoto(k, TEMPLATES[k].defaultPhoto);
  }
  const titles = Object.fromEntries(Object.keys(TEMPLATES).filter(k => TEMPLATES[k].movableTitle).map(k => [k, freshTitle()]));
  return { v: 2, template: 'cover', format: 'feed', sun: 'line', palette, text, photos, titles };
}
function freshTitle() {
  return { x: 0, y: 0, scale: 1, lx: null, ly: null };
}
function freshPhoto(k, src) {
  const c = TEMPLATES[k].crop || {};
  return { src, x: c.x ?? .5, y: c.y ?? .5, zoom: 1 };
}

function normalise(raw) {
  const s = freshState();
  if (!raw || raw.v !== 2) return s;
  if (TEMPLATES[raw.template]) s.template = raw.template;
  if (FORMATS[raw.format]) s.format = raw.format;
  if (SUN_STYLES[raw.sun]) s.sun = raw.sun;
  for (const k of Object.keys(TEMPLATES)) {
    if (TEMPLATES[k].palettes.includes(raw.palette?.[k])) s.palette[k] = raw.palette[k];
    for (const f of TEMPLATES[k].fields) {
      const v = raw.text?.[k]?.[f.key];
      if (typeof v === 'string') s.text[k][f.key] = v.slice(0, f.max);
    }
  }
  for (const k of Object.keys(s.photos)) {
    const p = raw.photos?.[k] || {}, d = s.photos[k];
    if (typeof p.src === 'string' && (p.src.startsWith('data:image/') || LIBRARY.includes(p.src))) d.src = p.src;
    for (const c of ['x', 'y']) if (Number.isFinite(p[c])) d[c] = clamp(p[c], 0, 1);
    if (Number.isFinite(p.zoom)) d.zoom = clamp(p.zoom, minZoom(k), 3);
  }
  for (const k of Object.keys(s.titles)) {
    const p = raw.titles?.[k] || {}, d = s.titles[k];
    for (const c of ['x', 'y']) if (Number.isFinite(p[c])) d[c] = clamp(p[c], 0, 1);
    if (Number.isFinite(p.scale)) d.scale = clamp(p.scale, .5, 1.8);
    for (const c of ['lx', 'ly']) if (Number.isFinite(p[c])) d[c] = clamp(p[c], 0, 1);
  }
  return s;
}

let state;
try { state = normalise(JSON.parse(localStorage.getItem(STORE))); } catch (e) { state = freshState(); }

let saveTimer, storageWarned = false;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(STORE, JSON.stringify(state)); storageWarned = false; }
    catch (e) {
      if (!storageWarned) notice('Je foto is te groot om automatisch te bewaren. Gebruik ‘Bewaren als bestand’ om je ontwerp niet te verliezen.', 'error', 8000);
      storageWarned = true;
    }
  }, 300);
}

const tpl = () => TEMPLATES[state.template];
const fmt = () => FORMATS[state.format];
const photo = () => state.photos[state.template];
function minZoom(k) { return TEMPLATES[k].photoShrink ? .5 : 1; }

/* ---------- Beelden ---------- */

const imgCache = new Map();
function loadImage(src) {
  if (!src) return null;
  if (imgCache.has(src)) return imgCache.get(src);
  const img = new Image();
  img.decoding = 'async';
  img.onload = schedule;
  img.onerror = () => notice('Deze foto kon niet geladen worden.', 'error', 5000);
  img.src = src.startsWith('data:') ? src : BASE + src;
  imgCache.set(src, img);
  return img;
}
const logo = { night: loadImage('assets/logo/alba-logo-nightwatch.svg'), white: loadImage('assets/logo/alba-logo-wit.svg') };

/* ---------- Tekenen ---------- */

let lastInfo = { warnings: [], photo: null }, frame = 0;
function schedule() { cancelAnimationFrame(frame); frame = requestAnimationFrame(paint); }

function designState() {
  return { template: state.template, format: state.format, palette: state.palette[state.template], sun: state.sun,
           text: state.text[state.template], photo: photo(), title: state.titles[state.template] };
}
function designAssets() { return { logo, photo: tpl().photo ? loadImage(photo().src) : null }; }

function paint() {
  const f = fmt();
  if (canvas.width !== f.w || canvas.height !== f.h) { canvas.width = f.w; canvas.height = f.h; sizeCanvas(); }
  lastInfo = render(ctx, designState(), designAssets(), { guides: $('guides').checked });
  showWarnings(lastInfo.warnings);
  canvas.classList.toggle('can-drag', !!(lastInfo.photo || lastInfo.title));
}

function sizeCanvas() {
  const r = $('wrap').getBoundingClientRect();
  const s = Math.min(r.width / canvas.width, r.height / canvas.height);
  canvas.style.width = Math.floor(canvas.width * s) + 'px';
  canvas.style.height = Math.floor(canvas.height * s) + 'px';
}
new ResizeObserver(sizeCanvas).observe($('wrap'));

/* ---------- Meldingen ---------- */

const fontNotice = { el: null };
function notice(msg, kind = 'error', ms = 0) {
  const el = document.createElement('p');
  el.className = 'notice' + (kind === 'info' ? ' info' : '');
  el.textContent = msg;
  $('notices').append(el);
  if (ms) setTimeout(() => el.remove(), ms);
  return el;
}

const warnBox = document.createElement('div');
$('notices').append(warnBox);
function showWarnings(list) {
  const labels = Object.fromEntries(tpl().fields.map(f => [f.key, f.label]));
  const over = new Set(list.filter(w => w.type === 'overflow').map(w => w.field));
  document.querySelectorAll('.ed-field').forEach(el => el.classList.toggle('is-over', over.has(el.dataset.key)));
  const msgs = [...over].map(k => `‘${labels[k] || k}’ is te lang voor dit formaat. Kort de tekst in.`);
  if (list.some(w => w.type === 'lowres')) msgs.push('Deze foto heeft te weinig pixels voor dit formaat en kan wazig worden. Zoom minder in of kies een grotere foto.');
  if (list.some(w => w.type === 'nophoto')) msgs.push('Kies een foto voor dit template.');
  warnBox.replaceChildren(...msgs.map(m => Object.assign(document.createElement('p'), { className: 'notice', textContent: m })));
}

/* ---------- Bediening ---------- */

function radio(container, items, current, onPick) {
  container.replaceChildren(...items.map(([value, html, extra]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', String(value === current));
    b.tabIndex = value === current ? 0 : -1;
    b.innerHTML = html;
    if (extra) extra(b);
    b.addEventListener('click', () => onPick(value));
    return b;
  }));
  // Pijltjestoetsen binnen een groep
  container.onkeydown = e => {
    const btns = [...container.children], i = btns.indexOf(document.activeElement);
    if (i < 0 || !['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const n = btns[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : btns.length - 1)) % btns.length];
    n.click(); container.children[btns.indexOf(n)]?.focus();
  };
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function buildTemplates() {
  let group = null;
  radio($('templates'), Object.entries(TEMPLATES).map(([k, t]) => {
    const p = PALETTES[t.palettes[0]];
    const head = t.group !== group ? (group = t.group) : null;
    return [k, `<i style="background:${p.bg}"></i><span><strong>${esc(t.name)}</strong><small>${esc(t.hint)}</small></span>`,
            b => { b.classList.add('tpl'); if (head) b.dataset.group = t.group; }];
  }), state.template, k => { state.template = k; changed(true); });
}

function buildFormats() {
  radio($('formats'), Object.entries(FORMATS).map(([k, f]) => [k, `${esc(f.label)}<small>${esc(f.sub)}</small>`]),
        state.format, k => { state.format = k; changed(); });
}

function buildPalettes() {
  radio($('palettes'), tpl().palettes.map(k => {
    const p = PALETTES[k];
    return [k, `<i style="background:${p.bg};color:${p.fg}">Aa</i>${esc(p.name)}`, b => b.classList.add('pal')];
  }), state.palette[state.template], k => { state.palette[state.template] = k; changed(); });
}

function buildSuns() {
  radio($('suns'), Object.entries(SUN_STYLES).map(([k, l]) => [k, esc(l)]), state.sun, k => { state.sun = k; changed(); });
}

function buildFields() {
  const t = tpl(), values = state.text[state.template];
  $('fields').replaceChildren(...t.fields.map(f => {
    const id = `f-${state.template}-${f.key}`;
    const wrap = document.createElement('div');
    wrap.className = 'ed-field'; wrap.dataset.key = f.key;
    wrap.innerHTML = `<label for="${id}">${esc(f.label)}${f.optional ? ' <em>(optioneel)</em>' : ''}</label>`;
    const input = document.createElement(f.multiline ? 'textarea' : 'input');
    input.className = 'field'; input.id = id; input.maxLength = f.max; input.value = values[f.key] ?? '';
    if (f.multiline) input.rows = f.rows || 2; else input.type = 'text';
    if (f.def) input.placeholder = f.def.replace(/\*/g, '');
    input.setAttribute('aria-describedby', id + '-help');
    const meta = document.createElement('div');
    meta.className = 'ed-meta';
    meta.innerHTML = `<span class="ed-hint" id="${id}-help">${esc(f.help || '')}${f.optional ? ' Laat leeg om weg te laten.' : ''}</span><span class="count"></span>`;
    const over = Object.assign(document.createElement('p'), { className: 'over-msg', textContent: 'Te lang voor dit formaat: de tekst past niet meer. Kort in.' });
    const count = meta.querySelector('.count');
    const upd = () => { count.textContent = `${input.value.length} / ${f.max}`; count.classList.toggle('near', input.value.length >= f.max * .9); };
    input.addEventListener('input', () => { values[f.key] = input.value; upd(); changed(); });
    upd();
    wrap.append(input, meta, over);
    return wrap;
  }));
}

function buildLibrary() {
  $('library').replaceChildren(...LIBRARY.map(src => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.src = src;
    b.setAttribute('aria-label', 'Foto ' + src.split('/').pop().replace('.jpg', '').replace(/-/g, ' '));
    b.innerHTML = `<img src="${BASE + src}" alt="" loading="lazy">`;
    b.addEventListener('click', () => setPhoto(src));
    return b;
  }));
}
function markLibrary() {
  document.querySelectorAll('#library button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.src === photo()?.src)));
}

function setPhoto(src) {
  state.photos[state.template] = freshPhoto(state.template, src);
  changed();
}

function syncPhotoControls() {
  $('photo-block').hidden = !tpl().photo;
  $('palette-block').hidden = tpl().palettes.length < 2;
  $('sun-block').hidden = !tpl().sun;
  $('title-block').hidden = !tpl().movableTitle;
  if (tpl().movableTitle) { const v = Math.round(state.titles[state.template].scale * 100); $('tscale').value = v; $('tscale-out').textContent = v + '%'; }
  if (!tpl().photo) return;
  $('zoom').min = Math.round(minZoom(state.template) * 100);
  $('zoom').value = Math.round(photo().zoom * 100);
  $('zoom-out').textContent = $('zoom').value + '%';
  syncPos();
  markLibrary();
}

function fileName(ext) {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  const date = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  return ext === 'png' ? `alba_${tpl().slug}_${state.format}_${date}.png` : `alba_ontwerp_${tpl().slug}_${date}.json`;
}

function changed(rebuild = false) {
  if (rebuild) { buildFields(); buildPalettes(); }
  buildTemplates(); buildFormats(); buildSuns();
  if (!rebuild) buildPalettes();
  syncPhotoControls();
  $('stage-label').textContent = `${tpl().name} · ${fmt().label} · ${fmt().w} × ${fmt().h} px`;
  $('filename').textContent = 'Bestandsnaam: ' + fileName('png');
  save(); schedule();
}

// Opnieuw opbouwen zonder de focus te verliezen in tekstvelden: radio-groepen bouwen we opnieuw,
// tekstvelden alleen bij een ander template.

/* ---------- Foto: uitsnede ---------- */

$('zoom').addEventListener('input', e => { photo().zoom = e.target.value / 100; $('zoom-out').textContent = e.target.value + '%'; save(); schedule(); });
function syncPos() {
  for (const c of ['x', 'y']) { const v = Math.round(photo()[c] * 100); $('p' + c).value = v; $('p' + c + '-out').textContent = v + '%'; }
}
for (const c of ['x', 'y']) $('p' + c).addEventListener('input', e => { photo()[c] = e.target.value / 100; $('p' + c + '-out').textContent = e.target.value + '%'; save(); schedule(); });
$('reset-crop').addEventListener('click', () => { const c = tpl().crop || {}; Object.assign(photo(), { x: c.x ?? .5, y: c.y ?? .5, zoom: 1 }); changed(); });

function nudge(dxCanvas, dyCanvas) {
  const p = lastInfo.photo; if (!p) return;
  const ph = photo();
  if (p.dw > p.area.w) ph.x = clamp(ph.x - dxCanvas / (p.dw - p.area.w), 0, 1);
  if (p.dh > p.area.h) ph.y = clamp(ph.y - dyCanvas / (p.dh - p.area.h), 0, 1);
  // Kleiner dan het vlak (alleen bij Beeld + titel): de foto beweegt mee met de muis
  if (p.dw < p.area.w) ph.x = clamp(ph.x + dxCanvas / (p.area.w - p.dw), 0, 1);
  if (p.dh < p.area.h) ph.y = clamp(ph.y + dyCanvas / (p.area.h - p.dh), 0, 1);
  syncPos();
  save(); schedule();
}

function moveTitle(dx, dy, part) {
  const t = lastInfo.title, d = state.titles[state.template]; if (!t || !d) return;
  if (part === 'label') {
    const l = t.label; if (!l) return;
    // Losmaken: start vanaf de huidige plek
    if (d.lx === null || d.ly === null) {
      d.lx = l.freeX ? (l.x - l.minX) / l.freeX : 0; d.ly = l.freeY ? (l.y - l.minY) / l.freeY : 0;
      // De titel blijft staan waar hij stond
      const fx = t.spanW - t.w, fy = t.spanH - t.h;
      d.x = fx > 0 ? clamp((t.x - t.minX) / fx, 0, 1) : 0; d.y = fy > 0 ? clamp((t.y - t.minY) / fy, 0, 1) : 0;
    }
    if (l.freeX > 0) d.lx = clamp(d.lx + dx / l.freeX, 0, 1);
    if (l.freeY > 0) d.ly = clamp(d.ly + dy / l.freeY, 0, 1);
  } else {
    if (t.freeX > 0) d.x = clamp(d.x + dx / t.freeX, 0, 1);
    if (t.freeY > 0) d.y = clamp(d.y + dy / t.freeY, 0, 1);
  }
  save(); schedule();
}
$('tscale').addEventListener('input', e => { state.titles[state.template].scale = e.target.value / 100; $('tscale-out').textContent = e.target.value + '%'; save(); schedule(); });
$('reset-title').addEventListener('click', () => { state.titles[state.template] = freshTitle(); changed(); });
const SNAP = { tl: [0, 0], tr: [1, 0], bl: [0, 1], br: [1, 1], c: [.5, .5] };
document.querySelectorAll('[data-snap]').forEach(btn => btn.addEventListener('click', () => {
  const [x, y] = SNAP[btn.dataset.snap]; Object.assign(state.titles[state.template], { x, y, lx: null, ly: null }); changed();
}));

let drag = null;
canvas.addEventListener('pointerdown', e => {
  const r = canvas.getBoundingClientRect(), k = canvas.width / r.width;
  const x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k;
  const t = lastInfo.title;
  const hit = (r, pad) => r && x > r.x - pad && x < r.x + r.w + pad && y > r.y - pad && y < r.y + r.h + pad;
  // Op het bovenschrift of de titel geklikt: die verplaatsen. Elders: de foto verschuiven.
  const part = hit(t?.label, 18) ? 'label' : hit(t, 24) ? 'title' : null;
  const p = lastInfo.photo;
  if (!part && (!p || y > p.area.h)) return;
  drag = { x: e.clientX, y: e.clientY, k, part };
  canvas.setPointerCapture(e.pointerId); canvas.classList.add('dragging');
});
canvas.addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = (e.clientX - drag.x) * drag.k, dy = (e.clientY - drag.y) * drag.k;
  if (drag.part) moveTitle(dx, dy, drag.part); else nudge(dx, dy);
  drag.x = e.clientX; drag.y = e.clientY;
});
const endDrag = () => { drag = null; canvas.classList.remove('dragging'); };
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('keydown', e => {
  const step = e.shiftKey ? 60 : 15;
  const d = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }[e.key];
  if (d && lastInfo.photo) { e.preventDefault(); nudge(...d); }
});

// Eigen foto: verkleinen tot max. 2400 px zodat hij in de browser bewaard kan worden.
$('upload').addEventListener('change', async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  try {
    const bmp = await createImageBitmap(file);
    const s = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    setPhoto(c.toDataURL('image/jpeg', .9));
  } catch (err) {
    notice('Dit bestand kan niet als foto geopend worden. Gebruik een JPG of PNG.', 'error', 6000);
  }
});

/* ---------- Download en bewaren ---------- */

function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

$('download').addEventListener('click', () => {
  const f = fmt(), c = document.createElement('canvas');
  c.width = f.w; c.height = f.h;
  render(c.getContext('2d'), designState(), designAssets(), { guides: false });
  c.toBlob(b => download(b, fileName('png')), 'image/png');
});

$('save').addEventListener('click', () => download(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }), fileName('json')));
$('open').addEventListener('change', async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  try {
    const raw = JSON.parse(await file.text());
    if (raw?.v !== 2) throw new Error('versie');
    state = normalise(raw);
    changed(true); notice('Ontwerp geopend.', 'info', 3000);
  } catch (err) {
    notice('Dit bestand is geen Alba+ ontwerp.', 'error', 6000);
  }
});
$('new').addEventListener('click', () => {
  if (!confirm('Opnieuw beginnen? Je huidige ontwerp wordt gewist.')) return;
  state = freshState(); changed(true);
});

$('guides').addEventListener('change', schedule);

/* ---------- Start ---------- */

buildLibrary();
changed(true);
loadFonts().then(f => {
  if (!f.larken || !f.degular) {
    fontNotice.el = notice('Larken of Degular kon niet geladen worden, dus het voorbeeld gebruikt een vervangletter. Download nog niet en open de editor via de online gids.');
  }
  schedule();
});
