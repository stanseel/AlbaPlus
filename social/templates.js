// Alba+ social media templates — gedeelde tekenlogica voor de editor (social/) en hoofdstuk 11 van de gids.
// Alles wordt op een <canvas> getekend op ware grootte, zodat de PNG-export exact overeenkomt met het voorbeeld.
// De templates volgen de ontwerpen in Alba-social-templates.pdf (december 2026).

export const COLORS = { powder: '#e6cddf', water: '#9fbed0', dawn: '#f2debf', night: '#213240', white: '#ffffff' };

export const FORMATS = {
  feed:  { label: 'Feed',  sub: '4:5 · 1080 × 1350 px',  w: 1080, h: 1350, pad: { top: 96,  bottom: 96 }, story: false },
  story: { label: 'Story', sub: '9:16 · 1080 × 1920 px', w: 1080, h: 1920, pad: { top: 250, bottom: 250 }, story: true },
};
export const MARGIN = 96;
// Zones die Instagram in stories bedekt met de eigen interface (accountnaam bovenaan, antwoordveld onderaan).
// Tekst en logo blijven erbuiten; achtergrond, foto en bogen lopen er wel door.
export const STORY_UI = { top: 220, bottom: 220 };

// rule = dunne lijnen in tabellen en lijsten, arc = de bogen op de achtergrond
export const PALETTES = {
  powder: { name: 'Muted Powder', bg: COLORS.powder, fg: COLORS.night, line: COLORS.night, rule: .35, arc: .12, logo: 'night' },
  water:  { name: 'Salt Water',   bg: COLORS.water,  fg: COLORS.night, line: COLORS.night, rule: .35, arc: .12, logo: 'night' },
  dawn:   { name: 'Dawn Light',   bg: COLORS.dawn,   fg: COLORS.night, line: COLORS.night, rule: .35, arc: .1,  logo: 'night' },
  night:  { name: 'Night Watch',  bg: COLORS.night,  fg: COLORS.white, line: COLORS.dawn,  rule: .6,  arc: .16, logo: 'white' },
};

export const SUN_STYLES = { line: 'Lijn', dots: 'Stippels', off: 'Uit' };

const SERIES = { key: 'series', label: 'Reeks', max: 32, optional: true, def: 'Your body, explained', help: 'Naam van de reeks, linksboven. Dezelfde op elke slide van een carrousel.' };
const COUNT  = { key: 'count',  label: 'Teller', max: 7, optional: true, def: '1 / 6', help: 'Rechtsboven, bv. 2 / 6.' };
const ITALIC = 'Zet het woord dat de lading draagt tussen *sterretjes*: dat wordt cursief.';

// Velden: max = harde tekenlimiet, def = voorbeeldtekst (volledig te overschrijven, in elke taal).
// photo = dit template gebruikt een foto; defaultPhoto = de foto waarmee het start.
export const TEMPLATES = {
  cover: {
    name: 'Cover', slug: 'cover', group: 'Carrousel',
    hint: 'Eerste slide: foto, kleurvlak en een vraag of stelling.',
    palettes: ['powder', 'water', 'dawn', 'night'],
    photo: true, defaultPhoto: 'assets/img/social-lach-handen.jpg', crop: { x: .5, y: .2 },
    fields: [
      SERIES, COUNT,
      { key: 'title', label: 'Titel', max: 70, multiline: true, def: 'Wat zijn de eerste signalen van *perimenopauze?*', help: ITALIC },
      { key: 'swipe', label: 'Swipe-tekst', max: 16, optional: true, def: 'Swipe', help: 'Linksonder, met een pijl.' },
    ],
  },
  explain: {
    sun: true,
    name: 'Uitleg', slug: 'uitleg', group: 'Carrousel',
    hint: 'Titel met een korte uitleg in lopende tekst.',
    palettes: ['dawn', 'powder', 'water', 'night'],
    photo: false,
    fields: [
      SERIES, { ...COUNT, def: '2 / 6' },
      { key: 'title', label: 'Titel', max: 50, multiline: true, def: 'Your cycle starts *changing*', help: ITALIC },
      { key: 'text', label: 'Tekst', max: 340, multiline: true, rows: 6,
        def: 'Cycle length can start varying by 7 days or more in early perimenopause.\n\nAs your ovaries gradually change their hormone production, oestrogen and progesterone levels begin to fluctuate. This can affect the timing and flow of your periods.',
        help: 'Laat een lege regel tussen twee alinea’s.' },
      { key: 'source', label: 'Bron', max: 90, optional: true, def: 'Bron: auteur, jaar', help: 'Vermeld altijd de studie bij een cijfer of claim.' },
    ],
  },
  list: {
    name: 'Lijst', slug: 'lijst', group: 'Carrousel',
    hint: 'Titel, korte inleiding en een genummerde lijst.',
    palettes: ['night', 'dawn', 'powder', 'water'],
    photo: false,
    fields: [
      SERIES, { ...COUNT, def: '3 / 6' },
      { key: 'title', label: 'Titel', max: 50, multiline: true, def: 'Your body may *feel different*', help: ITALIC },
      { key: 'intro', label: 'Inleiding', max: 120, optional: true, multiline: true, def: 'As oestrogen levels fluctuate, you may notice changes in places you didn’t expect.', help: 'Eén of twee zinnen.' },
      { key: 'items', label: 'Lijst', max: 240, multiline: true, rows: 5,
        def: 'Hot flushes and night sweats\nVaginal dryness\nBreast tenderness\nChanges in skin and hair\nBloating and digestive changes',
        help: 'Eén punt per regel, maximaal 5. De nummers komen er vanzelf bij.' },
    ],
  },
  myth: {
    name: 'Mythe & feit', slug: 'mythe-feit', group: 'Carrousel',
    hint: 'Een doorgestreepte mythe met het feit eronder.',
    palettes: ['powder', 'dawn', 'water', 'night'],
    photo: false,
    fields: [
      { ...SERIES, def: 'Myths vs. facts' }, { ...COUNT, def: '4 / 6' },
      { key: 'mythLabel', label: 'Label mythe', max: 16, def: 'Myth', help: 'Bv. Myth of Mythe.' },
      { key: 'myth', label: 'Mythe', max: 60, multiline: true, def: 'No hot flushes? Then it’s not perimenopause.', help: 'Wordt doorgestreept. Geen cursief: de streep is hier het accent.' },
      { key: 'factLabel', label: 'Label feit', max: 16, def: 'Fact', help: 'Bv. Fact of Feit.' },
      { key: 'fact', label: 'Feit', max: 160, multiline: true, def: 'Disrupted sleep, irritability, brain fog and joint aches can be part of it too. Many women don’t recognise them as hormonal.', help: 'Twee of drie zinnen.' },
      { key: 'source', label: 'Bron', max: 90, optional: true, def: 'Bron: onderzoek, jaar', help: 'Vermeld altijd de studie.' },
    ],
  },
  closer: {
    sun: true,
    name: 'Afsluiter', slug: 'afsluiter', group: 'Carrousel',
    hint: 'Laatste slide: één gedachte, een oproep en het logo.',
    palettes: ['dawn', 'powder', 'water', 'night'],
    photo: false,
    fields: [
      SERIES, { ...COUNT, def: '6 / 6' },
      { key: 'title', label: 'Titel', max: 60, multiline: true, def: 'It’s not just you. Your body is *adjusting*', help: ITALIC },
      { key: 'cta', label: 'Oproep', max: 60, optional: true, def: 'Save this post · More in our newsletter, link in bio', help: 'Wat moet de lezer nu doen?' },
    ],
  },
  ingredient: {
    name: 'Ingrediënt', slug: 'ingredient', group: 'Losse post',
    hint: 'Eén ingrediënt met dosis en wat het doet.',
    palettes: ['water', 'powder', 'dawn', 'night'],
    photo: true, defaultPhoto: 'assets/img/social-ingredienten.jpg', crop: { x: .5, y: .15 },
    fields: [
      { key: 'label', label: 'Bovenschrift', max: 24, optional: true, def: 'Key ingredient', help: 'Boven de naam.' },
      { key: 'name', label: 'Ingrediënt', max: 22, def: 'Vitamin B6', help: 'Naam van het ingrediënt.' },
      { key: 'dose', label: 'Dosis', max: 10, optional: true, def: '5 mg', help: 'Per dagdosis, zoals op de verpakking.' },
      { key: 'claims', label: 'Claims', max: 200, multiline: true, rows: 4,
        def: 'Contributes to the regulation of hormonal activity\nContributes to the reduction of tiredness and fatigue\nContributes to normal psychological function',
        help: 'Eén claim per regel, maximaal 4.' },
      { key: 'footer', label: 'Zit in', max: 48, optional: true, def: 'In: Perimenopause & Stress · Morning', help: 'In welk product en wanneer.' },
    ],
  },
  product: {
    name: 'Product', slug: 'product', group: 'Losse post',
    hint: 'Packshot met wanneer, waarvoor en wat erin zit.',
    palettes: ['dawn', 'powder', 'water', 'night'],
    photo: true, defaultPhoto: 'assets/img/social-slaap-pouch.jpg', crop: { x: .5, y: .5 },
    fields: [
      { key: 'label', label: 'Bovenschrift', max: 28, optional: true, def: 'Herstel & slaap', help: 'Productnaam of categorie.' },
      { key: 'title', label: 'Titel', max: 40, multiline: true, def: 'Rest, *every* night again', help: ITALIC + ' Kies een foto met lege ruimte bovenaan.' },
      { key: 'h1', label: 'Kolom 1: kop', max: 14, def: 'When', help: '' },
      { key: 't1', label: 'Kolom 1: tekst', max: 40, multiline: true, def: 'Evening, 1 scoop', help: '' },
      { key: 'h2', label: 'Kolom 2: kop', max: 14, def: 'For', help: '' },
      { key: 't2', label: 'Kolom 2: tekst', max: 40, multiline: true, def: 'Falling asleep and deeper recovery', help: '' },
      { key: 'h3', label: 'Kolom 3: kop', max: 14, def: 'Ingredients', help: '' },
      { key: 't3', label: 'Kolom 3: tekst', max: 40, multiline: true, def: 'Glycine, magnesium, tart cherry', help: 'Maximaal drie regels per kolom.' },
    ],
  },
  hero: {
    movableTitle: true, photoShrink: true,
    name: 'Beeld + titel', slug: 'beeld-titel', group: 'Losse post',
    hint: 'Een sterke foto met een titel, zonder kleurvlak.',
    palettes: ['dawn'],
    photo: true, defaultPhoto: 'assets/img/social-focus-hand.jpg', crop: { x: .5, y: .5 },
    fields: [
      { key: 'label', label: 'Bovenschrift', max: 28, optional: true, def: 'Stress & brain fog', help: 'Productnaam of thema.' },
      { key: 'title', label: 'Titel', max: 50, multiline: true, def: '*Focus,* in de palm van je hand', help: ITALIC + ' Sleep de titel in het voorbeeld naar een rustige plek in de foto.' },
    ],
  },
};

export function defaultText(tpl) {
  return Object.fromEntries(TEMPLATES[tpl].fields.map(f => [f.key, f.def]));
}

/* ---------- Lettertypes ---------- */

const LARKEN = (s, it) => `${it ? 'italic ' : ''}400 ${s}px larken, Georgia, serif`;
const DEG = w => (s, it) => `${it ? 'italic ' : ''}${w} ${s}px degular-variable, Arial, sans-serif`;

export async function loadFonts() {
  const specs = ['400 100px larken', 'italic 400 100px larken', '400 40px degular-variable', '500 40px degular-variable', '600 40px degular-variable'];
  try {
    const res = await Promise.all(specs.map(s => document.fonts.load(s)));
    return { larken: res[0].length > 0, degular: res[2].length > 0 };
  } catch (e) {
    return { larken: false, degular: false };
  }
}

/* ---------- Tekst: opmaak, afbreken, passend maken ---------- */

// *woorden* worden cursief. Resultaat: alinea's → woorden → stukjes {t, it}.
function parseRich(text, upper) {
  let it = false;
  return String(text || '').split('\n').map(p => {
    const words = []; let cur = []; let buf = '';
    const flush = () => { if (buf) { cur.push({ t: upper ? buf.toLocaleUpperCase() : buf, it }); buf = ''; } };
    for (const ch of p) {
      if (ch === '*') { flush(); it = !it; }
      else if (ch === ' ' || ch === '\t') { flush(); if (cur.length) { words.push(cur); cur = []; } }
      else buf += ch;
    }
    flush(); if (cur.length) words.push(cur);
    return words;
  });
}

function layout(ctx, paras, font, size, maxW) {
  ctx.font = font(size, false);
  const space = ctx.measureText(' ').width;
  const lines = [];
  for (const words of paras) {
    let line = { runs: [], w: 0 };
    for (const word of words) {
      const runs = word.map(r => { ctx.font = font(size, r.it); return { ...r, w: ctx.measureText(r.t).width }; });
      const ww = runs.reduce((a, r) => a + r.w, 0);
      if (line.runs.length && line.w + space + ww > maxW) { lines.push(line); line = { runs: [], w: 0 }; }
      if (line.runs.length) { line.runs.push({ t: ' ', it: false, w: space }); line.w += space; }
      line.runs.push(...runs); line.w += ww;
    }
    lines.push(line);
  }
  return lines;
}

const blockH = (n, s, lh) => n ? (n - 1) * s * lh + s : 0;

// Kiest de grootste lettergrootte tussen max en min waarbij de tekst past. overflow = past zelfs op min niet.
function fit(ctx, text, o) {
  const paras = parseRich(text, o.upper);
  for (let s = o.max; ; s -= 2) {
    const lines = layout(ctx, paras, o.font, s, o.maxW);
    const h = blockH(lines.length, s, o.lh);
    // Geen regel met alleen een kort woordje ("A", "of") als het kleiner wel mooi past
    const lonely = lines.length > 1 && lines.some(l => l.runs.length === 1 && l.runs[0].t.length <= 3);
    const ok = h <= o.maxH && lines.every(l => l.w <= o.maxW + .5) && (!o.maxLines || lines.length <= o.maxLines) && (!lonely || s - 2 < o.min);
    if (ok || s - 2 < o.min) return { ...o, size: s, lines, h, overflow: !ok };
  }
}

function draw(ctx, f, x, y, align, color) {
  ctx.fillStyle = color;
  ctx.textBaseline = 'alphabetic';
  f.lines.forEach((l, i) => {
    let lx = align === 'center' ? x - l.w / 2 : align === 'right' ? x - l.w : x;
    const by = y + i * f.size * f.lh + f.size * .78;
    for (const r of l.runs) { ctx.font = f.font(f.size, r.it); ctx.fillText(r.t, lx, by); lx += r.w; }
  });
}

const has = v => String(v || '').replace(/\*/g, '').trim().length > 0;

function eyebrow(ctx, text, maxW) {
  return fit(ctx, text, { font: DEG(600), max: 24, min: 18, lh: 1.2, maxW, maxH: 40, maxLines: 1, upper: true });
}

/* ---------- Dageraad symbool en logo ---------- */

const SUN_W = 1472.49, SUN_H = 755.5;
const SUN_PATHS = ["M962.26,755.5c0-60.37-23.51-117.12-66.2-159.81-42.69-42.69-99.44-66.2-159.81-66.2-60.37,0-117.12,23.51-159.81,66.2-42.69,42.69-66.2,99.44-66.2,159.81","M0,755.5c0-99.280,19.500-195.730,57.960-286.660,37.1-87.71,90.15-166.420,157.680-233.950,67.540-67.530,146.250-120.590,233.950-157.680,90.930-38.460,187.380-57.960,286.660-57.960s195.730,19.500,286.660,57.960c87.710,37.1,166.420,90.150,233.950,157.680,67.530,67.540,120.590,146.250,157.680,233.950,38.460,90.930,57.960,187.380,57.960,286.660","M1047.3,755.5c0-83.08-32.36-161.2-91.11-219.95-58.75-58.75-136.86-91.1-219.95-91.1-83.08,0-161.2,32.36-219.95,91.1-58.75,58.75-91.1,136.86-91.1,219.95","M85.04,755.5c0-87.84,17.24-173.14,51.24-253.53,32.81-77.57,79.74-147.19,139.49-206.94,59.75-59.75,129.38-106.68,206.94-139.49,80.39-34,165.69-51.25,253.53-51.25,87.84,0,173.14,17.24,253.530,51.24,77.570,32.81,147.190,79.74,206.940,139.49,59.750,59.75,106.680,129.38,139.490,206.94,34,80.39,51.240,165.69,51.240,253.53","M170.08,755.5c0-76.39,14.98-150.55,44.53-220.4,28.52-67.43,69.33-127.97,121.3-179.94,51.97-51.97,112.51-92.78,179.94-121.3,69.86-29.55,144.01-44.53,220.4-44.53,76.39,0,150.55,14.98,220.4,44.53,67.43,28.52,127.97,69.33,179.94,121.3,51.97,51.970,92.780,112.510,121.300,179.940,29.550,69.860,44.530,144.010,44.530,220.400","M1132.33,755.5c0-105.8-41.2-205.27-116.01-280.08-74.81-74.81-174.28-116.01-280.08-116.01s-205.27,41.2-280.08,116.01c-74.81,74.81-116.01,174.28-116.01,280.08","M1217.37,755.5c0-265.72-215.41-481.13-481.13-481.13s-481.13,215.41-481.13,481.13"];
let sunCache = null;

function drawSun(ctx, cx, bottom, width, color, style, alpha) {
  if (style === 'off') return;
  sunCache ||= SUN_PATHS.map(d => new Path2D(d));
  const s = width / SUN_W;
  ctx.save();
  ctx.translate(cx - width / 2, bottom - SUN_H * s);
  ctx.scale(s, s);
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  if (style === 'dots') { ctx.lineCap = 'round'; ctx.lineWidth = 5 / s; ctx.setLineDash([0, 15 / s]); }
  else ctx.lineWidth = 2 / s;
  sunCache.forEach(p => ctx.stroke(p));
  ctx.restore();
}

// Concentrische halve cirkels op gelijke afstand, zoals in het symbool, maar vrij te schalen:
// r0 = straal van de kleinste cirkel, step = afstand tussen de bogen, n = aantal bogen.
function drawArcs(ctx, cx, cy, r0, step, n, color, style, alpha) {
  if (style === 'off') return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  if (style === 'dots') { ctx.lineCap = 'round'; ctx.lineWidth = 5; ctx.setLineDash([0, 15]); }
  else ctx.lineWidth = 2;
  for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(cx, cy, r0 + i * step, Math.PI, 2 * Math.PI); ctx.stroke(); }
  ctx.restore();
}

const LOGO_RATIO = 41 / 110;
function drawLogo(ctx, img, x, y, w) {
  if (img && img.complete && img.naturalWidth) ctx.drawImage(img, x, y, w, w * LOGO_RATIO);
}

/* ---------- Templates ---------- */

function frame(fmt) {
  return { x: MARGIN, r: fmt.w - MARGIN, w: fmt.w - 2 * MARGIN, top: fmt.pad.top, bottom: fmt.h - fmt.pad.bottom };
}

const PANEL_R = 150;     // afgeronde hoek linksboven van de kleurvlakken
const LOGO_W = 150;      // logo in de hoek
const lines = v => String(v || '').split('\n').map(s => s.trim()).filter(Boolean);

function hline(ctx, x1, x2, y, color, alpha, w = 2) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke(); ctx.restore();
}

// Reeks linksboven, teller rechtsboven
function header(ctx, b, t, color, warn, y = b.top) {
  const cw = has(t.count) ? 150 : 0;
  if (has(t.series)) { const f = eyebrow(ctx, t.series, b.w - cw - 40); draw(ctx, f, b.x, y, 'left', color); if (f.overflow) warn('series'); }
  if (has(t.count)) { const f = eyebrow(ctx, t.count, cw); draw(ctx, f, b.r, y, 'right', color); if (f.overflow) warn('count'); }
}

// Foto die een vlak vult (cover-uitsnede), met verschuiven en schalen.
// shrink: de foto mag kleiner dan het vlak; de rest krijgt de kleur van de fotorand.
function drawPhoto(ctx, img, p, area, warn, shrink = false) {
  if (img && img.complete && img.naturalWidth) {
    const zoom = Math.max(shrink ? .5 : 1, p.zoom || 1);
    const sc = Math.max(area.w / img.naturalWidth, area.h / img.naturalHeight) * zoom;
    const dw = img.naturalWidth * sc, dh = img.naturalHeight * sc;
    const dx = area.x + (area.w - dw) * (p.x ?? .5), dy = area.y + (area.h - dh) * (p.y ?? .5);
    ctx.save(); ctx.beginPath(); ctx.rect(area.x, area.y, area.w, area.h); ctx.clip();
    if (dw < area.w || dh < area.h) { ctx.fillStyle = edgeColor(img); ctx.fillRect(area.x, area.y, area.w, area.h); }
    ctx.drawImage(img, dx, dy, dw, dh); ctx.restore();
    if (sc > 1.4) warn('lowres');
    return { area, dw, dh };
  }
  ctx.fillStyle = COLORS.dawn; ctx.fillRect(area.x, area.y, area.w, area.h);
  warn('nophoto');
  return { area };
}

// Gemiddelde kleur van de rand van een foto (bv. de muur achter een packshot)
const edgeCache = new WeakMap();
function edgeColor(img) {
  if (edgeCache.has(img)) return edgeCache.get(img);
  let col = COLORS.dawn;
  try {
    const n = 24, c = document.createElement('canvas'); c.width = c.height = n;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, n, n);
    const d = x.getImageData(0, 0, n, n).data; let r = 0, g = 0, b = 0, k = 0;
    // Bovenrand en bovenste helft van de zijkanten: meestal de muur of achtergrond
    for (let i = 0; i < n; i++) for (const [px, py] of [[i, 0], [i, 1], ...(i < n / 2 ? [[0, i], [n - 1, i]] : [])]) {
      const o = (py * n + px) * 4; r += d[o]; g += d[o + 1]; b += d[o + 2]; k++;
    }
    col = `rgb(${r / k | 0},${g / k | 0},${b / k | 0})`;
  } catch (e) { /* bv. foto van een ander domein */ }
  edgeCache.set(img, col);
  return col;
}

// Tekst op een foto: Night Watch op lichte foto's, wit op donkere. Meet de helderheid onder de tekst.
function inkOn(ctx, x, y, w, h) {
  try {
    const d = ctx.getImageData(Math.max(0, x | 0), Math.max(0, y | 0), Math.max(1, w | 0), Math.max(1, h | 0)).data;
    let sum = 0, n = 0;
    for (let i = 0; i < d.length; i += 16) { sum += .2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2]; n++; }
    return sum / n / 255 < .5 ? COLORS.white : COLORS.night;
  } catch (e) { return COLORS.night; }
}

// Kleurvlak van top tot onderrand, afgeronde hoek linksboven
function panel(ctx, W, H, top, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, H); ctx.lineTo(0, top + PANEL_R); ctx.arcTo(0, top, PANEL_R, top, PANEL_R);
  ctx.lineTo(W, top); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
}

// Logo rechtsonder, onderkant op de marge; geeft de bovenkant terug
function cornerLogo(ctx, a, pal, b) {
  const lh = LOGO_W * LOGO_RATIO;
  drawLogo(ctx, a.logo?.[pal.logo], b.r - LOGO_W, b.bottom - lh, LOGO_W);
  return b.bottom - lh;
}

// Klein label (bovenschrift) met de onderkant op y
function eyebrowAt(ctx, text, x, bottom, maxW, color, warn, key, align = 'left') {
  const f = eyebrow(ctx, text, maxW);
  draw(ctx, f, x, bottom - f.size * .78, align, color);
  if (f.overflow) warn(key);
  return f;
}

function source(ctx, t, b, pal, warn, maxW = b.w) {
  if (!has(t.source)) return b.bottom;
  const f = fit(ctx, t.source, { font: DEG(400), max: 24, min: 20, lh: 1.3, maxW, maxH: 70, maxLines: 2 });
  if (f.overflow) warn('source');
  const top = b.bottom - f.h + f.size * .22;
  draw(ctx, f, b.x, top, 'left', pal.fg);
  return top;
}

/* 1 · Cover: foto boven, kleurvlak met titel, swipe en logo */
function cover(ctx, s, a, fmt, pal, warn) {
  const { w: W, h: H } = fmt, b = frame(fmt), t = s.text;
  const logoTop = b.bottom - LOGO_W * LOGO_RATIO;
  const titleBottom = logoTop - (fmt.story ? 110 : 96);
  const maxTop = fmt.story ? 1060 : 760;   // het kleurvlak neemt nooit meer dan de onderste helft in
  const ti = fit(ctx, t.title, { font: LARKEN, max: fmt.story ? 104 : 94, min: 54, lh: 1, maxW: b.w * .94, maxH: titleBottom - maxTop - 10, upper: true });
  if (ti.overflow) warn('title');
  const titleTop = titleBottom - ti.h;
  const top = titleTop - (fmt.story ? 130 : 118);

  ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, W, H);
  const info = drawPhoto(ctx, a.photo, s.photo, { x: 0, y: 0, w: W, h: top + PANEL_R }, warn);
  const ink = inkOn(ctx, b.x, b.top, b.w, 30);
  header(ctx, b, t, ink, warn);
  panel(ctx, W, H, top, pal.bg);

  draw(ctx, ti, b.x, titleTop, 'left', pal.fg);
  cornerLogo(ctx, a, pal, b);
  if (has(t.swipe)) {
    const f = eyebrowAt(ctx, t.swipe, b.x, b.bottom - 6, 300, pal.fg, warn, 'swipe');
    const x = b.x + f.lines[0].w + 16, y = b.bottom - 6 - f.size * .36;
    ctx.save(); ctx.strokeStyle = pal.fg; ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 50, y); ctx.moveTo(x + 39, y - 11); ctx.lineTo(x + 50, y); ctx.lineTo(x + 39, y + 11); ctx.stroke();
    ctx.restore();
  }
  return info;
}

/* 2 · Uitleg: titel, lopende tekst en bron, bogen rechtsonder */
function explain(ctx, s, a, fmt, pal, warn) {
  const { w: W, h: H } = fmt, b = frame(fmt), t = s.text;
  ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, W, H);
  // Volle cirkels rond een punt rechtsonder, zoals de dageraad die opkomt
  if (s.sun !== 'off') {
    const cx = W - 120, cy = H - 120;
    ctx.save(); ctx.strokeStyle = pal.line; ctx.globalAlpha = pal.arc;
    if (s.sun === 'dots') { ctx.lineCap = 'round'; ctx.lineWidth = 5; ctx.setLineDash([0, 15]); } else ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(cx, cy, 373 + i * 161, 0, 2 * Math.PI); ctx.stroke(); }
    ctx.restore();
  }
  header(ctx, b, t, pal.fg, warn);
  const srcTop = source(ctx, t, b, pal, warn, b.w * .7);

  const top = b.top + (fmt.story ? 200 : 180);
  const ti = fit(ctx, t.title, { font: LARKEN, max: 106, min: 60, lh: 1, maxW: b.w, maxH: 340, upper: true });
  if (ti.overflow) warn('title');
  draw(ctx, ti, b.x, top, 'left', pal.fg);
  const ty = top + ti.h + 80;
  const tx = fit(ctx, t.text, { font: DEG(400), max: 33, min: 26, lh: 1.42, maxW: b.w * .76, maxH: srcTop - 60 - ty });
  if (tx.overflow) warn('text');
  draw(ctx, tx, b.x, ty, 'left', pal.fg);
}

/* 3 · Lijst: titel, inleiding, genummerde lijst tegen de onderrand */
function list(ctx, s, a, fmt, pal, warn) {
  const { w: W, h: H } = fmt, b = frame(fmt), t = s.text;
  ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, W, H);
  header(ctx, b, t, pal.fg, warn);

  const items = lines(t.items);
  if (items.length > 5 || !items.length) warn('items');
  const shown = items.slice(0, 5);
  const row = fmt.story ? 124 : 111;
  const listTop = b.bottom - row * shown.length;

  const top = b.top + (fmt.story ? 170 : 140);
  const ti = fit(ctx, t.title, { font: LARKEN, max: 104, min: 60, lh: 1, maxW: b.w, maxH: 230, upper: true });
  if (ti.overflow) warn('title');
  draw(ctx, ti, b.x, top, 'left', pal.fg);
  if (has(t.intro)) {
    const iy = top + ti.h + 66;
    const f = fit(ctx, t.intro, { font: DEG(400), max: 31, min: 24, lh: 1.42, maxW: b.w * .74, maxH: Math.max(40, listTop - 70 - iy), maxLines: 3 });
    if (f.overflow || iy + f.h > listTop - 50) warn('intro');
    draw(ctx, f, b.x, iy, 'left', pal.fg);
  }

  hline(ctx, b.x, b.r, listTop, pal.line, pal.rule);
  shown.forEach((item, i) => {
    const y = listTop + i * row;
    const num = fit(ctx, String(i + 1).padStart(2, '0'), { font: LARKEN, max: 46, min: 46, lh: 1, maxW: 120, maxH: 60 });
    const tx = fit(ctx, item, { font: DEG(400), max: 34, min: 24, lh: 1.2, maxW: b.w - 120, maxH: 44, maxLines: 1 });
    if (tx.overflow) warn('items');
    const base = y + row / 2 + 14;                      // gedeelde basislijn
    draw(ctx, num, b.x, base - num.size * .78, 'left', pal.fg);
    draw(ctx, tx, b.x + 120, base - tx.size * .78 + 2, 'left', pal.fg);
    hline(ctx, b.x, b.r, y + row, pal.line, pal.rule);
  });
}

/* 4 · Mythe & feit */
function myth(ctx, s, a, fmt, pal, warn) {
  const { w: W, h: H } = fmt, b = frame(fmt), t = s.text;
  ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, W, H);
  header(ctx, b, t, pal.fg, warn);
  const srcTop = source(ctx, t, b, pal, warn);

  let y = b.top + (fmt.story ? 220 : 180);
  const ml = eyebrow(ctx, t.mythLabel, b.w); draw(ctx, ml, b.x, y, 'left', pal.fg);
  y += 54;
  // Geen cursief in de mythe: de doorhaling is het accent
  const my = fit(ctx, String(t.myth || '').replace(/\*/g, ''), { font: LARKEN, max: 92, min: 54, lh: 1, maxW: b.w * .86, maxH: 300, upper: true });
  if (my.overflow) warn('myth');
  draw(ctx, my, b.x, y, 'left', pal.fg);
  const strikeW = Math.max(...my.lines.map(l => l.w)) + 54;
  my.lines.forEach((l, i) => {
    const base = y + i * my.size * my.lh + my.size * .78;
    hline(ctx, b.x - 18, Math.min(b.r, b.x + strikeW), base - my.size * .37, pal.line, pal.rule * 1.1, 3);
  });
  y += my.h + 90;
  hline(ctx, b.x, b.r, y, pal.line, 1, 2);
  y += 52;
  const fl = eyebrow(ctx, t.factLabel, b.w); draw(ctx, fl, b.x, y, 'left', pal.fg);
  y += 58;
  const fa = fit(ctx, t.fact, { font: DEG(400), max: 38, min: 28, lh: 1.4, maxW: b.w * .9, maxH: srcTop - 50 - y });
  if (fa.overflow) warn('fact');
  draw(ctx, fa, b.x, y, 'left', pal.fg);
}

/* 5 · Afsluiter: gecentreerde gedachte, oproep, logo in de bogen */
function closer(ctx, s, a, fmt, pal, warn) {
  const { w: W, h: H } = fmt, b = frame(fmt), t = s.text;
  ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, W, H);
  const r0 = fmt.story ? 420 : 345;
  drawArcs(ctx, W / 2, H, r0, 100, 9, pal.line, s.sun, pal.arc);
  header(ctx, b, t, pal.fg, warn);

  const lw = 220, lh = lw * LOGO_RATIO;
  drawLogo(ctx, a.logo?.[pal.logo], W / 2 - lw / 2, Math.min(H - r0 * .5, b.bottom - 24) - lh / 2, lw);
  let bottom = H - r0 - 26;
  if (has(t.cta)) {
    const f = fit(ctx, t.cta, { font: DEG(400), max: 31, min: 24, lh: 1.3, maxW: b.w, maxH: 90, maxLines: 2 });
    if (f.overflow) warn('cta');
    draw(ctx, f, W / 2, bottom - f.h, 'center', pal.fg);
    bottom -= f.h;
  }
  const top = b.top + 110, area = bottom - 110 - top;
  const ti = fit(ctx, t.title, { font: LARKEN, max: fmt.story ? 150 : 136, min: 64, lh: 1, maxW: b.w, maxH: area, upper: true });
  if (ti.overflow) warn('title');
  draw(ctx, ti, W / 2, top + (area - ti.h) / 2, 'center', pal.fg);
}

/* 6 · Ingrediënt: foto boven, kleurvlak met naam, dosis, claims */
function ingredient(ctx, s, a, fmt, pal, warn) {
  const { w: W, h: H } = fmt, b = frame(fmt), t = s.text;
  const claims = lines(t.claims);
  if (claims.length > 4 || !claims.length) warn('claims');
  const shown = claims.slice(0, 4), row = 80;

  const logoTop = b.bottom - LOGO_W * LOGO_RATIO;
  const rulesBottom = logoTop - 88;
  const rulesTop = rulesBottom - row * shown.length;
  const base = rulesTop - 72;                          // basislijn van naam en dosis
  const nm = fit(ctx, t.name, { font: LARKEN, max: 104, min: 56, lh: 1, maxW: b.w - (has(t.dose) ? 230 : 0), maxH: 110, maxLines: 1, upper: true });
  if (nm.overflow) warn('name');
  const nameTop = base - nm.size * .78;
  const labelBottom = nameTop - 52;
  const top = labelBottom - (has(t.label) ? 116 : 60);

  ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, W, H);
  const info = drawPhoto(ctx, a.photo, s.photo, { x: 0, y: 0, w: W, h: top + PANEL_R }, warn);
  panel(ctx, W, H, top, pal.bg);

  if (has(t.label)) eyebrowAt(ctx, t.label, b.x, labelBottom, b.w, pal.fg, warn, 'label');
  draw(ctx, nm, b.x, nameTop, 'left', pal.fg);
  if (has(t.dose)) {
    const d = fit(ctx, t.dose, { font: LARKEN, max: 62, min: 40, lh: 1, maxW: 210, maxH: 70, maxLines: 1 });
    if (d.overflow) warn('dose');
    draw(ctx, d, b.r, base - d.size * .78, 'right', pal.fg);
  }
  hline(ctx, b.x, b.r, rulesTop, pal.line, pal.rule);
  shown.forEach((c, i) => {
    const y = rulesTop + i * row;
    const f = fit(ctx, c, { font: DEG(400), max: 30, min: 22, lh: 1.2, maxW: b.w, maxH: 40, maxLines: 1 });
    if (f.overflow) warn('claims');
    draw(ctx, f, b.x, y + row / 2 + 11 - f.size * .78, 'left', pal.fg);
    hline(ctx, b.x, b.r, y + row, pal.line, pal.rule);
  });
  cornerLogo(ctx, a, pal, b);
  if (has(t.footer)) eyebrowAt(ctx, t.footer, b.x, b.bottom - 6, b.w - LOGO_W - 40, pal.fg, warn, 'footer');
  return info;
}

/* 7 · Product: packshot over de hele post, kleurvlak met drie kolommen */
function product(ctx, s, a, fmt, pal, warn) {
  const { w: W, h: H } = fmt, b = frame(fmt), t = s.text;
  const top = b.bottom - 294;
  ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, W, H);
  const info = drawPhoto(ctx, a.photo, s.photo, { x: 0, y: 0, w: W, h: top + PANEL_R }, warn);

  const ink = inkOn(ctx, b.x, b.top, b.w * .8, 200);
  if (has(t.label)) { const f = eyebrow(ctx, t.label, b.w); draw(ctx, f, b.x, b.top, 'left', ink); if (f.overflow) warn('label'); }
  const ti = fit(ctx, t.title, { font: LARKEN, max: 78, min: 48, lh: 1, maxW: b.w, maxH: 170, maxLines: 2, upper: true });
  if (ti.overflow) warn('title');
  draw(ctx, ti, b.x, b.top + 66, 'left', ink);

  panel(ctx, W, H, top, pal.bg);
  const gap = 20, cw = (b.w - 2 * gap) / 3;
  [1, 2, 3].forEach((n, i) => {
    const x = b.x + i * (cw + gap);
    if (has(t['h' + n])) { const f = eyebrow(ctx, t['h' + n], cw); draw(ctx, f, x, top + 86, 'left', pal.fg); if (f.overflow) warn('h' + n); }
    if (has(t['t' + n])) {
      const f = fit(ctx, t['t' + n], { font: DEG(400), max: 32, min: 24, lh: 1.35, maxW: cw - 10, maxH: b.bottom - (top + 140), maxLines: 3 });
      if (f.overflow) warn('t' + n);
      draw(ctx, f, x, top + 138, 'left', pal.fg);
    }
  });
  return info;
}

/* 8 · Beeld + titel: foto over de hele post, titel en bovenschrift vrij te plaatsen
   s.title = { x, y, scale, lx, ly }: posities van 0 (links/boven) tot 1 (rechts/onder) binnen de marges.
   lx/ly = null: het bovenschrift staat vast boven de titel. */
function hero(ctx, s, a, fmt, pal, warn) {
  const { w: W, h: H } = fmt, b = frame(fmt), t = s.text;
  const info = drawPhoto(ctx, a.photo, s.photo, { x: 0, y: 0, w: W, h: H }, warn, true);
  const pos = { x: 0, y: 0, scale: 1, lx: null, ly: null, ...(s.title || {}) };
  const sc = Math.min(1.8, Math.max(.5, pos.scale));
  const c01 = v => Math.min(1, Math.max(0, v));
  const base = fmt.story ? 116 : 104;
  const ti = fit(ctx, t.title, { font: LARKEN, max: Math.round(base * sc), min: Math.round(40 * Math.min(1, sc)), lh: 1, maxW: b.w * Math.min(1, .72 * Math.max(1, sc)), maxH: (b.bottom - b.top) * .8, upper: true });
  if (ti.overflow) warn('title');
  const lb = has(t.label) ? eyebrow(ctx, t.label, b.w) : null;
  if (lb?.overflow) warn('label');
  const lw = lb ? lb.lines[0].w : 0, lh = lb ? lb.h : 0;
  const tw = ti.lines.length ? Math.max(...ti.lines.map(l => l.w)) : 0;
  const attached = !lb || pos.lx === null || pos.ly === null;
  const gap = Math.round(56 * Math.max(.7, sc));

  // Titel (met bovenschrift als het eraan vast zit)
  const bw = attached ? Math.max(tw, lw) : tw;
  const bh = attached && lb ? lh + gap + ti.h : ti.h;
  const freeX = Math.max(0, b.w - bw), freeY = Math.max(0, b.bottom - b.top - bh);
  const x = b.x + freeX * c01(pos.x), y = b.top + freeY * c01(pos.y);
  const ty = attached && lb ? y + lh + gap : y;

  // Bovenschrift
  let label = null;
  if (lb) {
    const lfX = Math.max(0, b.w - lw), lfY = Math.max(0, b.bottom - b.top - lh);
    const lx = attached ? x : b.x + lfX * c01(pos.lx), ly = attached ? y : b.top + lfY * c01(pos.ly);
    label = { x: lx, y: ly, w: lw, h: lh, freeX: lfX, freeY: lfY, minX: b.x, minY: b.top };
    const lInk = inkOn(ctx, lx, ly, Math.max(40, lw), Math.max(20, lh));
    draw(ctx, lb, lx, ly, 'left', lInk);
  }
  const ink = inkOn(ctx, x, ty, Math.max(40, tw), Math.max(40, ti.h));
  draw(ctx, ti, x, ty, 'left', ink);
  return { ...info, title: { x, y: ty, w: tw, h: ti.h, freeX, freeY, minX: b.x, minY: b.top, spanW: b.w, spanH: b.bottom - b.top, label } };
}

const RENDERERS = { cover, explain, list, myth, closer, ingredient, product, hero };

function guides(ctx, fmt) {
  const b = frame(fmt), { w: W, h: H } = fmt;
  ctx.save();
  if (fmt.story) {
    ctx.fillStyle = 'rgba(33,50,64,.35)';
    ctx.fillRect(0, 0, W, STORY_UI.top);
    ctx.fillRect(0, H - STORY_UI.bottom, W, STORY_UI.bottom);
    ctx.fillStyle = '#fff'; ctx.font = DEG(600)(26); ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    ctx.fillText('INSTAGRAM-INTERFACE', W / 2, STORY_UI.top / 2);
    ctx.fillText('INSTAGRAM-INTERFACE', W / 2, H - STORY_UI.bottom / 2);
  }
  ctx.setLineDash([14, 10]); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(200,40,90,.85)';
  ctx.strokeRect(b.x, b.top, b.w, b.bottom - b.top);
  ctx.restore();
}

/**
 * Tekent een ontwerp. state = { template, format, palette, sun, text, photo:{x,y,zoom}, title:{x,y,scale} }
 * assets = { logo: { night: Image, white: Image }, photo: Image|null }
 * Geeft { warnings: [{type, field}], photo: {area, dw, dh} } terug.
 */
export function render(ctx, state, assets, opts = {}) {
  const fmt = FORMATS[state.format] || FORMATS.feed;
  const tpl = TEMPLATES[state.template] ? state.template : 'cover';
  const pal = PALETTES[state.palette] || PALETTES[TEMPLATES[tpl].palettes[0]];
  const warnings = [];
  const warn = field => { if (!warnings.some(w => (w.field || w.type) === field)) warnings.push(['lowres', 'nophoto'].includes(field) ? { type: field } : { type: 'overflow', field }); };
  ctx.save();
  ctx.clearRect(0, 0, fmt.w, fmt.h);
  const crop = TEMPLATES[tpl].crop || {};
  const s = { ...state, text: { ...defaultText(tpl), ...state.text }, photo: { x: crop.x ?? .5, y: crop.y ?? .5, zoom: 1, ...(state.photo || {}) } };
  const info = RENDERERS[tpl](ctx, s, assets, fmt, pal, warn) || {};
  ctx.restore();
  if (opts.guides) guides(ctx, fmt);
  return { warnings, photo: info.dw ? info : null, title: info.title || null };
}
