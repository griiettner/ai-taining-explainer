/* Scene 8: Recap. Jony's whole life, the four pieces, the cheat sheet, and a warm goodbye. */
(function () {
const AGES = [['kid', 0.78, 'middle school'], ['teen', 0.9, 'high school'], ['student', 1, 'med school'], ['grad', 1, 'graduation'], ['doctor', 1, 'doctor']];

const hosp = () => {
  let s = `<rect x="-70" y="-150" width="140" height="70" rx="8" fill="#fff" stroke="${C.ink}" stroke-width="5"/><rect x="-150" y="-90" width="300" height="210" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="5"/>`;
  s += `<rect x="-9" y="-140" width="18" height="50" rx="3" fill="${C.coral}"/><rect x="-25" y="-124" width="50" height="18" rx="3" fill="${C.coral}"/>`;
  for (const x of [-118, -58, 22, 82]) for (const y of [-62, 2]) s += `<rect x="${x}" y="${y}" width="36" height="40" rx="5" fill="#CFE8F7" stroke="${C.ink}" stroke-width="3.5"/>`;
  return s + `<rect x="-26" y="60" width="52" height="60" rx="5" fill="${C.teal}" stroke="${C.ink}" stroke-width="4"/>`;
};
const books = () => G(book(C.coral), { x: -78, y: 6, r: -9, s: 0.9 }) + G(book(C.blue), { x: 78, y: 6, r: 9, s: 0.9 }) + G(book(C.teal, 'RAG'), { s: 1.0 });
const miniBrain = t => G(brain(t, { wig: 1 }), { s: 0.2 });

const PILLARS = [
  { key: 1, x: 285, title: 'Brain', term: '= the weights', bg: C.coral, fg: '#fff', line: 'shaped how he thinks', icon: t => G(brain(t, { wig: 1 }), { y: -138, s: 0.44 }) },
  { key: 2, x: 735, title: 'Specialty', term: '= LoRA', bg: C.amber, fg: C.ink, line: 'a new instinct, same Jony', icon: t => G(badge('cardio', 62), { y: -176 }) + G(loraLayer(t, { phase: t * 0.5, glow: 0.5 }), { y: -66, s: 0.5 }) },
  { key: 3, x: 1185, title: 'Library', term: '= RAG', bg: C.teal, fg: '#fff', line: "this week's facts", icon: () => G(books(), { y: -136 }) },
  { key: 4, x: 1635, title: 'Hospital', term: '= the harness', bg: C.ink, fg: '#fff', line: 'keeps him honest', icon: () => G(hosp(), { y: -128, s: 0.68 }) + G(mark(true, 26), { x: 104, y: -206 }) },
];

function lineup(t, CU, u, o = 1) {      // u: 0 = big, centre stage; 1 = small strip at the top
  let s = '';
  AGES.forEach(([age, sc, lab], i) => {
    const big = { x: 960 + (i - 2) * 290, y: 800, s: sc * 1.3 }, small = { x: 960 + (i - 2) * 108, y: 232, s: sc * 0.36 };
    const p = pop(t, CU.line + i * 0.22);
    s += G(jony(t, age, { mood: i === 3 ? 'grin' : 'smile', seed: i, armR: i === 0 ? 0.9 * (1 - u) : 0 }), { x: lerp(big.x, small.x, u), y: lerp(big.y, small.y, u), s: lerp(big.s, small.s, u) * p });
    s += G(T(lab, big.x, 852, 28, { fill: C.tealD }), { o: fade(t, CU.line + i * 0.22 + 0.2, 0.3) * (1 - u * 3) });
  });
  if (u < 0.3) s += `<line x1="380" y1="892" x2="1540" y2="892" stroke="${C.gray}" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round" opacity="${(fade(t, CU.line + 0.2, 0.8) * (1 - u * 3.3)).toFixed(3)}"/>`;
  return G(s, { o });
}

function render(t, CU, ST) {
  let s = bgLight();
  const u = eio(pr(t, CU.pillars, 0.9));
  s += G(T("Jony's story", 960, 190, 84, { w: 800 }), { o: fade(t, CU.line, 0.5) * out(t, CU.pillars, 0.4), y: (1 - fade(t, CU.line, 0.5)) * 14 });

  // four pillars
  const pO = out(t, CU.bStart, 0.4);
  if (pO > 0) {
    let f = '';
    for (const p of PILLARS) {
      const cue = CU['p' + p.key], term = CU['term' + p.key], glow = Math.sin(pr(t, term, 0.6) * Math.PI) * 0.05;
      let c = card(400, 540) + p.icon(t) + T(p.title, 0, 48, 56, { w: 800 });
      c += P(chip(p.term, { size: 34, bg: p.bg, fg: p.fg }), 0, 132, t, term);
      c += G(T(p.line, 0, 212, 27, { fill: C.grayD, w: 600 }), { o: fade(t, cue + 0.5, 0.4) });
      f += G(c, { x: p.x, y: 585, s: pop(t, cue) * (1 + glow) });
    }
    s += G(f, { o: pO });
  }

  // cheat sheet
  const bO = fade(t, CU.bStart + 0.2, 0.4) * out(t, CU.cStart, 0.4);
  if (bO > 0) {
    let f = G(T('The cheat sheet', 960, 292, 40, { fill: C.tealD, w: 800 }), { o: fade(t, CU.bStart + 0.3, 0.4) });
    const rows = [
      { y: 410, q: 'Change how it acts?', a: 'Train it', col: C.coral, cq: CU.q1, ca: CU.ans1, icon: t2 => miniBrain(t2) },
      { y: 575, q: 'Change what it knows?', a: 'Retrieve', col: C.tealD, cq: CU.q2, ca: CU.ans2, icon: () => G(book(C.teal, 'RAG'), { s: 0.62 }) },
      { y: 740, q: 'Want to trust it?', a: 'Build the harness', col: C.ink, cq: CU.q3, ca: CU.ans3, icon: () => G(hosp(), { y: 8, s: 0.33 }) },
    ];
    rows.forEach((r, i) => {
      const au = fade(t, r.ca, 0.35);
      let c = card(1400, 136) + G(r.icon(t), { x: -620 }) + T(r.q, -540, 2, 46, { a: 'start' });
      c += G(arrow(40, 0, 130, 0, C.amber, 9), { o: au });
      c += G(T(r.a, 170, 2, 48, { a: 'start', fill: r.col, w: 800 }), { o: au, x: (1 - au) * -24 });
      if (i === 0) c += P(chip('LoRA if you can', { size: 28, bg: C.amber, sw: 3 }), 535, 2, t, CU.lora);
      f += G(c, { x: 960, y: r.y, s: pop(t, r.cq) });
    });
    s += G(f, { o: bO });
  }

  // warm ending
  if (t > CU.cStart) {
    const cO = fade(t, CU.cStart + 0.2, 0.5);
    let f = '';
    // not by memorizing everything
    let pile = '';
    [[0, 60, C.blue, -3], [8, 20, C.coral, 2], [-6, -20, C.teal, -2], [4, -60, C.amber, 3]].forEach(([x, y, col, r]) => { pile += G(`<rect x="-120" y="-20" width="240" height="40" rx="8" fill="${col}" stroke="${C.ink}" stroke-width="4"/><rect x="-104" y="-8" width="60" height="16" rx="4" fill="#fff" opacity=".85"/>`, { x, y, r }); });
    f += P(pile, 400, 640, t, CU.cStart + 0.5);
    f += P(mark(false, 46), 510, 560, t, CU.memo);
    f += P(chip('not by memorizing everything', { size: 28 }), 400, 790, t, CU.memo + 0.2);
    [['learning how to think', CU.think, 430, t2 => G(miniBrain(t2), { s: 0.6 })], ['knowing where to look', CU.look, 560, () => G(book(C.teal, 'RAG'), { s: 0.42 })], ['a place that catches mistakes', CU.place, 690, () => G(hosp(), { y: 6, s: 0.24 })]].forEach(([txt, cue, y, icon]) => {
      const e = eout(pr(t, cue, 0.5)); if (e <= 0) return;
      f += G(card(600, 104, { rx: 52 }) + G(`<circle r="40" fill="#DDF3EF" stroke="${C.ink}" stroke-width="4"/>` + icon(t), { x: -240 }) + T(txt, -184, 2, 32, { a: 'start' }), { x: 1525 + (1 - e) * 200, y, o: e });
    });
    const wv = pr(t, CU.wave, 0.5);
    f += G(jony(t, 'doctor', { mood: t > CU.think ? 'grin' : 'smile', armR: wv > 0 ? 0.85 + 0.12 * Math.sin((t - CU.wave) * 7) * eio(wv) : 0 }), { x: 950, y: lerp(1500, 935, eout(pr(t, CU.cStart + 0.1, 0.8))) + Math.sin(t * 2) * 2, s: 1.55 });
    if (wv > 0) [[760, 420, 0], [1150, 380, 0.25], [1180, 520, 0.5]].forEach(([x, y, d], i) => { f += G(heart(18 + i * 3), { x, y: y - pr(t, CU.wave + d, 2.4) * 60, s: pop(t, CU.wave + d), o: out(t, CU.wave + d + 1.3, 1.2) }); });
    s += G(f, { o: cO });
  }

  s += lineup(t, CU, u);
  return s;
}

SCENES.s8 = { render };
})();
