/* Scene 3: Med school = Fine-tuning (classroom), then clinical rotations = Reinforcement learning (night shift). */
(function () {

/* ---------- local helpers ---------- */
// speech bubble centred on the origin, tail at bottom-right
const bubbleR = (w = 220, h = 150, fill = '#fff') => { const x = w / 2, y = h / 2, r = 22;
  return `<path d="M${-x + r} ${-y} H${x - r} a${r} ${r} 0 0 1 ${r} ${r} V${y - r} a${r} ${r} 0 0 1 ${-r} ${r} H${x - 56} v40 l-44 -40 H${-x + r} a${r} ${r} 0 0 1 ${-r} ${-r} V${-y + r} a${r} ${r} 0 0 1 ${r} ${-r} z" fill="${fill}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`; };
const sign = (label, fill, icon) => `<rect x="-250" y="-50" width="500" height="100" rx="50" fill="${fill}" stroke="${C.ink}" stroke-width="5"/>` + G(icon, { x: -185, y: 0 }) + T(label, 28, 3, 44, { fill: '#fff', w: 800, ls: 4 });
const moon = (r) => `<circle r="${r}" fill="#FFE9A8"/><circle cx="${r * .42}" cy="${-r * .2}" r="${r * .86}" fill="#2B3350"/>`;
const LOCAL_DEFS = `<defs><filter id="s3blur" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="4.2"/></filter><filter id="s3blurS" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="1.5"/></filter></defs>`;
const TEACHER = { outfit: 'casual', hair: '#7A4A2E', glasses: true, seed: 3 };
const BOB = `<path d="M-72 -338 C-92 -262 -90 -236 -74 -214 L74 -214 C90 -236 92 -262 72 -338 Z" fill="#7A4A2E" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`;
const RIVERA = { outfit: 'doctor', hair: '#9AA3B2', skin: '#E0A982', glasses: true, bun: true, shirt: C.coral, seed: 2 };
const miniCard = (ok) => `<rect x="-60" y="-45" width="120" height="90" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="4"/>` + G(mark(ok, 17), { x: -34, y: -18 }) + `<rect x="-10" y="-28" width="56" height="8" rx="4" fill="${C.gray}"/><rect x="-10" y="-12" width="40" height="8" rx="4" fill="${C.gray}"/><rect x="-46" y="14" width="92" height="8" rx="4" fill="${C.gray}"/>`;

/* ---------- beat A: the classroom (a1 to a5) ---------- */
function beatA(t, CU, ST) {
  if (t > CU.ftStart + 0.7) return '';
  let s = bgRoom('#FFF3DC', '#EAD9B8', '#D8C39A');
  // chalkboard + sign
  s += `<rect x="90" y="230" width="510" height="330" rx="12" fill="#2F5D50" stroke="#8B5E34" stroke-width="14"/><path d="M140 300 h170 M140 340 h240 M140 380 h120 M410 470 q30 -40 60 0 t60 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/><rect x="430" y="548" width="60" height="12" rx="4" fill="#fff" opacity=".8"/>`;
  s += G(sign('MED SCHOOL', '#C8553D', star5(26, '#fff', C.ink, 3)), { x: 960, y: 112 });

  const p1 = out(t, CU.teacher - 0.1, 0.4);
  const p2 = fade(t, CU.say - 0.3, 0.35) * out(t, CU.a4Start, 0.4);
  const p3 = fade(t, CU.a4Start + 0.35, 0.5);
  const u3 = eio(pr(t, CU.a4Start, 0.8));

  // phase 1: the exam
  if (p1 > 0) {
    let f = '';
    const eu = eout(pr(t, CU.exam, 0.7));
    if (eu > 0) {
      let pp = `<rect x="-180" y="-230" width="360" height="460" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="4" filter="url(#sh)"/>`;
      pp += T('EXAM', -150, -192, 30, { a: 'start', w: 800, ls: 4 }) + T('name: Jony', 104, -192, 20, { a: 'end', fill: C.grayD, w: 600 }) + `<line x1="-150" y1="-164" x2="150" y2="-164" stroke="${C.ink}" stroke-width="3"/>`;
      pp += `<rect x="-150" y="-140" width="300" height="10" rx="5" fill="${C.gray}"/><rect x="-150" y="-116" width="210" height="10" rx="5" fill="${C.gray}"/>`;
      pp += `<rect x="-150" y="-82" width="300" height="70" rx="10" fill="#EAF7F4" stroke="${C.teal}" stroke-width="3"/>` + T('answer:', -134, -47, 22, { a: 'start', fill: C.grayD, w: 600 }) + T('Type 2 diabetes', -48, -47, 22, { a: 'start' });
      pp += P(mark(true, 30), 176, -98, t, CU.right);
      pp += P(chip('correct answer', { size: 26, bg: C.teal, fg: '#fff', sw: 3 }), 0, 38, t, CU.right + 0.25);
      const su = pr(t, CU.down, 0.22);
      if (su > 0) pp += G(`<rect x="-152" y="-42" width="304" height="84" rx="12" fill="#fff" fill-opacity=".92" stroke="${C.coral}" stroke-width="8"/>` + T('WRONG APPROACH', 0, 3, 28, { fill: C.coral, w: 800, ls: 1 }), { x: 0, y: 138, r: -8, s: lerp(1.9, 1, eout(su)), o: su });
      pp += P(`<circle r="40" fill="${C.coral}" stroke="${C.ink}" stroke-width="4"/>` + T('C', 0, 3, 50, { fill: '#fff', w: 800 }), 162, -212, t, CU.down + 0.5);
      f += G(pp, { x: lerp(2150, 980, eu), y: 480, r: lerp(20, -3, eu) });
    }
    f += P(T('Why?', 0, 0, 92, { fill: C.coral, w: 800 }), 1500, 300, t, CU.why);
    f += P(chip('he rushed', { size: 40, bg: '#FFE9B8' }), 1500, 432, t, CU.rushed);
    f += P(card(560, 170) + G(speech(120, 84), { x: -205, y: -6, s: 0.9 }) + T('?', -205, -8, 44, { fill: C.grayD, w: 800 }) + T('questions he asked', -135, 2, 32, { a: 'start' }) + T('0', 232, 4, 84, { fill: C.coral, w: 800 }), 1500, 596, t, CU.noq);
    s += G(f, { o: p1 });
  }
  // phase 2: what the teacher says
  if (p2 > 0) {
    let f = bubbleR(740, 400);
    f += G(T('“Knowing the answer isn’t enough.”', 0, -128, 38, {}), { o: fade(t, CU.say, 0.4) });
    f += G(T('A doctor…', 0, -62, 30, { fill: C.grayD, w: 600 }), { o: fade(t, CU.h1 - 0.5, 0.4) });
    [['asks', CU.h1, -185, 15], ['checks', CU.h2, 150, 15], ['explains', CU.h3, -185, 112], ['is careful', CU.h4, 150, 112]].forEach(([w, cue, x, y]) => {
      f += P(G(mark(true, 27), { x: -62 }) + T(w, -18, 2, 42, { a: 'start' }), x, y, t, cue);
    });
    s += G(f, { x: 980, y: 400, o: p2 });
  }
  // phase 3: hundreds of cases, good next to bad
  if (p3 > 0) {
    let f = '';
    const cO = fade(t, CU.cases - 0.1, 0.4);
    f += G(T('cases studied', 960, 202, 28, { fill: C.tealD }) + T(String(Math.round(350 * eio(pr(t, CU.cases, ST('a6') - CU.cases - 1.2)))), 960, 262, 76, { fill: C.coral, w: 800 }), { o: cO });
    f += P(chip('not just facts', { size: 46, bg: '#FFE9B8' }), 960, 470, t, CU.notfacts, { o: out(t, CU.good - 0.25, 0.25) });
    const k = Math.max(0, Math.floor((t - CU.cases) / 1.1)), fr = ((t - CU.cases) / 1.1) % 1, hop = t > CU.bad + 0.6 ? -Math.sin(pr(fr, 0, 0.3) * Math.PI) * 16 : 0;
    const answer = (ok, rows) => {
      let c = G(card(360, 370, { fill: '#F4EBD8' }), { r: ok ? -5 : 5, x: ok ? -10 : 10, y: 8 }) + card(360, 370);
      c += `<rect x="-180" y="-185" width="360" height="92" rx="28" fill="${ok ? '#DDF3EF' : '#FBE0DC'}"/><rect x="-180" y="-120" width="360" height="28" fill="${ok ? '#DDF3EF' : '#FBE0DC'}"/><rect x="-180" y="-185" width="360" height="370" rx="28" fill="none" stroke="${C.ink}" stroke-width="4"/>`;
      c += G(mark(ok, 28), { x: -132, y: -139 }) + T(ok ? 'good answer' : 'bad answer', -90, -137, 31, { a: 'start' }) + T('case #' + (12 + k * 37), 160, -70, 19, { a: 'end', fill: C.grayD, w: 600 });
      rows.forEach((r, i) => { c += G(ok ? check(20, C.teal) : cross(20, C.coral), { x: -140, y: -22 + i * 62 }) + T(r, -112, -20 + i * 62, 26, { a: 'start', w: 600 }); });
      return c;
    };
    f += P(answer(true, ['asks questions first', 'checks the history', 'explains the plan']), 750, 548 + hop, t, CU.good);
    f += P(answer(false, ['rushes ahead', 'guesses', 'explains nothing']), 1170, 548 + hop, t, CU.bad);
    f += P(chip('more like this', { size: 32, bg: C.teal, fg: '#fff' }), 750, 772, t, CU.more);
    f += P(chip('less like that', { size: 32, bg: C.coral, fg: '#fff' }), 1170, 772, t, CU.less);
    [['how to think', CU.think, 640], ['how to speak', CU.speak, 960], ['how to behave', CU.behave, 1290]].forEach(([w, cue, x]) => { f += P(chip(w, { size: 34, bg: '#FFE9B8' }), x, 872, t, cue); });
    s += G(f, { o: p3 });
  }
  // characters
  const wu = eout(pr(t, 0.2, 2.3));
  const jx = lerp(lerp(-170, 420, wu), 300, u3), js = lerp(1.5, 1.25, u3);
  const mood = t < CU.right ? 'smile' : t < CU.down ? 'grin' : t < CU.why ? 'oh' : t < CU.teacher ? 'sad' : t < CU.a4Start ? 'think' : 'smile';
  s += G(jony(t, 'student', { mood }), { x: jx, y: 925 - Math.abs(Math.sin(t * 9.2)) * 12 * (1 - wu) + Math.sin(t * 2) * 2 * wu, s: js });
  const tu = eout(pr(t, CU.teacher, 1.2));
  if (tu > 0) {
    const talk = fade(t, CU.say - 0.2, 0.4) * out(t, CU.a4Start, 0.5);
    s += G(BOB + person(t, { ...TEACHER, armL: 0.42 * talk + 0.05 * talk * Math.sin(t * 5) }), { x: lerp(lerp(2150, 1560, tu), 1650, u3), y: 925 + Math.sin(t * 2 + 1) * 2, s: js });
  }
  return s;
}

/* ---------- beat FT: fine-tuning, inside the model (a6 to a8) ---------- */
function beatFT(t, CU, ST) {
  if (t < CU.ftStart || t > CU.bStart + 0.7) return '';
  let s = LOCAL_DEFS + bgNight(760, 450);
  s += G(jony(t, 'student', { shoes: '#8A6A55' }), { x: 215, y: 935, s: 1.0 });
  s += [[300, 560, 13], [360, 524, 19], [428, 492, 25]].map(([x, y, r], i) => P(`<circle r="${r}" fill="#fff" opacity=".9"/>`, x, y, t, CU.ftStart + 0.5 + i * 0.15)).join('');
  const ph = clamp(t - CU.examples - 0.6, 0, 99) * 0.16 + clamp(t - CU.turn, 0, 3.5) * 0.85;
  s += G(brain(t, { ol: '#FFFFFF', phase: ph, wig: 1 }), { x: 760, y: 450, s: 1.1 });
  // examples flying in
  for (let i = 0; i < 6; i++) {
    const u = pr(t, CU.examples + i * 0.5, 0.95); if (u <= 0 || u >= 1) continue;
    const e = eio(u);
    s += G(miniCard(i % 3 !== 1), { x: lerp(-90, 760, e), y: lerp(250 + (i * 97) % 330, 450, e), s: lerp(1.25, 0.35, e), o: Math.min(1, (1 - u) * 5), r: lerp(-14 + i * 6, 0, e) });
  }
  // title
  s += P(T('FINE-TUNING', 0, 0, 88, { fill: C.amber, w: 800 }), 1485, 288, t, CU.ft);
  s += G(T('examples of good behavior', 1485, 370, 34, { fill: '#fff', w: 600, o: 0.85 }), { o: fade(t, CU.examples, 0.5) });
  // a7: not a pile of facts, but habits
  const o7 = out(t, ST('a8') - 0.35, 0.35);
  if (o7 > 0 && t > CU.pile - 0.1) {
    const dim = pr(t, CU.pile + 0.7, 0.3);
    let a = card(290, 240, { fill: '#243152', stroke: '#fff' }) + G(G(paper(74, 94, 4), { x: -24, y: -34, r: -12 }) + G(paper(74, 94, 4), { x: 24, y: -30, r: 10 }) + G(paper(74, 94, 4), { x: 0, y: -40 }), { o: 1 - 0.3 * dim }) + T('a pile of facts', 0, 80, 30, { fill: '#fff' });
    if (dim > 0) a += G(`<path d="M-78 -92 L78 22 M78 -92 L-78 22" stroke="${C.coral}" stroke-width="13" stroke-linecap="round"/>`, { o: dim, s: lerp(1.3, 1, eout(dim)) });
    s += P(a, 1325, 590, t, CU.pile, { o: o7 });
    let b = `<rect x="-155" y="-130" width="310" height="260" rx="34" fill="${C.amber}" opacity="${(0.35 + 0.15 * Math.sin(t * 4)).toFixed(3)}" filter="url(#blur)"/>` + card(290, 240, { fill: '#243152', stroke: C.amber });
    [-70, 0, 70].forEach((x, i) => { b += G(dial(27, i * 80 + t * (60 + i * 25) * (i % 2 ? -1 : 1), {}), { x, y: -36 }); });
    b += T('habits', 0, 74, 40, { fill: C.amber, w: 800 });
    s += P(b, 1645, 590, t, CU.habits, { o: o7 });
    s += G(T('facts do get in, but', 1575, 782, 32, { a: 'end', fill: '#fff', w: 600 }) + `<g filter="url(#s3blurS)">` + T('blurry', 1590, 782, 34, { a: 'start', fill: C.amber, w: 800 }) + `</g>`, { o: fade(t, CU.blurry, 0.5) * o7 });
  }
  // a8: sharp vs fuzzy
  if (t > CU.diab - 0.1) {
    let a = card(290, 250, { fill: '#F4FBFA' }) + T('how diabetes works', 0, -92, 25, {});
    [['sugar', -88], ['insulin', 0], ['cells', 88]].forEach(([w, x], i) => { a += `<circle cx="${x}" cy="-18" r="30" fill="${[C.amber, C.teal, C.blue][i]}" stroke="${C.ink}" stroke-width="4"/>` + T(w, x, 30, 20, { w: 700 }); });
    a += arrow(-52, -18, -34, -18, C.ink, 4) + arrow(36, -18, 54, -18, C.ink, 4) + G(chip('sharp', { size: 24, bg: C.teal, fg: '#fff', sw: 3, padX: 20 }), { y: 84 });
    s += P(a, 1325, 590, t, CU.diab);
    let b = card(290, 250, { fill: '#FBF1EF' }) + T('exact dose, rare drug', 0, -92, 23, {}) + `<g filter="url(#s3blur)">` + T('2?.5 mg', 0, -8, 62, { fill: C.ink, w: 800 }) + `</g>` + G(chip('fuzzy', { size: 24, bg: C.coral, fg: '#fff', sw: 3, padX: 20 }), { y: 84 });
    s += P(b, 1645, 590, t, CU.dose);
    s += G(T('Training shapes behavior.', 1485, 792, 44, { fill: '#fff' }), { o: fade(t, CU.shapes, 0.5), y: (1 - fade(t, CU.shapes, 0.5)) * 16 });
    s += G(`<g filter="url(#s3blurS)">` + T('Facts stay fuzzy.', 1485, 856, 44, { fill: C.amber }) + `</g>`, { o: fade(t, CU.fuzzy, 0.5), y: (1 - fade(t, CU.fuzzy, 0.5)) * 16 });
  }
  return G(s, { o: fade(t, CU.ftStart, 0.5) });
}

/* ---------- beat B: night-shift rotations (b1 to b5) ---------- */
function beatB(t, CU, ST) {
  if (t < CU.bStart || t > CU.rlStart + 0.7) return '';
  let s = `<rect width="1920" height="1080" fill="#34416B"/><rect y="862" width="1920" height="218" fill="#28335A"/><rect y="856" width="1920" height="10" fill="#1F2A44"/>`;
  s += `<rect x="1650" y="170" width="200" height="200" rx="14" fill="#1A2444" stroke="#C9D1DC" stroke-width="6"/><line x1="1750" y1="170" x2="1750" y2="370" stroke="#C9D1DC" stroke-width="5"/><line x1="1650" y1="270" x2="1850" y2="270" stroke="#C9D1DC" stroke-width="5"/>` + G(moon(26), { x: 1800, y: 222 }) + [[1690, 210], [1715, 320], [1790, 330], [1685, 262]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3 + (i % 2)}" fill="#fff" opacity="${(0.5 + 0.4 * Math.sin(t * 2 + i)).toFixed(2)}"/>`).join('');
  s += G(sign('NIGHT SHIFT', '#1F2A44', moon(22)), { x: 960, y: 112 });

  // b1: title
  const tO = out(t, ST('b2') + 0.1, 0.4);
  s += G(P(T('Clinical rotations', 0, 0, 96, { fill: '#fff', w: 800 }), 960, 420, t, CU.rot) + G(T('learning by doing', 960, 525, 48, { fill: C.amber }), { o: fade(t, CU.rot + 0.7, 0.5) }), { o: tO });

  // b2: nobody hands him the answer
  const kO = out(t, CU.j1 - 0.35, 0.3);
  s += P(card(430, 210, { fill: '#243152', stroke: '#fff' }) + G(paper(96, 120, 4), { x: -130, y: 0 }) + T('KEY', -130, -34, 18, { w: 800, fill: C.tealD }) + `<path d="M-185 -62 L-75 62 M-75 -62 L-185 62" stroke="${C.coral}" stroke-width="11" stroke-linecap="round"/>` + T('no answer', 60, -20, 36, { fill: '#fff' }) + T('handed to him', 60, 24, 30, { fill: '#C9D1DC', w: 600 }), 960, 420, t, CU.nokey, { o: kO });
  s += P(T('He has to try.', 0, 0, 66, { fill: C.amber, w: 800 }), 960, 630, t, CU.try, { o: kO });

  // b3: two exchanges
  const ex = (jTxt, jCue, rTxt, rCue, ok, endCue, rw, rx, rsize) => {
    const o = out(t, endCue, 0.3); if (o <= 0 || t < jCue - 0.1) return '';
    return G(P(speech(460, 126) + T(jTxt, 0, 2, 36, {}), 770, 372, t, jCue) + P(bubbleR(rw, 126) + T(rTxt, 0, 2, rsize, {}), rx, 560, t, rCue) + P(mark(ok, 34), rx - rw / 2 + 4, 498, t, rCue + 0.3), { o });
  };
  s += ex('“I’d prescribe this.”', CU.j1, '“Good call.”', CU.r1, true, CU.j2 - 0.3, 340, 1190, 40);
  s += ex('“I’d send him home.”', CU.j2, '“Not without checking his allergies.”', CU.r2, false, CU.months - 0.35, 720, 1010, 33);

  // b4: months of reactions
  const MARKS = [1, 0, 1, 1, 0, 1, 1, 1];
  const mO = fade(t, CU.months, 0.4) * out(t, CU.b5Start, 0.35);
  if (mO > 0) {
    const month = 1 + Math.min(5, Math.floor(6 * pr(t, CU.months, 3.4)));
    let f = G(`<rect x="-150" y="-44" width="300" height="88" rx="18" fill="#fff" stroke="${C.ink}" stroke-width="4"/><rect x="-150" y="-44" width="300" height="26" rx="13" fill="${C.coral}"/>` + T('month ' + month, 0, 14, 44, { w: 800 }), { x: 960, y: 310 });
    MARKS.forEach((ok, i) => { f += P(mark(!!ok, 32), 680 + i * 80, 455, t, CU.months + 0.5 + i * 0.38); });
    f += T('learning from the reactions he gets', 960, 560, 34, { fill: '#fff', w: 600 });
    s += G(f, { o: mO });
  }

  // b5: "let me check" beats a confident wrong guess
  const b5 = fade(t, CU.b5Start + 0.2, 0.4);
  if (b5 > 0) {
    let a = card(350, 330) + T('“I’m not sure,', 0, -108, 32, {}) + T('let me check.”', 0, -66, 32, {}) + `<line x1="-150" y1="-28" x2="150" y2="-28" stroke="${C.gray}" stroke-width="3"/>`;
    a += P(G(mark(true, 30), { x: -78 }) + T('+8', 22, 3, 76, { fill: C.tealD, w: 800 }), 0, 42, t, CU.approve) + G(T('more approval', 0, 118, 26, { fill: C.tealD }), { o: fade(t, CU.approve + 0.3, 0.4) });
    let b = card(350, 330) + T('“It’s definitely this!”', 0, -108, 29, {}) + T('a confident guess', 0, -66, 24, { fill: C.grayD, w: 600 }) + `<line x1="-150" y1="-28" x2="150" y2="-28" stroke="${C.gray}" stroke-width="3"/>`;
    const su = pr(t, CU.wrong, 0.22);
    b += P(G(mark(false, 30), { x: -78 }) + T('−5', 22, 3, 76, { fill: C.coral, w: 800 }), 0, 42, t, CU.wrong + 0.25);
    if (su > 0) b += G(`<rect x="-96" y="-30" width="192" height="60" rx="10" fill="#fff" fill-opacity=".92" stroke="${C.coral}" stroke-width="7"/>` + T('WRONG', 0, 3, 32, { fill: C.coral, w: 800, ls: 3 }), { x: 0, y: 122, r: -6, s: lerp(1.9, 1, eout(su)), o: su });
    s += G(P(a, 765, 500, t, CU.unsure) + P(b, 1155, 500, t, CU.guess), { o: b5 });
  }

  // scoreboard above Jony
  const ev = [[CU.r1 + 0.3, 10], [CU.r2 + 0.3, -5]];
  MARKS.forEach((ok, i) => ev.push([CU.months + 0.5 + i * 0.38, ok ? 10 : -5]));
  ev.push([CU.approve + 0.2, 8]);
  let score = 0, flash = 0, sign_ = 1;
  for (const [tm, d] of ev) { score += d * eout(pr(t, tm, 0.35)); if (t >= tm) { flash = 1 - pr(t, tm, 0.7); sign_ = d; } }
  s += P(`<rect x="-150" y="-58" width="300" height="116" rx="20" fill="#141A2D" stroke="${C.amber}" stroke-width="5"/>` + T('SCORE', 0, -30, 20, { fill: C.amber, w: 800, ls: 4 }) + T(String(Math.round(score)), 0, 16, 58, { fill: mix('#FFFFFF', sign_ > 0 ? '#5BE3B5' : C.coral, flash), w: 800 }), 400, 218, t, CU.j1 - 0.25, { s: 1 + 0.08 * flash });

  // characters
  const wu = eout(pr(t, ST('b2') - 0.25, 2.2));
  const jm = t < CU.r1 + 0.3 ? 'smile' : t < CU.j2 ? 'grin' : t < CU.r2 + 0.3 ? 'smile' : t < CU.months ? 'oh' : t < CU.b5Start ? 'smile' : t < CU.approve ? 'think' : 'grin';
  s += G(jony(t, 'student', { mood: jm, shoes: '#8A6A55', armR: 0.35 * (fade(t, CU.j1, 0.3) * out(t, CU.r1, 0.3) + fade(t, CU.j2, 0.3) * out(t, CU.r2, 0.3)) }), { x: lerp(-170, 400, wu), y: 925 - Math.abs(Math.sin(t * 9.2)) * 12 * (1 - wu) + Math.sin(t * 2) * 2 * wu, s: 1.5 });
  const ru = eout(pr(t, CU.rivera, 1.3));
  if (ru > 0) {
    s += G(person(t, { ...RIVERA, legs: '#5A6C9C', shoes: '#8A6A55', mood: (t > CU.r2 && t < CU.months) ? 'think' : 'smile' }), { x: lerp(2150, 1520, ru), y: 925 + Math.sin(t * 2 + 1) * 2, s: 1.5 });
    s += G(chip('Dr. Rivera', { size: 27 }), { x: 1520, y: 268, o: fade(t, CU.rivera + 1.3, 0.5) });
  }
  return G(s, { o: fade(t, CU.bStart, 0.5) });
}

/* ---------- beat RL: reinforcement learning, inside the model (b6 to b7) ---------- */
function beatRL(t, CU, ST) {
  if (t < CU.rlStart) return '';
  let s = bgNight(700, 450);
  s += G(jony(t, 'student', { shoes: '#8A6A55', mood: t > CU.idk ? 'grin' : 'smile' }), { x: 215, y: 935, s: 1.0 });
  s += [[300, 560, 13], [345, 528, 18], [398, 500, 23]].map(([x, y, r], i) => P(`<circle r="${r}" fill="#fff" opacity=".9"/>`, x, y, t, CU.rlStart + 0.5 + i * 0.15)).join('');
  const ph = clamp(t - CU.move, 0, 99) * 0.3 + clamp(t - CU.move, 0, 3.0) * 0.7;
  s += G(brain(t, { ol: '#FFFFFF', phase: ph, wig: 1 }), { x: 700, y: 450, s: 1.05 });
  // title
  s += P(T('REINFORCEMENT', 0, -40, 70, { fill: C.amber, w: 800 }) + T('LEARNING', 0, 40, 70, { fill: C.amber, w: 800 }), 1450, 262, t, CU.rl);
  s += G(T('often with human feedback', 1450, 384, 32, { fill: '#fff', w: 600, o: 0.85 }), { o: fade(t, CU.human, 0.5) });
  // the try -> score loop
  const TRY = [0, 1.6, 3.0].map(d => CU.try1 + d), SC = [-2, 4, 8];
  const lo = fade(t, CU.try1 - 0.3, 0.4) * out(t, ST('b7') - 0.35, 0.35);
  if (lo > 0) {
    let f = arrow(1035, 520, 1300, 548, '#8E9AB0', 5, '6 14') + T('tries an answer', 1165, 466, 27, { fill: '#fff', w: 600 });
    f += arrow(1300, 640, 1035, 612, '#8E9AB0', 5, '6 14') + T('gets a score', 1165, 692, 27, { fill: '#fff', w: 600 });
    let pn = card(330, 210, { fill: '#243152', stroke: '#fff' }) + T('SCORE', 0, -78, 20, { fill: C.amber, w: 800, ls: 4 }) + `<line x1="-130" y1="34" x2="130" y2="34" stroke="#fff" stroke-width="3" opacity=".5"/>`;
    SC.forEach((v, i) => {
      const u = eout(pr(t, TRY[i] + 1.0, 0.45)); if (u <= 0) return;
      const x = -85 + i * 85, h = Math.abs(v) * 10 * u;
      pn += `<rect x="${x - 24}" y="${v > 0 ? 34 - h : 34}" width="48" height="${h}" rx="6" fill="${v > 0 ? '#5BE3B5' : C.coral}"/>` + T((v > 0 ? '+' : '−') + Math.abs(v), x, v > 0 ? 34 - h - 20 : 34 + h + 20, 26, { fill: '#fff', w: 800, o: u });
    });
    f += G(pn, { x: 1480, y: 594 });
    TRY.forEach((tm, i) => {
      const u = pr(t, tm, 0.8);
      if (u > 0 && u < 1) f += G(speech(200, 130) + T('?', 0, -4, 80, { w: 800 }), { x: lerp(1035, 1300, eio(u)), y: lerp(520, 548, eio(u)) + 4, s: 0.42 });
      const v = pr(t, tm + 1.0, 0.7);
      if (v > 0 && v < 1) f += G(chip((SC[i] > 0 ? '+' : '−') + Math.abs(SC[i]), { size: 30, bg: SC[i] > 0 ? '#5BE3B5' : C.coral, fg: C.ink, sw: 3, padX: 18 }), { x: lerp(1300, 1035, eio(v)), y: lerp(640, 612, eio(v)) });
    });
    s += G(f, { o: lo });
  }
  // b7: examples, then consequences
  [['1', 'examples', 'fine-tuning', CU.ex, 510, C.teal], ['2', 'consequences', 'reinforcement learning', CU.cons, 670, C.amber]].forEach(([n, a, b, cue, y, col]) => {
    s += P(card(580, 132, { fill: '#243152', stroke: col }) + `<circle cx="-225" cy="0" r="36" fill="${col}" stroke="${C.ink}" stroke-width="4"/>` + T(n, -225, 3, 44, { fill: C.ink, w: 800 }) + T(a, -165, -20, 40, { a: 'start', fill: '#fff', w: 800 }) + T(b, -165, 28, 25, { a: 'start', fill: '#C9D1DC', w: 600 }), 1450, y, t, cue);
  });
  s += P(speech(420, 116) + T('“I don’t know.”', -18, 2, 42, {}) + G(mark(true, 26), { x: 176, y: -44 }), 640, 810, t, CU.idk);
  return G(s, { o: fade(t, CU.rlStart, 0.5) });
}

SCENES.s3 = { render(t, CU, ST) { return beatA(t, CU, ST) + beatFT(t, CU, ST) + beatB(t, CU, ST) + beatRL(t, CU, ST); } };
})();
