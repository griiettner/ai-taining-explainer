/* Shared drawing library for every scene. Everything returns SVG markup as a string.
   Stage is 1920x1080. Scenes are pure functions of time. Do not put scene-specific code here. */
const C = { bg: '#FBF3E4', ground: '#F1E4CB', ink: '#1F2A44', teal: '#2BB3A3', tealD: '#1B857A', coral: '#EE6352', amber: '#F6B93B',
  gray: '#B9C2CF', grayD: '#7C8798', skin: '#F2C29B', hair: '#4A3222', white: '#FFFFFF', blue: '#4C8DF6',
  paper: '#FFFDF8', night: '#172036', mint: '#E4F2EF', mintD: '#CDE4DF' };
const FONT = "'Avenir Next','Helvetica Neue',Arial,sans-serif";

/* ---------- math + timing ---------- */
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, u) => a + (b - a) * u;
const eio = u => (u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const eout = u => 1 - Math.pow(1 - u, 3);
const back = u => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
const pr = (t, a, d) => clamp((t - a) / d);                       // 0..1 progress starting at a, lasting d
const pop = (t, a, d = 0.45) => { const u = pr(t, a, d); return u <= 0 ? 0 : back(u); }; // bouncy scale-in
const fade = (t, a, d = 0.4) => eout(pr(t, a, d));                // 0 -> 1
const out = (t, a, d = 0.4) => 1 - pr(t, a, d);                   // 1 -> 0
const rgb = h => h[0] === '#' ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : h.match(/\d+/g).map(Number);
const mix = (a, b, u) => { const A = rgb(a), B = rgb(b); return 'rgb(' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(u)))).join(',') + ')'; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const tw = (s, size) => s.length * size * 0.56;                   // rough text width

/* ---------- layout primitives ---------- */
const G = (inner, { x = 0, y = 0, s = 1, o = 1, r = 0 } = {}) => (o <= 0.004 || s <= 0.001 || !inner) ? '' :
  `<g transform="translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})" opacity="${o.toFixed(3)}">${inner}</g>`;
const P = (inner, x, y, t, cue, o = {}) => G(inner, { x, y, s: pop(t, cue) * (o.s || 1), r: o.r || 0, o: o.o == null ? 1 : o.o });
const T = (s, x, y, size, { fill = C.ink, w = 700, a = 'middle', o = 1, ls = 0 } = {}) =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${a}" opacity="${o}" letter-spacing="${ls}" dominant-baseline="central">${esc(s)}</text>`;
const chip = (s, { size = 32, bg = C.white, fg = C.ink, stroke = C.ink, sw = 4, padX = 26 } = {}) => {
  const w = tw(s, size) + padX * 2, h = size * 1.75;
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${bg}" stroke="${stroke}" stroke-width="${sw}"/>` + T(s, 0, 1, size, { fill: fg });
};
const card = (w, h, { fill = C.paper, stroke = C.ink, rx = 28 } = {}) =>
  `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="4" filter="url(#sh)"/>`;
const bgLight = (fill = C.bg, ground = C.ground) => `<rect width="1920" height="1080" fill="${fill}"/><ellipse cx="960" cy="965" rx="900" ry="70" fill="${ground}"/>`;
const bgNight = (cx = 900, cy = 450) => `<rect width="1920" height="1080" fill="${C.night}"/><circle cx="${cx}" cy="${cy}" r="760" fill="url(#gNight)"/>`;
const bgRoom = (wall = C.mint, floor = C.mintD, line = '#B4D3CD') => `<rect width="1920" height="1080" fill="${wall}"/><rect y="862" width="1920" height="218" fill="${floor}"/><rect y="856" width="1920" height="10" fill="${line}"/>`;

/* ---------- icons (drawn around the origin) ---------- */
const heart = (r, fill = C.coral, stroke = 'none', sw = 0) =>
  `<path d="M0 ${.9 * r} C ${-1.5 * r} ${-.15 * r}, ${-.75 * r} ${-1.25 * r}, 0 ${-.45 * r} C ${.75 * r} ${-1.25 * r}, ${1.5 * r} ${-.15 * r}, 0 ${.9 * r} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const check = (r, col = C.white) => `<path d="M${-.45 * r} 0 L${-.1 * r} ${.35 * r} L${.5 * r} ${-.35 * r}" fill="none" stroke="${col}" stroke-width="${r * .22}" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (r, col = C.white) => `<path d="M${-.36 * r} ${-.36 * r} L${.36 * r} ${.36 * r} M${.36 * r} ${-.36 * r} L${-.36 * r} ${.36 * r}" fill="none" stroke="${col}" stroke-width="${r * .22}" stroke-linecap="round"/>`;
const mark = (ok, r = 30) => `<circle r="${r}" fill="${ok ? C.teal : C.coral}" stroke="${C.ink}" stroke-width="4"/>` + (ok ? check(r) : cross(r));
const ECG = 'M-60 0 H-30 L-22 -8 L-14 0 H-6 L0 10 L8 -34 L16 22 L22 0 H34 L42 -10 L50 0 H60';
const ecg = (u = 1, col = C.coral, sw = 5) => `<path d="${ECG}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - clamp(u)).toFixed(3)}"/>`;
const padlock = (open = 0, ol = C.ink) => {
  const sh = `<path d="M-18 2 V-16 A18 18 0 0 1 18 -16 V2" fill="none" stroke="${ol}" stroke-width="13" stroke-linecap="round"/><path d="M-18 2 V-16 A18 18 0 0 1 18 -16 V2" fill="none" stroke="#DDE3EC" stroke-width="6" stroke-linecap="round"/>`;
  return G(sh, { x: 0, y: -open * 16 }) +
    `<rect x="-31" y="0" width="62" height="50" rx="11" fill="${C.amber}" stroke="${ol}" stroke-width="5"/><circle cx="0" cy="21" r="6.5" fill="${C.ink}"/><rect x="-2.5" y="22" width="5" height="14" rx="2" fill="${C.ink}"/>`;
};
const dial = (r, ang, { face = C.white, ptr = C.coral, ol = C.ink } = {}) => {
  const a = ang * Math.PI / 180, x = Math.cos(a) * r * .68, y = Math.sin(a) * r * .68;
  let s = `<circle r="${r}" fill="${face}" stroke="${ol}" stroke-width="${Math.max(2.5, r * .13)}"/>`;
  for (const k of [-140, -90, -40]) { const b = k * Math.PI / 180; s += `<line x1="${Math.cos(b) * r * .7}" y1="${Math.sin(b) * r * .7}" x2="${Math.cos(b) * r * .88}" y2="${Math.sin(b) * r * .88}" stroke="${ol}" stroke-width="${r * .08}" opacity=".45"/>`; }
  return s + `<line x1="0" y1="0" x2="${x.toFixed(2)}" y2="${y.toFixed(2)}" stroke="${ptr}" stroke-width="${r * .2}" stroke-linecap="round"/><circle r="${r * .15}" fill="${ol}"/>`;
};
const arrow = (x1, y1, x2, y2, col, w = 8, dash = '') => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.6, bx = x2 - Math.cos(a) * h, by = y2 - Math.sin(a) * h;
  const px = Math.sin(a) * h * .62, py = -Math.cos(a) * h * .62;
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/><polygon points="${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}" fill="${col}"/>`;
};
const star = (r, col) => { let d = ''; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; d += `<line x1="${-Math.cos(a) * r}" y1="${-Math.sin(a) * r}" x2="${Math.cos(a) * r}" y2="${Math.sin(a) * r}" stroke="${col}" stroke-width="${r * .22}" stroke-linecap="round"/>`; } return d; };
const star5 = (r, fill = C.amber, stroke = C.ink, sw = 4) => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; p.push((Math.cos(a) * q).toFixed(1) + ',' + (Math.sin(a) * q).toFixed(1)); } return `<polygon points="${p.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`; };
const badge = (kind, r) => {
  if (kind === 'cardio') return `<circle r="${r}" fill="${C.coral}" stroke="${C.ink}" stroke-width="4"/>` + heart(r * .5, C.white);
  if (kind === 'peds') return `<circle r="${r}" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/><circle cx="${-r * .28}" cy="${-r * .15}" r="${r * .1}" fill="#fff"/><circle cx="${r * .28}" cy="${-r * .15}" r="${r * .1}" fill="#fff"/><path d="M${-r * .38} ${r * .16} Q0 ${r * .58} ${r * .38} ${r * .16}" fill="none" stroke="#fff" stroke-width="${r * .13}" stroke-linecap="round"/>`;
  return `<circle r="${r}" fill="${C.amber}" stroke="${C.ink}" stroke-width="4"/><rect x="${-r * .14}" y="${-r * .5}" width="${r * .28}" height="${r}" rx="3" fill="#fff"/><rect x="${-r * .5}" y="${-r * .14}" width="${r}" height="${r * .28}" rx="3" fill="#fff"/>`;
};
/* speech bubble centred on the origin, tail at bottom-left */
const speech = (w = 220, h = 150, fill = '#fff') => { const x = w / 2, y = h / 2, r = 22;
  return `<path d="M${-x + r} ${-y} H${x - r} a${r} ${r} 0 0 1 ${r} ${r} V${y - r} a${r} ${r} 0 0 1 ${-r} ${r} H${-x + 100} l-44 40 v-40 H${-x + r} a${r} ${r} 0 0 1 ${-r} ${-r} V${-y + r} a${r} ${r} 0 0 1 ${r} ${-r} z" fill="${fill}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`; };
/* closed book, about 120 x 150, centred */
const book = (col = C.teal, title = '') => `<rect x="-60" y="-75" width="120" height="150" rx="8" fill="${col}" stroke="${C.ink}" stroke-width="4"/><rect x="-60" y="-75" width="18" height="150" rx="6" fill="#000" opacity=".18"/><rect x="-28" y="-50" width="72" height="30" rx="5" fill="#fff" opacity=".9"/>` + (title ? T(title, 8, -35, 15, { w: 800 }) : '') + `<rect x="-28" y="52" width="72" height="8" rx="4" fill="#fff" opacity=".6"/>`;
/* sheet of paper with text lines, centred */
const paper = (w = 200, h = 260, lines = 6) => { let s = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="4"/>`;
  for (let i = 0; i < lines; i++) s += `<rect x="${-w / 2 + 22}" y="${-h / 2 + 34 + i * ((h - 60) / lines)}" width="${(w - 44) * (i % 3 === 2 ? .6 : 1)}" height="9" rx="4.5" fill="${C.gray}"/>`; return s; };
/* framed diploma, about 300 x 230, centred */
const diploma = (name = 'Dr. Jony') => `<rect x="-150" y="-115" width="300" height="230" rx="8" fill="#FFFDF4" stroke="#8B5E34" stroke-width="13"/>` + T('DIPLOMA', 0, -62, 32, { w: 800, ls: 4 }) + T(name, 0, -12, 34, { fill: C.tealD }) + `<rect x="-90" y="22" width="180" height="8" rx="4" fill="${C.gray}"/><rect x="-66" y="42" width="132" height="8" rx="4" fill="${C.gray}"/><circle cx="96" cy="66" r="24" fill="${C.coral}" stroke="${C.ink}" stroke-width="4"/>` + G(star(11, '#fff'), { x: 96, y: 66 });

/* ---------- characters ----------
   person(t, opts) draws a figure standing on the origin (feet at y=0, about 385 tall, 200 wide at scale 1).
   outfit: 'doctor' | 'student' (scrubs) | 'kid' | 'teen' | 'gown' | 'casual' | 'patient'
   mood: 'smile' | 'grin' | 'think' | 'oh' | 'sad'      armL / armR: 0 (down) .. 1 (raised)
   head: head scale (kids ~1.2)   backpack, cap, glasses, bun, long: booleans   top: override top colour */
function person(t, o = {}) {
  const { hair = C.hair, skin = C.skin, glasses = false, mood = 'smile', bun = false, long = false, seed = 0, outfit = 'doctor',
    top = null, shirt = C.teal, head = 1, backpack = false, cap = false, armL = 0, armR = 0 } = o;
  const OUT = { doctor: { fill: '#fff', h: 192, legs: C.ink }, student: { fill: '#8ED6CC', h: 166, legs: '#5FB5AA' }, kid: { fill: C.amber, h: 150, legs: skin },
    teen: { fill: C.blue, h: 166, legs: '#3E5C9A' }, gown: { fill: '#2B3350', h: 236, legs: C.ink }, casual: { fill: '#C9B8E8', h: 166, legs: '#4A5578' },
    patient: { fill: '#CFE3F5', h: 200, legs: skin } }[outfit] || { fill: '#fff', h: 192, legs: C.ink };
  const fill = top || OUT.fill, legs = o.legs || OUT.legs, shoes = o.shoes || (outfit === 'kid' ? '#fff' : '#2c1f18');
  const sleeve = outfit === 'kid' ? skin : fill;
  const bl = ((t + seed * 1.37) % 3.7) < 0.13 ? 0.15 : 1;
  const arm = (side, raise) => {
    const sx = 74 * side, sy = -230, a = Math.atan2(88, 24) - raise * 2.45, ex = sx + side * Math.cos(a) * 91, ey = sy + Math.sin(a) * 91;
    return `<line x1="${sx}" y1="${sy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${C.ink}" stroke-width="42" stroke-linecap="round"/><line x1="${sx}" y1="${sy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${sleeve}" stroke-width="32" stroke-linecap="round"/><circle cx="${(ex + side * Math.cos(a) * 6).toFixed(1)}" cy="${(ey + Math.sin(a) * 6).toFixed(1)}" r="15" fill="${skin}" stroke="${C.ink}" stroke-width="4"/>`;
  };
  let s = `<ellipse cx="0" cy="4" rx="100" ry="14" fill="#000" opacity=".10"/>`;
  if (backpack) s += `<rect x="-96" y="-256" width="192" height="150" rx="40" fill="${C.coral}" stroke="${C.ink}" stroke-width="5"/>`;
  if (outfit === 'teen') s += `<ellipse cx="0" cy="-258" rx="66" ry="28" fill="${mix(fill, '#000000', .22)}" stroke="${C.ink}" stroke-width="4"/>`;
  s += `<rect x="-40" y="-110" width="32" height="106" rx="12" fill="${legs}" stroke="${legs === skin ? C.ink : 'none'}" stroke-width="4"/><rect x="8" y="-110" width="32" height="106" rx="12" fill="${legs}" stroke="${legs === skin ? C.ink : 'none'}" stroke-width="4"/>`;
  s += `<ellipse cx="-28" cy="-5" rx="27" ry="12" fill="${shoes}" stroke="${shoes === '#fff' ? C.ink : 'none'}" stroke-width="4"/><ellipse cx="28" cy="-5" rx="27" ry="12" fill="${shoes}" stroke="${shoes === '#fff' ? C.ink : 'none'}" stroke-width="4"/>`;
  if (outfit === 'kid') s += `<rect x="-46" y="-124" width="92" height="56" rx="14" fill="#3E5C9A" stroke="${C.ink}" stroke-width="4"/>`;
  if (long) s += `<path d="M-66 -330 C-88 -250 -84 -214 -70 -200 L70 -200 C84 -214 88 -250 66 -330 Z" fill="${hair}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`;
  s += arm(-1, armL) + arm(1, armR);
  s += `<rect x="-17" y="-286" width="34" height="34" rx="8" fill="${skin}" stroke="${C.ink}" stroke-width="4"/>`;
  s += `<rect x="-80" y="-262" width="160" height="${OUT.h}" rx="${outfit === 'gown' ? 30 : 44}" fill="${fill}" stroke="${C.ink}" stroke-width="5"/>`;
  if (outfit === 'doctor') {
    s += `<path d="M-25 -260 L0 -210 L25 -260 Z" fill="${shirt}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/><line x1="0" y1="-210" x2="0" y2="-73" stroke="${C.ink}" stroke-width="4"/>`;
    s += `<rect x="-62" y="-138" width="36" height="32" rx="6" fill="none" stroke="${C.ink}" stroke-width="3" opacity=".45"/>`;
    s += `<path d="M-31 -256 C-36 -205 -34 -192 -34 -176" fill="none" stroke="#3B4660" stroke-width="5" stroke-linecap="round"/><circle cx="-34" cy="-168" r="10" fill="#C9D1DC" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (outfit === 'student') {
    s += `<path d="M-23 -260 L0 -222 L23 -260 Z" fill="${skin}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/><rect x="22" y="-196" width="36" height="32" rx="6" fill="none" stroke="${C.ink}" stroke-width="3" opacity=".5"/><line x1="32" y1="-204" x2="32" y2="-186" stroke="${C.coral}" stroke-width="5" stroke-linecap="round"/>`;
    s += `<rect x="-58" y="-200" width="28" height="36" rx="5" fill="#fff" stroke="${C.ink}" stroke-width="3"/><rect x="-58" y="-200" width="28" height="11" rx="4" fill="${C.blue}"/>`;
  } else if (outfit === 'kid') {
    s += `<path d="M-24 -260 Q0 -236 24 -260" fill="${skin}" stroke="${C.ink}" stroke-width="4"/>` + G(star5(24, '#fff', C.ink, 3), { y: -180 });
    if (backpack) s += `<rect x="-66" y="-258" width="18" height="118" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="3"/><rect x="48" y="-258" width="18" height="118" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="3"/>`;
  } else if (outfit === 'teen') {
    s += `<path d="M-24 -260 Q0 -238 24 -260" fill="${skin}" stroke="${C.ink}" stroke-width="4"/><line x1="-11" y1="-246" x2="-11" y2="-204" stroke="#fff" stroke-width="4" stroke-linecap="round"/><line x1="11" y1="-246" x2="11" y2="-204" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
    s += `<path d="M-44 -112 L-34 -152 H34 L44 -112 Z" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round" opacity=".55"/>`;
    if (backpack) s += `<rect x="-66" y="-258" width="16" height="120" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="3"/><rect x="50" y="-258" width="16" height="120" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="3"/>`;
  } else if (outfit === 'gown') {
    s += `<path d="M-30 -261 L0 -204 L30 -261 L17 -261 L0 -228 L-17 -261 Z" fill="#fff" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><line x1="-12" y1="-200" x2="-12" y2="-30" stroke="${C.amber}" stroke-width="7"/><line x1="12" y1="-200" x2="12" y2="-30" stroke="${C.amber}" stroke-width="7"/>`;
  } else if (outfit === 'casual') {
    s += `<path d="M-25 -260 L0 -214 L25 -260 Z" fill="#fff" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>` + [-190, -160, -130].map(y => `<circle cx="0" cy="${y}" r="4.5" fill="${C.ink}"/>`).join('');
  } else {
    s += `<path d="M-24 -260 Q0 -236 24 -260" fill="${skin}" stroke="${C.ink}" stroke-width="4"/>` + [[-40, -200], [30, -180], [-20, -140], [44, -110], [-48, -96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#9DBFE3"/>`).join('');
  }
  // head
  let h = '';
  if (bun) h += `<circle cx="0" cy="-392" r="24" fill="${hair}" stroke="${C.ink}" stroke-width="4"/>`;
  h += `<circle cx="-59" cy="-318" r="11" fill="${skin}" stroke="${C.ink}" stroke-width="4"/><circle cx="59" cy="-318" r="11" fill="${skin}" stroke="${C.ink}" stroke-width="4"/>`;
  h += `<circle cx="0" cy="-322" r="60" fill="${skin}" stroke="${C.ink}" stroke-width="5"/>`;
  h += `<path d="M-61 -330 C-66 -404 66 -404 61 -330 C46 -356 22 -364 -4 -360 C-28 -357 -48 -349 -61 -330 Z" fill="${hair}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`;
  h += `<ellipse cx="-21" cy="-316" rx="6.5" ry="${7.5 * bl}" fill="${C.ink}"/><ellipse cx="21" cy="-316" rx="6.5" ry="${7.5 * bl}" fill="${C.ink}"/>`;
  h += `<circle cx="-36" cy="-298" r="9" fill="${C.coral}" opacity=".28"/><circle cx="36" cy="-298" r="9" fill="${C.coral}" opacity=".28"/>`;
  if (mood === 'smile') h += `<path d="M-19 -293 Q0 -274 19 -293" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
  else if (mood === 'grin') h += `<path d="M-21 -295 Q0 -262 21 -295 Z" fill="#fff" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`;
  else if (mood === 'think') h += `<path d="M-13 -287 Q0 -291 13 -284" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><path d="M-31 -337 L-13 -338" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/><path d="M13 -344 L31 -340" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  else if (mood === 'sad') h += `<path d="M-17 -282 Q0 -296 17 -282" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><path d="M-31 -332 L-13 -338" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/><path d="M13 -338 L31 -332" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  else h += `<ellipse cx="0" cy="-287" rx="9" ry="10" fill="${C.ink}"/>`;
  if (glasses) h += `<circle cx="-21" cy="-316" r="17" fill="#fff" fill-opacity=".25" stroke="${C.ink}" stroke-width="4"/><circle cx="21" cy="-316" r="17" fill="#fff" fill-opacity=".25" stroke="${C.ink}" stroke-width="4"/><line x1="-4" y1="-316" x2="4" y2="-316" stroke="${C.ink}" stroke-width="4"/>`;
  if (cap) h += `<path d="M-48 -384 Q0 -360 48 -384 L48 -364 Q0 -342 -48 -364 Z" fill="#2B3350" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/><polygon points="-84,-392 0,-418 84,-392 0,-366" fill="#2B3350" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/><path d="M0 -392 L66 -386 V-352" fill="none" stroke="${C.amber}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="60" y="-354" width="12" height="18" rx="3" fill="${C.amber}" stroke="${C.ink}" stroke-width="2.5"/>`;
  return s + `<g transform="translate(0,-262) scale(${head}) translate(0,262)">${h}</g>`;
}
const doctor = (t, o = {}) => person(t, { outfit: 'doctor', ...o });
/* Jony at every age. Suggested draw scale: kid 0.78, teen 0.9, the rest 1.0 (times your scene scale). */
const JONY = { kid: { outfit: 'kid', head: 1.22, backpack: true }, teen: { outfit: 'teen', head: 1.1, backpack: true }, student: { outfit: 'student' }, grad: { outfit: 'gown', cap: true }, doctor: { outfit: 'doctor' } };
const jony = (t, age = 'doctor', o = {}) => person(t, { ...JONY[age], ...o });

/* ---------- the brain with its dials (the weights) ---------- */
const LOBES = [[-175, -55, 105], [-70, -120, 118], [65, -125, 120], [178, -58, 105], [190, 55, 98], [85, 118, 112], [-60, 122, 112], [-185, 58, 98], [0, 0, 150]];
/* about 580 x 480 at scale 1. frozen 0..1 greys it out; phase spins the dials (grow it over time to turn them);
   wig = idle wiggle amount; ol = outline colour (use '#FFFFFF' on dark backgrounds); sweep lights columns left to right. */
function brain(t, { frozen = 0, phase = 0, wig = 1, ptr = C.coral, ol = C.ink, sweep = -9 } = {}) {
  const fill = mix('#F8BBC6', '#C6CFDD', frozen);
  let s = LOBES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 7}" fill="${ol}"/>`).join('');
  s += LOBES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');
  s += `<path d="M0 -236 C-26 -150 24 -70 0 0 C-22 80 22 150 0 228" fill="none" stroke="${ol}" stroke-width="4" opacity=".18"/>`;
  let i = 0;
  for (const y of [-88, 0, 88]) for (let ci = 0; ci < 5; ci++) {
    const x = -172 + ci * 86, base = (i * 47) % 360, sp = (130 + (i * 37) % 90) * (i % 2 ? -1 : 1);
    const ang = base + Math.sin(t * 1.3 + i) * 9 * wig * (1 - frozen) + phase * sp;
    const fl = clamp(1 - Math.abs(sweep - ci * 0.15) / 0.2);
    s += G(dial(30, ang, { face: mix(mix('#FFFFFF', '#EEF2F7', frozen), '#FFE9A8', fl), ptr: mix(ptr, '#8792A2', frozen), ol: C.ink }), { x, y, s: 1 + fl * .12 });
    i++;
  }
  return s;
}
function loraLayer(t, { phase = 0, glow = 0.6 } = {}) {
  let s = `<rect x="-296" y="-56" width="592" height="112" rx="56" fill="${C.amber}" opacity="${(0.55 * glow).toFixed(3)}" filter="url(#blur)"/>`;
  s += `<rect x="-280" y="-42" width="560" height="84" rx="42" fill="url(#gAmber)" stroke="#fff" stroke-width="5"/>`;
  for (let i = 0; i < 5; i++) s += G(dial(24, (i * 71) % 360 + phase * (150 + i * 23) * (i % 2 ? -1 : 1), { ptr: C.coral }), { x: -200 + i * 100, y: 0 });
  return s;
}

const DEFS = `<defs>
<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="8" flood-color="#1F2A44" flood-opacity=".16"/></filter>
<filter id="blur" x="-60%" y="-120%" width="220%" height="340%"><feGaussianBlur stdDeviation="16"/></filter>
<linearGradient id="gAmber" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD36B"/><stop offset="1" stop-color="#F3A51F"/></linearGradient>
<radialGradient id="gNight"><stop offset="0" stop-color="#2E3E66" stop-opacity=".95"/><stop offset="1" stop-color="#172036" stop-opacity="0"/></radialGradient>
</defs>`;
