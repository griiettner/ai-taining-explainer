/* Scene 2: Meet Jony = Pretraining. Kid Jony learns the basics, grows into a teen, and his dials (weights) turn. */
(function () {
const SUBJ = {
  math: () => T('2+2', 0, 2, 46, { w: 800, fill: C.coral }),
  eng: () => T('Abc', 0, 2, 48, { w: 800, fill: C.blue }),
  hist: () => `<rect x="-42" y="-42" width="84" height="13" rx="3" fill="${C.amber}" stroke="${C.ink}" stroke-width="3"/>` + [-28, -6, 16].map(x => `<rect x="${x}" y="-29" width="12" height="56" fill="#fff" stroke="${C.ink}" stroke-width="3"/>`).join('') + `<rect x="-46" y="27" width="92" height="13" rx="3" fill="${C.amber}" stroke="${C.ink}" stroke-width="3"/>`,
  geo: () => `<circle r="42" fill="#CFE8F7" stroke="${C.ink}" stroke-width="4"/><ellipse rx="18" ry="42" fill="none" stroke="${C.ink}" stroke-width="3"/><line x1="-42" y1="0" x2="42" y2="0" stroke="${C.ink}" stroke-width="3"/><path d="M-36 -22 Q0 -10 36 -22 M-36 22 Q0 10 36 22" fill="none" stroke="${C.ink}" stroke-width="3"/>`,
  civ: () => `<line x1="0" y1="-42" x2="0" y2="38" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><line x1="-42" y1="-30" x2="42" y2="-30" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><path d="M-42 -30 L-58 2 M-42 -30 L-26 2 M42 -30 L26 2 M42 -30 L58 2" fill="none" stroke="${C.ink}" stroke-width="3"/><path d="M-60 2 Q-42 26 -24 2 Z" fill="${C.amber}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M24 2 Q42 26 60 2 Z" fill="${C.amber}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><rect x="-24" y="36" width="48" height="10" rx="5" fill="${C.ink}"/>`,
};
const subj = (kind, label) => `<circle r="74" fill="#fff" stroke="${C.ink}" stroke-width="5" filter="url(#sh)"/>` + SUBJ[kind]() + (label ? T(label, 0, 108, 27) : '');
const poster = t => `<rect x="-150" y="-190" width="300" height="380" rx="10" fill="${C.paper}" stroke="${C.ink}" stroke-width="5" filter="url(#sh)"/>` +
  `<rect x="-34" y="-204" width="68" height="26" rx="4" fill="#F6D98A" opacity=".9"/>` +
  G(heart(74) + G(ecg(1, '#fff', 6), { y: -2, s: 0.9 }), { y: -52, s: 1 + 0.05 * Math.sin(t * 6) }) +
  T('FUTURE', 0, 78, 34, { w: 800, ls: 4, fill: C.tealD }) + T('CARDIOLOGIST', 0, 124, 32, { w: 800, ls: 2 });
const stack = () => [[0, C.teal, 170], [-6, C.coral, 150], [8, C.blue, 160]].map(([dx, col, w], i) => `<rect x="${dx - w / 2}" y="${-36 - i * 36}" width="${w}" height="36" rx="7" fill="${col}" stroke="${C.ink}" stroke-width="4"/><rect x="${dx - w / 2 + 14}" y="${-26 - i * 36}" width="${w - 28}" height="7" rx="3.5" fill="#fff" opacity=".7"/>`).join('');
const NIGHT_CHIP = { size: 32, bg: '#243152', fg: '#fff', stroke: '#fff', sw: 3 };

/* ---- his room: beats A (basics), B (pretraining) and D (not a doctor yet) ---- */
function room(t, CU, ST) {
  const D = t >= CU.dStart;
  let s = bgRoom('#FCEBD2', '#EAD2AE', '#D9BC92');
  const jx = D ? 520 : 620;
  s += `<ellipse cx="${jx}" cy="932" rx="270" ry="34" fill="#E58F7B" opacity=".5"/>`;
  s += P(poster(t), 1500, 320, t, CU.poster, { r: -3 });
  const st = pr(t, CU.notyet, 0.22);
  if (st > 0) s += G(`<rect x="-122" y="-40" width="244" height="80" rx="12" fill="#fff" fill-opacity=".92" stroke="${C.coral}" stroke-width="8"/>` + T('NOT YET', 0, 3, 42, { fill: C.coral, w: 800, ls: 3 }), { x: 1450, y: 540, r: -9, s: lerp(1.9, 1, eout(st)), o: st });

  if (!D) {
    // books and school subjects
    s += P(stack(), 935, 925, t, CU.books);
    const sO = out(t, CU.bStart, 0.4);
    if (sO > 0) {
      let f = '';
      [['math', 'math', 250, 400, CU.math], ['eng', 'English', 410, 215, CU.eng], ['hist', 'history', 672, 168, CU.hist], ['geo', 'geography', 915, 250, CU.geo], ['civ', 'civics', 1055, 440, CU.civ]]
        .forEach(([k, lab, x, y, cue], i) => { f += P(subj(k, lab), x, y + Math.sin(t * 1.6 + i * 1.3) * 7, t, cue); });
      f += P(chip('...and more', { size: 30, bg: '#FFE9B8' }), 1070, 650, t, CU.more);
      s += G(f, { o: sO });
    }
    s += P(chip('Jony, age 12', { size: 36, bg: C.teal, fg: '#fff' }), 620, 342, t, CU.name, { o: out(t, ST('a3') - 0.35, 0.3) });
    s += P(chip('middle school', { size: 32 }), 275, 770, t, CU.mid, { o: out(t, CU.high - 0.1, 0.25) });
    s += P(chip('high school', { size: 32, bg: C.blue, fg: '#fff' }), 275, 770, t, CU.high + 0.15);
    // learning skills + the word for it
    [['read', CU.r1, 215], ['write', CU.r2, 305], ['reason', CU.r3, 395], ['understand the world', CU.r4, 485]].forEach(([w, cue, y]) => {
      s += P(chip(w, { size: 34, bg: '#DDF3EF' }), 1045, y, t, cue);
    });
    s += P(T('Pretraining', 0, 0, 112, { fill: C.tealD, w: 800 }), 1255, 672, t, CU.pre);
    s += G(T('broad basics first, no specialty yet', 1255, 762, 34, { fill: C.grayD, w: 600 }), { o: fade(t, CU.pre + 0.5, 0.5) });
    // Jony grows from kid to teen
    const g = pr(t, CU.high, 0.6), bob = Math.sin(t * 2) * 2;
    if (g < 1) s += G(jony(t, 'kid', { mood: 'smile' }), { x: jx, y: 925 + bob, s: 1.2 * (1 + 0.16 * eio(g)), o: 1 - pr(g, 0, 0.45) });
    if (g > 0) s += G(jony(t, 'teen', { mood: t > CU.pre ? 'grin' : 'smile' }), { x: jx, y: 925 + bob, s: 1.45 * (0.84 + 0.16 * back(g)), o: Math.min(1, g * 2.4) });
  } else {
    // he can talk about almost anything...
    [['math', 800, 250], ['geo', 1010, 370], ['hist', 820, 520], ['eng', 1060, 610]].forEach(([k, x, y], i) => {
      s += P(speech(170, 124) + G(SUBJ[k](), { s: 0.8, y: -2 }), x, y + Math.sin(t * 1.8 + i) * 4, t, CU.talk + i * 0.35);
    });
    s += G(jony(t, 'teen', { mood: t > CU.near ? 'smile' : 'grin' }), { x: jx, y: 925 + Math.sin(t * 2) * 2, s: 1.45 });
    // ...but the doctor is still far away
    const nu = fade(t, CU.near, 0.6);
    if (nu > 0) {
      s += G(`<line x1="740" y1="905" x2="${lerp(740, 1570, eout(pr(t, CU.near, 0.9)))}" y2="905" stroke="${C.ink}" stroke-width="7" stroke-dasharray="4 22" stroke-linecap="round" opacity=".7"/>`, { o: nu });
      s += G(jony(t, 'doctor', { seed: 3 }), { x: 1735, y: 925, s: 1.0, o: 0.3 * nu });
    }
    s += P(chip('nowhere near a doctor yet', { size: 32, bg: C.coral, fg: '#fff' }), 1085, 800, t, CU.yet);
  }
  return s;
}

/* ---- inside his head: every lesson turns the dials ---- */
function mind(t, CU, ST) {
  let s = bgNight(880, 450);
  s += G(jony(t, 'teen', { legs: '#6F8FD0', shoes: '#8A6A55' }), { x: 215, y: 935, s: 0.95 });
  s += [[300, 548, 13], [372, 512, 19], [458, 482, 26]].map(([x, y, r], i) => P(`<circle r="${r}" fill="#fff" opacity=".9"/>`, x, y, t, CU.cStart + 0.5 + i * 0.15)).join('');
  const phase = Math.max(0, t - CU.cStart) * 0.05 + Math.max(0, t - CU.spin) * 0.5;
  const sweep = t > CU.spin ? ((t - CU.spin) % 1.3) - 0.15 : -9;
  s += G(brain(t, { ol: '#FFFFFF', phase, sweep }), { x: 880, y: 450, s: 1.2 });
  const kinds = ['math', 'eng', 'hist', 'geo', 'civ'];
  for (let i = 0; i < 9; i++) {
    const u = pr(t, CU.spin - 0.9 + i * 0.65, 0.95); if (u <= 0 || u >= 1) continue;
    const e = eio(u);
    s += G(subj(kinds[i % 5]), { x: lerp(330, 740, e), y: lerp(560, 450, e) - Math.sin(u * Math.PI) * 100, s: lerp(0.5, 0.24, e), o: Math.min(1, u * 5) * (1 - pr(u, 0.8, 0.2)) });
  }
  s += P(chip('every lesson turns the dials', NIGHT_CHIP), 880, 822, t, CU.spin + 0.2);
  s += P(T('billions', 0, 0, 104, { fill: C.amber, w: 800 }) + T('of tiny dials', 0, 84, 38, { fill: '#fff', w: 600, o: 0.85 }), 1575, 285, t, CU.billions);
  s += G(T('we call them', 1575, 478, 34, { fill: '#fff', w: 600, o: 0.85 }), { o: fade(t, ST('c2') - 0.1, 0.4) });
  s += P(T('weights', 0, 0, 132, { fill: C.amber, w: 800 }), 1575, 566, t, CU.weights);
  s += G(arrow(1312, 672, 1236, 622, C.amber, 6), { o: fade(t, CU.weights + 0.4, 0.4) });
  return G(s, { o: fade(t, CU.cStart, 0.5) * out(t, CU.dStart, 0.5) });
}

SCENES.s2 = { render(t, CU, ST) {
  let s = '';
  if (t < CU.cStart + 0.6 || t >= CU.dStart) s += room(t, CU, ST);
  if (t >= CU.cStart && t < CU.dStart + 0.6) s += mind(t, CU, ST);
  return s;
} };
})();
