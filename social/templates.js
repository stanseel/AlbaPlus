// Alba+ social media templates — gedeelde tekenlogica voor de editor (social/) en hoofdstuk 11 van de gids.
// Alles wordt op een <canvas> getekend op ware grootte, zodat de PNG-export exact overeenkomt met het voorbeeld.

export const COLORS = { powder: '#e6cddf', water: '#9fbed0', dawn: '#f2debf', night: '#213240', white: '#ffffff' };

export const FORMATS = {
  feed:  { label: 'Feed',  sub: '4:5 · 1080 × 1350 px',  w: 1080, h: 1350, pad: { top: 96,  bottom: 96 }, story: false },
  story: { label: 'Story', sub: '9:16 · 1080 × 1920 px', w: 1080, h: 1920, pad: { top: 250, bottom: 250 }, story: true },
};
export const MARGIN = 96;
// Zones die Instagram in stories bedekt met de eigen interface (accountnaam bovenaan, antwoordveld onderaan).
// Tekst en logo blijven erbuiten; achtergrond, foto en dageraad symbool lopen er wel door.
export const STORY_UI = { top: 220, bottom: 220 };

export const PALETTES = {
  powder: { name: 'Muted Powder', bg: COLORS.powder, fg: COLORS.night, line: COLORS.night, lineAlpha: .45, logo: 'night' },
  water:  { name: 'Salt Water',   bg: COLORS.water,  fg: COLORS.night, line: COLORS.night, lineAlpha: .45, logo: 'night' },
  dawn:   { name: 'Dawn Light',   bg: COLORS.dawn,   fg: COLORS.night, line: COLORS.night, lineAlpha: .45, logo: 'night' },
  night:  { name: 'Night Watch',  bg: COLORS.night,  fg: COLORS.white, line: COLORS.dawn,  lineAlpha: .6,  logo: 'white' },
};

export const SUN_STYLES = { line: 'Lijn', dots: 'Stippels', off: 'Uit' };

// Velden: max = harde tekenlimiet, def = voorbeeldtekst (volledig te overschrijven, in elke taal).
export const TEMPLATES = {
  quote: {
    name: 'Quote', slug: 'quote',
    hint: 'Een uitspraak of gedachte, groot in Larken.',
    palettes: ['powder', 'dawn', 'water', 'night'],
    photo: false,
    fields: [
      { key: 'label',   label: 'Bovenschrift', max: 32,  optional: true, def: 'First light', help: 'Kort thema, linksboven.' },
      { key: 'tagline', label: 'Tagline',      max: 32,  optional: true, def: 'Science that moves with you', help: 'Rechtsboven.' },
      { key: 'quote',   label: 'Quote',        max: 140, multiline: true, def: 'A transition, *not a decline.*', help: 'Woorden tussen *sterretjes* worden cursief. Enter = nieuwe regel.' },
      { key: 'source',  label: 'Naam of bron', max: 48,  optional: true, def: '', help: 'Onder de quote.' },
    ],
  },
  photo: {
    name: 'Beeld + titel', slug: 'beeld-titel',
    hint: 'Een foto met een kleurvlak en korte titel.',
    palettes: ['dawn', 'powder', 'water', 'night'],
    photo: true,
    defaultPhoto: 'assets/img/beeldtaal-lach-liggend.jpg',
    fields: [
      { key: 'label', label: 'Bovenschrift', max: 32,  optional: true, def: 'Made for her rhythm', help: 'Kort thema boven de titel.' },
      { key: 'title', label: 'Titel',        max: 60,  multiline: true, def: 'Every morning, *again.*', help: 'Woorden tussen *sterretjes* worden cursief.' },
      { key: 'text',  label: 'Tekst',        max: 120, optional: true, multiline: true, def: 'Support for energy, focus and sleep, through every phase.', help: 'Eén of twee korte zinnen.' },
    ],
  },
  evidence: {
    name: 'Evidence', slug: 'evidence',
    hint: 'Eén feit of cijfer, altijd met bron.',
    palettes: ['water', 'powder', 'dawn', 'night'],
    photo: false,
    fields: [
      { key: 'label',     label: 'Bovenschrift', max: 32,  optional: true, def: 'Evidence based', help: 'Linksboven.' },
      { key: 'tagline',   label: 'Tagline',      max: 32,  optional: true, def: 'Science that moves with you', help: 'Rechtsboven.' },
      { key: 'stat',      label: 'Cijfer',       max: 10,  def: '3 in 4', help: 'Kort: een getal of percentage.' },
      { key: 'statement', label: 'Uitleg',       max: 110, multiline: true, def: 'women notice changes in energy and focus during perimenopause.', help: 'Wat betekent het cijfer?' },
      { key: 'source',    label: 'Bron',         max: 90,  optional: true, def: 'Source: always name the study (author, year).', help: 'Vermeld altijd de studie bij een cijfer of claim.' },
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
  return fit(ctx, text, { font: DEG(600), max: 28, min: 20, lh: 1.2, maxW, maxH: 40, maxLines: 1, upper: true });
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

function header(ctx, b, pal, text, warn) {
  const half = b.w / 2 - 24;
  if (has(text.label)) { const f = eyebrow(ctx, text.label, half); draw(ctx, f, b.x, b.top, 'left', pal.fg); if (f.overflow) warn('label'); }
  if (has(text.tagline)) { const f = eyebrow(ctx, text.tagline, half); draw(ctx, f, b.r, b.top, 'right', pal.fg); if (f.overflow) warn('tagline'); }
}

function quote(ctx, s, a, fmt, pal, warn) {
  const { w: W, h: H } = fmt, b = frame(fmt), t = s.text;
  ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, W, H);

  // Bogenpatroon vanuit het midden van de onderrand, tot net onder het bovenschrift.
  // Zes bogen, zachter dan het losse symbool. In stories is de kleinste cirkel groter,
  // zodat het logo erin boven het antwoordveld van Instagram blijft.
  const n = 6, r0 = fmt.story ? W * .55 : W * .32;
  const step = (H - b.top - 70 - r0) / (n - 1);
  drawArcs(ctx, W / 2, H, r0, step, n, pal.line, s.sun, pal.lineAlpha * .55);
  header(ctx, b, pal, t, warn);

  // Logo optisch gecentreerd in de kleinste cirkel, schaalt mee met die cirkel
  const lw = Math.min(r0 * .62, 260), lh = lw * LOGO_RATIO;
  const logoTop = H - r0 * (fmt.story ? .5 : .48) - lh / 2;
  drawLogo(ctx, a.logo?.[pal.logo], W / 2 - lw / 2, logoTop, lw);

  // Quote tussen bovenschrift en kleinste cirkel
  const top = b.top + 90, bottom = H - r0 - 70, area = bottom - top;
  const src = has(t.source) ? fit(ctx, t.source, { font: DEG(500), max: 34, min: 26, lh: 1.25, maxW: b.w, maxH: 90, maxLines: 2 }) : null;
  if (src?.overflow) warn('source');
  const gap = src ? 44 : 0;
  const q = fit(ctx, t.quote, { font: LARKEN, max: fmt.story ? 150 : 120, min: 56, lh: 1.06, maxW: b.w, maxH: area - gap - (src ? src.h : 0), upper: true });
  if (q.overflow) warn('quote');
  let y = top + (area - (q.h + gap + (src ? src.h : 0))) / 2;
  draw(ctx, q, W / 2, y, 'center', pal.fg);
  if (src) draw(ctx, src, W / 2, y + q.h + gap, 'center', pal.fg);
}

function photo(ctx, s, a, fmt, pal, warn) {
  const { w: W, h: H } = fmt, b = frame(fmt), t = s.text;
  const split = fmt.story ? 1100 : 720, R = 140;
  const area = { x: 0, y: 0, w: W, h: split + R };
  const info = { area };

  ctx.fillStyle = COLORS.white; ctx.fillRect(0, 0, W, H);
  const img = a.photo;
  if (img && img.complete && img.naturalWidth) {
    const p = s.photo || {};
    const zoom = Math.max(1, p.zoom || 1);
    const sc = Math.max(area.w / img.naturalWidth, area.h / img.naturalHeight) * zoom;
    const dw = img.naturalWidth * sc, dh = img.naturalHeight * sc;
    const dx = (area.w - dw) * (p.x ?? .5), dy = (area.h - dh) * (p.y ?? .5);
    ctx.drawImage(img, dx, dy, dw, dh);
    Object.assign(info, { dw, dh });
    if (sc > 1.25) warn('lowres');
  } else {
    ctx.fillStyle = COLORS.dawn; ctx.fillRect(area.x, area.y, area.w, area.h);
    warn('nophoto');
  }

  // Kleurvlak met afgeronde hoek linksboven (zoals de merkvlakken in de gids)
  ctx.fillStyle = pal.bg;
  ctx.beginPath();
  ctx.moveTo(0, H); ctx.lineTo(0, split + R); ctx.arcTo(0, split, R, split, R); ctx.lineTo(W, split); ctx.lineTo(W, H); ctx.closePath();
  ctx.fill();

  const lw = 150, lh = lw * LOGO_RATIO, rowTop = split + 88;
  drawLogo(ctx, a.logo?.[pal.logo], b.r - lw, rowTop - 8, lw);
  if (has(t.label)) { const f = eyebrow(ctx, t.label, b.w - lw - 40); draw(ctx, f, b.x, rowTop, 'left', pal.fg); if (f.overflow) warn('label'); }

  const top = rowTop + lh + 36, avail = b.bottom - top;
  const tx = has(t.text) ? fit(ctx, t.text, { font: DEG(400), max: fmt.story ? 44 : 38, min: 30, lh: 1.3, maxW: b.w * .92, maxH: avail * .42, maxLines: 4 }) : null;
  if (tx?.overflow) warn('text');
  const gap = tx ? 30 : 0;
  const ti = fit(ctx, t.title, { font: LARKEN, max: fmt.story ? 124 : 92, min: 48, lh: 1.06, maxW: b.w, maxH: avail - gap - (tx ? tx.h : 0), upper: true });
  if (ti.overflow) warn('title');
  draw(ctx, ti, b.x, top, 'left', pal.fg);
  if (tx) draw(ctx, tx, b.x, top + ti.h + gap, 'left', pal.fg);
  return info;
}

function evidence(ctx, s, a, fmt, pal, warn) {
  const { w: W, h: H } = fmt, b = frame(fmt), t = s.text;
  ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, W, H);
  // Rustiger dan bij Quote: de bogen lopen hier achter de tekst
  drawSun(ctx, W, H, W * (fmt.story ? 1.6 : 1.4), pal.line, s.sun, pal.lineAlpha * .6);
  header(ctx, b, pal, t, warn);

  const lw = 170, lh = lw * LOGO_RATIO;
  drawLogo(ctx, a.logo?.[pal.logo], b.r - lw, b.bottom - lh, lw);
  let footTop = b.bottom - lh;
  if (has(t.source)) {
    const src = fit(ctx, t.source, { font: DEG(400), max: 26, min: 20, lh: 1.3, maxW: b.w - lw - 60, maxH: 110, maxLines: 3 });
    if (src.overflow) warn('source');
    footTop = Math.min(footTop, b.bottom - src.h);
    draw(ctx, src, b.x, b.bottom - src.h, 'left', pal.fg);
  }

  const top = b.top + (fmt.story ? 150 : 100), bottom = footTop - 90, area = bottom - top;
  const st = fit(ctx, t.statement, { font: DEG(500), max: fmt.story ? 74 : 58, min: 36, lh: 1.16, maxW: b.w * .92, maxH: area * .45 });
  if (st.overflow) warn('statement');
  const gap = fmt.story ? 48 : 36;
  const num = fit(ctx, t.stat, { font: LARKEN, max: fmt.story ? 400 : 280, min: 110, lh: 1, maxW: b.w, maxH: area - gap - st.h, maxLines: 1, upper: true });
  if (num.overflow) warn('stat');
  // Feed: gecentreerd. Story: bovenaan, zodat het symbool de onderste helft vult.
  const y = fmt.story ? top : top + (area - (num.h + gap + st.h)) / 2;
  draw(ctx, num, b.x - num.size * .03, y, 'left', pal.fg);
  draw(ctx, st, b.x, y + num.h + gap, 'left', pal.fg);
}

const RENDERERS = { quote, photo, evidence };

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
 * Tekent een ontwerp. state = { template, format, palette, sun, text, photo:{x,y,zoom} }
 * assets = { logo: { night: Image, white: Image }, photo: Image|null }
 * Geeft { warnings: [{type, field}], photo: {area, dw, dh} } terug.
 */
export function render(ctx, state, assets, opts = {}) {
  const fmt = FORMATS[state.format] || FORMATS.feed;
  const tpl = TEMPLATES[state.template] ? state.template : 'quote';
  const pal = PALETTES[state.palette] || PALETTES[TEMPLATES[tpl].palettes[0]];
  const warnings = [];
  const warn = field => warnings.push(['lowres', 'nophoto'].includes(field) ? { type: field } : { type: 'overflow', field });
  ctx.save();
  ctx.clearRect(0, 0, fmt.w, fmt.h);
  const info = RENDERERS[tpl](ctx, { ...state, text: { ...defaultText(tpl), ...state.text } }, assets, fmt, pal, warn) || {};
  ctx.restore();
  if (opts.guides) guides(ctx, fmt);
  return { warnings, photo: info.dw ? info : null };
}
