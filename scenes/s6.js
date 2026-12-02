/* Scene 6: The library = RAG. 2 a.m. and an unknown drug, guess vs library, looking it up without changing the brain,
   the RAG flow, and the catch: wrong book or no book (hallucination). */
(function () {
const DARK = { legs: '#5A6C9C', shoes: '#8A6A55' };
const LIBRARIAN = { outfit: 'casual', top: '#F4A58A', hair: '#2c1f18', skin: '#C98E66', seed: 4 };
const hand = (a, L) => [Math.sin(a * Math.PI / 180) * L, -Math.cos(a * Math.PI / 180) * L];
const clock = (r, hourA, minA) => {
  let s = `<circle r="${r}" fill="#fff" stroke="${C.ink}" stroke-width="5"/>`;
  for (let i = 0; i < 12; i++) { const [x1, y1] = hand(i * 30, r * .78), [x2, y2] = hand(i * 30, r * .9); s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${C.ink}" stroke-width="3" opacity=".5"/>`; }
  const [hx, hy] = hand(hourA, r * .45), [mx, my] = hand(minA, r * .7);
  return s + `<line x1="0" y1="0" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><line x1="0" y1="0" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="${C.coral}" stroke-width="4" stroke-linecap="round"/><circle r="5" fill="${C.ink}"/>`;
};
const warn = (r = 64) => `<path d="M0 ${-r} L${r * 1.1} ${r * .88} H${-r * 1.1} Z" fill="${C.amber}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>` + T('!', 0, r * .3, r * 1.1, { w: 800 });
const magnifier = () => `<circle r="46" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-width="10"/><line x1="35" y1="35" x2="80" y2="80" stroke="${C.amber}" stroke-width="15" stroke-linecap="round"/>`;
const doc = (hi = 0) => `<rect x="-30" y="-38" width="60" height="76" rx="7" fill="${mix('#E3E9F2', '#FFE9A8', hi)}" stroke="${mix('#8E9AB0', '#F6B93B', hi)}" stroke-width="4"/>` + [-18, -4, 10].map((y, i) => `<rect x="-19" y="${y}" width="${i === 2 ? 24 : 38}" height="6" rx="3" fill="${mix('#A9B4C6', '#D6920C', hi)}"/>`).join('');
const pages = (n = 3) => { let s = ''; for (let i = 0; i < n; i++) s += G(paper(92, 122, 4), { x: (i - (n - 1) / 2) * 30, y: Math.abs(i - (n - 1) / 2) * 6, r: (i - (n - 1) / 2) * 9 }); return s; };
const die = () => `<rect x="-30" y="-30" width="60" height="60" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="5"/>` + [[-13, -13], [13, 13], [0, 0], [13, -13], [-13, 13]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${C.ink}"/>`).join('');
const stamp = (txt, w, col, size = 84) => `<rect x="${-w / 2}" y="-76" width="${w}" height="152" rx="16" fill="#fff" fill-opacity=".9" stroke="${col}" stroke-width="10"/>` + T(txt, 0, 4, size, { fill: col, w: 800, ls: 3 });

/* the bookshelves: a fixed layout so single books can be picked out */
const BOOKC = [C.teal, C.coral, C.amber, C.blue, '#9B7EDE', '#5FB5AA', '#F4A58A'];
const BOOKS = [];
[330, 575].forEach((yb, r) => { let x = 772, i = 0; while (x < 1760) { const w = 44 + ((i * 7 + r * 3) % 4) * 7, h = 150 + ((i * 13 + r * 5) % 5) * 9; BOOKS.push({ id: r * 100 + i, x, w, h, yb, col: BOOKC[(i * 3 + r) % 7] }); x += w + 6; i++; } });
const PICK = BOOKS.find(b => b.id === 8);
const bookRect = b => `<rect x="${b.x}" y="${b.yb - b.h}" width="${b.w}" height="${b.h}" rx="5" fill="${b.col}" stroke="${C.ink}" stroke-width="4"/><rect x="${b.x + 9}" y="${b.yb - b.h + 20}" width="${b.w - 18}" height="10" rx="4" fill="#fff" opacity=".7"/>`;
function shelves(booksO = 1, skip = -1) {
  let s = '';
  if (booksO < 1) s += G(BOOKS.map(b => `<rect x="${b.x}" y="${b.yb - b.h}" width="${b.w}" height="${b.h}" rx="5" fill="none" stroke="${C.grayD}" stroke-width="3" stroke-dasharray="8 8" opacity=".5"/>`).join(''), { o: 1 - booksO });
  if (booksO > 0) s += G(BOOKS.filter(b => b.id !== skip).map(bookRect).join(''), { o: booksO });
  for (const yb of [330, 575]) s += `<rect x="748" y="${yb}" width="1040" height="18" rx="5" fill="#B07B4A" stroke="${C.ink}" stroke-width="4"/>`;
  return s;
}
const libBg = () => bgRoom('#F7ECD8', '#E6D3B0', '#D2BC92');

/* ---------- beat A: 2 a.m., an unknown drug, two options ---------- */
function beatA(t, CU, ST) {
  if (t > CU.bStart + 0.7) return '';
  let s = `<rect width="1920" height="1080" fill="${C.night}"/><circle cx="560" cy="520" r="700" fill="url(#gNight)"/><rect y="862" width="1920" height="218" fill="#111A2E"/><rect y="856" width="1920" height="8" fill="#2A3759"/>`;
  const optU = fade(t, CU.opt, 0.4), pre = 1 - optU;
  // window with the moon
  s += G(`<rect x="-150" y="-170" width="300" height="340" rx="14" fill="#22305A" stroke="#5A6C9C" stroke-width="6"/><circle cx="60" cy="-70" r="36" fill="#FFE9A8"/><circle cx="76" cy="-80" r="30" fill="#22305A"/>` + [[-90, -110], [-40, 30], [90, 60], [-100, 100], [20, -130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff" opacity="${(0.5 + 0.4 * Math.sin(t * 2 + x)).toFixed(2)}"/>`).join('') + `<line x1="0" y1="-170" x2="0" y2="170" stroke="#5A6C9C" stroke-width="6"/><line x1="-150" y1="0" x2="150" y2="0" stroke="#5A6C9C" stroke-width="6"/>`, { x: 1640, y: 330, o: pre });
  s += G(clock(70, 60, 0 + t * 0.6), { x: 940, y: 185 });
  s += P(chip('2:00 a.m.', { size: 34, bg: '#243152', fg: '#fff', stroke: '#fff', sw: 3 }), 940, 300, t, CU.clock);
  // patient chart
  if (pre > 0) {
    let c = `<rect x="-190" y="-220" width="380" height="440" rx="20" fill="#C98E5A" stroke="${C.ink}" stroke-width="5"/><rect x="-166" y="-190" width="332" height="390" rx="8" fill="#fff" stroke="${C.ink}" stroke-width="4"/><rect x="-60" y="-240" width="120" height="44" rx="10" fill="#C9D1DC" stroke="${C.ink}" stroke-width="5"/>`;
    c += T('PATIENT CHART', 0, -158, 25, { w: 800, ls: 2 }) + [-118, -92, -66].map((y, i) => `<rect x="-140" y="${y}" width="${i === 2 ? 170 : 280}" height="9" rx="4.5" fill="${C.gray}"/>`).join('');
    c += `<rect x="-146" y="-28" width="292" height="104" rx="14" fill="#FFE9B8" stroke="${C.amber}" stroke-width="4"/>` + G(`<rect x="-26" y="-12" width="52" height="24" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="4"/><rect x="-26" y="-12" width="26" height="24" rx="12" fill="${C.coral}" stroke="${C.ink}" stroke-width="4"/>`, { x: -100, y: 8, r: -30 });
    c += T('Zyphoral', -58, 8, 32, { a: 'start', w: 800 }) + T('heart medication', -58, 44, 20, { a: 'start', w: 600, fill: C.grayD });
    c += [110, 136, 162].map((y, i) => `<rect x="-140" y="${y}" width="${i === 1 ? 200 : 280}" height="9" rx="4.5" fill="${C.gray}"/>`).join('');
    let f = P(c, 1110, 590, t, CU.chart);
    f += P(G(star5(58, C.coral, C.ink, 5), { r: t * 20 }) + T('NEW', 0, 2, 26, { fill: '#fff', w: 800 }), 1300, 385, t, CU.newtag);
    f += P(chip('approved last month', { size: 26, bg: '#243152', fg: '#fff', stroke: C.coral, sw: 3 }), 1490, 560, t, CU.newtag + 0.4);
    [[360, 300], [460, 255], [560, 300]].forEach(([x, y], i) => { f += P(T('?', 0, 0, 80, { fill: C.amber, w: 800 }), x, y, t, CU.never + i * 0.14, { r: (i - 1) * 14 }); });
    s += G(f, { o: pre });
  }
  // two options
  if (optU > 0) {
    const picked = eio(pr(t, CU.pick, 0.5));
    let f = P(T('Two options', 0, 0, 58, { fill: '#fff', w: 800 }), 1290, 205, t, CU.opt + 0.1);
    f += P(card(380, 420) + G(warn(62), { y: -92 }) + T('Guess', 0, 52, 52, { w: 800 }) + T('and sound confident', 0, 118, 27, { fill: C.grayD, w: 600 }), 1080, 540, t, CU.guess, { o: 1 - 0.55 * picked });
    let lib = `<rect x="-206" y="-226" width="412" height="452" rx="40" fill="${C.amber}" opacity="${(picked * (0.6 + 0.2 * Math.sin(t * 5))).toFixed(3)}" filter="url(#blur)"/>` + card(380, 420) + G(book(C.teal), { x: -30, y: -96, s: 0.9, r: -8 }) + G(book(C.coral), { x: 34, y: -90, s: 0.9, r: 7 }) + T('Library', 0, 52, 52, { w: 800 }) + T('walk over and look it up', 0, 118, 27, { fill: C.grayD, w: 600 });
    lib += P(mark(true, 34), 160, -180, t, CU.pick);
    f += P(lib, 1500, 540, t, CU.lib);
    s += G(f, { o: optU });
  }
  const mood = t > CU.pick ? 'smile' : (t > CU.never ? 'oh' : (t > CU.chart + 0.8 ? 'think' : 'smile'));
  s += G(jony(t, 'doctor', { mood, ...DARK }), { x: 460, y: 930 + Math.sin(t * 2) * 2, s: 1.5 });
  return s;
}

/* ---------- beat B: the library; he looks it up, the brain stays the same ---------- */
function beatB(t, CU, ST) {
  if (t < CU.bStart || t > CU.cStart + 0.7) return '';
  let s = libBg();
  const fly = eio(pr(t, CU.find + 0.5, 0.7)), toPages = pr(t, CU.find + 1.15, 0.25), give = eio(pr(t, CU.read, 0.8));
  s += shelves(1, fly > 0 ? PICK.id : -1);
  s += G(chip('LIBRARY', { size: 34, bg: C.teal, fg: '#fff' }), { x: 1268, y: 92 });
  // the right book glows on the shelf, then flies to the librarian
  const bx = PICK.x + PICK.w / 2, by = PICK.yb - PICK.h / 2;
  if (fly <= 0) { const gl = fade(t, CU.find, 0.3); if (gl > 0) s += `<rect x="${PICK.x - 10}" y="${PICK.yb - PICK.h - 10}" width="${PICK.w + 20}" height="${PICK.h + 20}" rx="12" fill="${C.amber}" opacity="${(gl * (0.7 + 0.25 * Math.sin(t * 9))).toFixed(3)}" filter="url(#blur)"/>` + bookRect(PICK); }
  const libO = out(t, CU.b2In - 0.1, 0.4);
  s += G(person(t, { ...LIBRARIAN, mood: 'smile', armL: 0.45 * fade(t, CU.find + 0.3, 0.5) * (1 - give * 0.6) }), { x: 1330, y: 930 + Math.sin(t * 2 + 1) * 2, s: 1.5 });
  // dim the room for the "what did not happen" part
  const dim = fade(t, CU.b2In, 0.5);
  if (dim > 0) s += `<rect x="0" y="0" width="1920" height="1080" fill="#F7ECD8" opacity="${(dim * 0.86).toFixed(3)}"/>`;
  // the book -> pages -> Jony
  if (fly > 0 && toPages < 1) s += G(`<rect x="${-PICK.w / 2}" y="${-PICK.h / 2}" width="${PICK.w}" height="${PICK.h}" rx="5" fill="${PICK.col}" stroke="${C.ink}" stroke-width="4"/>`, { x: lerp(bx, 1075, fly), y: lerp(by, 600, fly) - Math.sin(fly * Math.PI) * 60, r: fly * 80, o: 1 - toPages });
  if (toPages > 0) s += G(pages(3), { x: lerp(1075, 835, give), y: 600 - Math.sin(give * Math.PI) * 70, s: 0.9 + 0.2 * Math.sin(toPages * Math.PI) });
  // Jony walks in
  const uw = eout(pr(t, ST('b1') - 0.25, 2.5));
  s += G(jony(t, 'doctor', { mood: 'smile', armR: 0.45 * give }), { x: lerp(-170, 560, uw), y: 930 - Math.abs(Math.sin(t * 9.2)) * 12 * (1 - uw), s: 1.5 });
  s += P(G(heart(20), { x: -186, y: 1 }) + chip('patient treated', { size: 30, bg: '#DDF3EF' }), 600, 262, t, CU.treat, { o: out(t, CU.b3In - 0.2, 0.4) });
  // what did NOT happen
  const nO = fade(t, CU.b2In, 0.4) * out(t, CU.b3In - 0.2, 0.4);
  if (nO > 0) {
    const school = `<rect x="-78" y="-72" width="156" height="100" fill="#F4A58A" stroke="${C.ink}" stroke-width="5"/><polygon points="-94,-72 0,-126 94,-72" fill="#C8553D" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/><rect x="-17" y="-22" width="34" height="50" rx="4" fill="#7A4A2E" stroke="${C.ink}" stroke-width="4"/><rect x="-60" y="-52" width="28" height="26" rx="4" fill="#CFE8F7" stroke="${C.ink}" stroke-width="4"/><rect x="32" y="-52" width="28" height="26" rx="4" fill="#CFE8F7" stroke="${C.ink}" stroke-width="4"/>`;
    const cert = `<path d="M-22 30 L-34 96 L0 74 L34 96 L22 30 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>` + G(badge('cardio', 58), { y: -10 });
    const no = (cue) => { const u = pr(t, cue + 0.5, 0.22); return u <= 0 ? '' : G(`<path d="M-80 -80 L80 80 M80 -80 L-80 80" fill="none" stroke="${C.coral}" stroke-width="22" stroke-linecap="round"/>`, { y: -46, s: lerp(1.8, 1, eout(u)), o: u }); };
    let f = P(card(360, 400) + G(school, { y: -20, s: 1.15 }) + no(CU.notSchool) + T('no new degree', 0, 132, 34, { w: 800 }), 1090, 480, t, CU.notSchool);
    f += P(card(360, 400) + G(cert, { y: -66 }) + no(CU.notCert) + T('no new certificate', 0, 132, 34, { w: 800 }), 1500, 480, t, CU.notCert);
    s += G(f, { o: nO });
  }
  // the brain: unchanged
  const bO = fade(t, CU.b3In, 0.4);
  if (bO > 0) {
    let f = [[800, 420, 12], [868, 398, 17], [948, 384, 23]].map(([x, y, r], i) => P(`<circle r="${r}" fill="#fff" stroke="${C.ink}" stroke-width="4"/>`, x, y, t, CU.b3In + 0.1 + i * 0.1)).join('');
    f += P(brain(t, { frozen: 1, wig: 0 }) + G(padlock(0), { x: 242, y: 176 - Math.sin(pr(t, CU.unchanged, 0.3) * Math.PI) * 10, s: 1.5 }), 1300, 410, t, CU.b3In + 0.15, { s: 0.82 });
    f += P(chip('his brain: unchanged', { size: 34, bg: C.amber }), 1300, 712, t, CU.unchanged);
    f += P(chip('he just looked something up', { size: 34, bg: '#fff' }), 1300, 800, t, CU.looked);
    s += G(f, { o: bO });
  }
  return G(s, { o: fade(t, CU.bStart, 0.5) });
}

/* ---------- beat C: RAG, the mechanism ---------- */
function beatC(t, CU, ST) {
  if (t < CU.cStart || t > CU.dStart + 0.7) return '';
  let s = bgNight(960, 430);
  const fu = eio(pr(t, CU.flow, 0.7));
  s += P(T('RAG', 0, 0, 200, { fill: C.amber, w: 800 }) + G(T('Retrieval-Augmented Generation', 0, 128, 44, { fill: '#fff', w: 600, o: .85 }), { o: fade(t, CU.rag + 0.5, 0.5) * (1 - fu) }), 960, lerp(400, 112, fu), t, CU.rag, { s: lerp(1, 0.42, fu) });
  if (fu <= 0) return G(s, { o: fade(t, CU.cStart, 0.5) });
  // question
  s += P(speech(210, 140) + T('?', 0, -6, 96, { w: 800 }), 230, 380, t, CU.q);
  s += G(T('a question comes in', 230, 505, 26, { fill: '#fff', w: 600, o: .85 }), { o: fade(t, CU.q + 0.3, 0.4) });
  // search over the document library
  s += G(`<line x1="356" y1="380" x2="470" y2="380" stroke="#fff" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round" opacity=".6"/>`, { o: fade(t, CU.search - 0.3, 0.4) });
  const found = fade(t, CU.found, 0.35), place = eio(pr(t, CU.place, 0.8));
  const HIT = [1, 4, 6], slots = [];
  for (let i = 0; i < 8; i++) slots.push([463 + (i % 4) * 78, 610 + Math.floor(i / 4) * 92]);
  const lo = fade(t, CU.search, 0.4);
  if (lo > 0) {
    let f = '';
    slots.forEach(([x, y], i) => { if (!HIT.includes(i)) f += G(doc(0), { x, y }); else f += G(`<rect x="-30" y="-38" width="60" height="76" rx="7" fill="none" stroke="#8E9AB0" stroke-width="3" stroke-dasharray="7 7" opacity=".6"/>`, { x, y, o: place }); });
    f += T('a search finds the relevant documents', 580, 770, 26, { fill: '#fff', w: 600, o: .85 });
    s += G(f, { o: lo });
  }
  const sweep = pr(t, CU.search + 0.3, CU.found - CU.search - 0.2);
  s += P(magnifier(), lerp(lerp(540, 620, eio(sweep)), 580, found), lerp(380, 380, 0) + Math.sin(sweep * Math.PI) * 160 * (1 - found), t, CU.search, { s: 0.95 });
  // the tray: what the model reads
  const tr = fade(t, CU.place - 0.2, 0.4);
  s += G(`<rect x="790" y="250" width="440" height="270" rx="26" fill="#243152" stroke="${C.amber}" stroke-width="4" stroke-dasharray="14 12"/>` + T('placed next to the question', 1010, 222, 26, { fill: C.amber }), { o: tr });
  s += G(G(speech(210, 140) + T('?', 0, -6, 96, { w: 800 }), { s: 0.5 }), { x: lerp(230, 880, place), y: lerp(380, 390, place), o: tr > 0 ? 1 : 0, s: tr > 0 ? 1 : 0 });
  HIT.forEach((hi, k) => { if (lo > 0) s += G(doc(found), { x: lerp(slots[hi][0], 1010 + k * 78, place), y: lerp(slots[hi][1], 385, place) - Math.sin(place * Math.PI) * 50, s: lerp(1, 1.12, place), o: lo }); });
  // the model reads and answers
  const mo = fade(t, CU.model - 0.5, 0.4);
  s += G(arrow(1246, 385, 1340, 385, '#fff', 6), { o: fade(t, CU.model, 0.3) });
  s += G(brain(t, { frozen: 1, wig: 0, ol: '#FFFFFF', sweep: t - CU.model - 0.3 }) + G(padlock(0), { x: 242, y: 176, s: 1.5 }), { x: 1560, y: 385, s: 0.55 * (0.9 + 0.1 * mo), o: mo });
  s += G(T('the model reads', 1560, 222, 26, { fill: '#fff', w: 600, o: .85 }), { o: fade(t, CU.model, 0.4) });
  s += G(arrow(1560, 560, 1560, 628, C.teal, 6), { o: fade(t, CU.answer - 0.2, 0.3) });
  s += P(chip('answer, with its source', { size: 28, bg: C.teal, fg: '#fff', stroke: '#fff', sw: 3 }), 1560, 670, t, CU.answer);
  // why it is good
  [['always up to date', CU.k1, 420], ['easy to correct', CU.k2, 960], ['you can point to the source', CU.k3, 1480]].forEach(([txt, cue, x]) => {
    s += P(G(mark(true, 20), { x: -tw(txt, 30) / 2 - 56 }) + chip(txt, { size: 30, bg: '#243152', fg: '#fff', stroke: C.teal, sw: 3 }), x + 20, 880, t, cue);
  });
  return G(s, { o: fade(t, CU.cStart, 0.5) });
}

/* ---------- beat D: the catch ---------- */
function beatD(t, CU, ST) {
  if (t < CU.dStart) return '';
  let s = libBg();
  const nb = eio(pr(t, CU.noBook, 0.7));
  s += shelves(1 - nb);
  s += G(chip('THE CATCH', { size: 34, bg: C.coral, fg: '#fff' }), { x: 1268, y: 92, s: Math.min(1, pop(t, CU.dStart + 0.4)) });
  const fly = eio(pr(t, CU.wrong, 0.8)), d1O = out(t, CU.noBook - 0.1, 0.4);
  s += G(person(t, { ...LIBRARIAN, mood: nb > 0.5 ? 'sad' : 'smile', armL: 0.45 * fade(t, CU.wrong - 0.4, 0.4) * (1 - fly * 0.7) + 0.35 * nb, armR: 0.35 * nb }), { x: 1330, y: 930 + Math.sin(t * 2 + 1) * 2, s: 1.5 });
  s += P(chip('no book at all', { size: 30, bg: '#fff', stroke: C.grayD }), 1500, 250, t, CU.noBook + 0.5, { o: out(t, CU.halluc - 0.2, 0.3) });
  // the wrong book changes hands
  const wb = fade(t, CU.wrong - 0.4, 0.3) * d1O;
  if (wb > 0) {
    s += G(book(C.coral, 'OLD'), { x: lerp(1075, 835, fly), y: 610 - Math.sin(fly * Math.PI) * 70, s: 0.8, r: lerp(8, -6, fly), o: wb });
    s += P(chip('the wrong book', { size: 28, bg: '#fff', stroke: C.coral }), 955, 760, t, CU.wrong + 0.3, { o: d1O });
  }
  // Jony's confident bubble (first with the wrong book, then with no book at all)
  const useO = d1O, g2 = t >= CU.guess2;
  s += P(speech(300, 150) + T("I'm sure!", 0, -4, 44, { w: 800 }) + P(mark(false, 30), 138, -66, t, CU.use + 0.5), 900, 330, t, CU.use, { o: useO });
  s += P(chip('confidently wrong', { size: 30, bg: C.coral, fg: '#fff' }), 900, 195, t, CU.use + 0.7, { o: useO });
  if (g2) s += P(speech(410, 150) + G(die(), { x: -150, y: -4, r: Math.sin(t * 5) * 10 }) + T("It's this one!", 38, -4, 36, { w: 800 }), 950, 330, t, CU.guess2);
  const hu = pr(t, CU.halluc, 0.24);
  if (hu > 0) s += G(stamp('HALLUCINATION', 800, C.coral, 84), { x: 1180, y: 705, r: -5, s: lerp(1.9, 1, eout(hu)), o: hu });
  const mood = (t > CU.use && t < CU.noBook) || t > CU.guess2 ? 'grin' : (t > CU.noBook ? 'think' : 'smile');
  s += G(jony(t, 'doctor', { mood, armR: 0.45 * fly * d1O }), { x: 560, y: 930 + Math.sin(t * 2) * 2, s: 1.5 });
  return G(s, { o: fade(t, CU.dStart, 0.5) });
}

SCENES.s6 = { render(t, CU, ST) { return beatA(t, CU, ST) + beatB(t, CU, ST) + beatC(t, CU, ST) + beatD(t, CU, ST); } };
})();
