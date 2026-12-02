/* Scene 4: Final exam and diploma. Exam = evaluation, diploma = released model with locked dials,
   Dr. Jony the generalist, "chatting isn't learning", and the cliffhanger into LoRA. */
(function () {
const DARK = { legs: '#5A6C9C', shoes: '#8A6A55' };
const hand = (a, L) => [Math.sin(a * Math.PI / 180) * L, -Math.cos(a * Math.PI / 180) * L];
const clock = (r, hourA, minA) => {
  let s = `<circle r="${r}" fill="#fff" stroke="${C.ink}" stroke-width="5"/>`;
  for (let i = 0; i < 12; i++) { const [x1, y1] = hand(i * 30, r * .78), [x2, y2] = hand(i * 30, r * .9); s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${C.ink}" stroke-width="3" opacity=".5"/>`; }
  const [hx, hy] = hand(hourA, r * .45), [mx, my] = hand(minA, r * .7);
  return s + `<line x1="0" y1="0" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><line x1="0" y1="0" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="${C.coral}" stroke-width="4" stroke-linecap="round"/><circle r="5" fill="${C.ink}"/>`;
};
const desk = () => `<rect x="-200" y="-124" width="24" height="124" fill="#A8703F" stroke="${C.ink}" stroke-width="4"/><rect x="176" y="-124" width="24" height="124" fill="#A8703F" stroke="${C.ink}" stroke-width="4"/><rect x="-176" y="-112" width="352" height="70" fill="#B98250" stroke="${C.ink}" stroke-width="4"/><rect x="-225" y="-150" width="450" height="28" rx="9" fill="#D09A62" stroke="${C.ink}" stroke-width="5"/><rect x="-70" y="-160" width="120" height="10" rx="3" fill="#fff" stroke="${C.ink}" stroke-width="3"/>`;
const ROWS = ['asks follow-up questions', 'is careful', 'explains its reasoning', 'stays calm'];

/* ---------- beat A: the exam, graduation, evaluation ---------- */
function beatA(t, CU, ST) {
  if (t > CU.brainIn + 0.7) return '';
  let s = bgLight();
  const gu = pr(t, CU.grad, 0.35);
  // the exam room
  if (gu < 1) {
    let f = G(clock(62, 300 + t * 6, t * 72), { x: 830, y: 230 });
    f += P(chip('FINAL YEAR', { size: 30, bg: '#FFE9B8' }), 480, 262, t, 0.5);
    f += G(G(jony(t, 'student', { mood: 'think' }), { s: 1.5, y: Math.sin(t * 9) * 1.5 }) + G(desk(), { s: 1.5 }), { x: 480, y: 930 });
    s += G(f, { o: 1 - gu });
  }
  // graduation
  if (gu > 0) {
    let f = '';
    for (let i = 0; i < 30; i++) {
      const t0 = CU.grad + (i % 8) * 0.13, u = t - t0; if (u < 0 || u > 3.2) continue;
      const col = [C.coral, C.amber, C.teal, C.blue][i % 4];
      f += G(`<rect x="-9" y="-5" width="18" height="10" rx="2" fill="${col}"/>`, { x: 120 + (i * 67) % 760 + Math.sin(u * 3 + i) * 24, y: 110 + u * (250 + (i * 31) % 170), r: u * (160 + i * 17), o: Math.min(1, (3.2 - u) / 0.6) });
    }
    f += G(jony(t, 'grad', { mood: 'grin', armR: 0.9 * eout(pr(t, CU.dip - 0.3, 0.5)) }), { x: 480, y: 930 + Math.sin(t * 2) * 2, s: 1.5 * Math.min(1, pop(t, CU.grad, 0.4)) });
    f += P(diploma('Dr. Jony'), 800, 395, t, CU.dip, { s: 0.62, r: -4 });
    s += f;
  }
  // exam sheet -> evaluation card
  const ev = fade(t, CU.evalT, 0.4);
  let c = card(520, 580) + `<rect x="-236" y="-266" width="472" height="64" rx="14" fill="${mix(C.ink, '#B8770B', ev)}"/>`;
  c += G(T('FINAL EXAM', 0, -233, 34, { fill: '#fff', w: 800, ls: 4 }), { o: 1 - ev }) + G(T('EVALUATION', 0, -233, 34, { fill: '#fff', w: 800, ls: 4 }), { o: ev });
  ROWS.forEach((txt, i) => {
    const y = -160 + i * 92, w = eout(pr(t, ST('a1') + 0.4 + i * 0.7, 0.9));
    c += `<rect x="-222" y="${y - 22}" width="44" height="44" rx="9" fill="#fff" stroke="${C.ink}" stroke-width="4"/>` + T(txt, -158, y - 8, 27, { a: 'start' });
    c += `<rect x="-158" y="${y + 16}" width="${(330 * w * (i % 2 ? .7 : 1)).toFixed(1)}" height="8" rx="4" fill="${C.gray}"/>`;
    c += P(mark(true, 21), -200, y, t, CU['r' + (i + 1)]);
  });
  const pu = pr(t, CU.pass, 0.22);
  if (pu > 0) c += G(`<rect x="-150" y="-52" width="300" height="104" rx="14" fill="#fff" fill-opacity=".9" stroke="${C.teal}" stroke-width="9"/>` + T('PASS', 0, 3, 72, { fill: C.tealD, w: 800, ls: 6 }), { x: 70, y: 226, r: -6, s: lerp(1.9, 1, eout(pu)), o: pu });
  s += P(c, 1250, 520, t, 0.9);
  s += P(chip('in AI: evaluation', { size: 30, bg: C.amber }), 1250, 180, t, CU.evalT + 0.1);
  // score ring
  const so = fade(t, CU.evalIn + 0.3, 0.4);
  if (so > 0) {
    const sc = eio(pr(t, CU.evalIn + 0.8, ST('a3') - CU.evalIn - 1.1));
    let f = `<circle r="92" fill="#fff" stroke="${C.gray}" stroke-width="18"/><circle r="92" fill="none" stroke="${C.teal}" stroke-width="18" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - 0.96 * sc).toFixed(3)}" transform="rotate(-90)"/>`;
    f += T(Math.round(96 * sc) + '%', 0, 3, 52, { w: 800 }) + T('score', 0, 140, 30, { fill: C.tealD });
    s += G(f, { x: 1700, y: 470, o: so });
  }
  return s;
}

/* ---------- beat A3: released model, dials locked ---------- */
function beatLock(t, CU, ST) {
  if (t < CU.brainIn || t > CU.bStart + 0.7) return '';
  let s = bgNight(960, 440);
  const x = clamp(t, CU.brainIn, CU.lock) - CU.brainIn, D = CU.lock - CU.brainIn, r0 = Math.max(0.1, D - 1.3), v = x - r0;
  const phase = x < r0 ? 1.5 * x : 1.5 * r0 + 1.5 * (v - v * v / (2 * 1.3));
  const frozen = eio(pr(t, CU.lock, 0.7));
  s += G(jony(t, 'grad', { mood: 'grin', top: '#44548A', ...DARK }), { x: 215, y: 935, s: 1.0 });
  s += [[300, 560, 13], [372, 520, 19], [458, 486, 26]].map(([px, py, r], i) => P(`<circle r="${r}" fill="#fff" opacity=".9"/>`, px, py, t, CU.brainIn + 0.4 + i * 0.12)).join('');
  let b = brain(t, { frozen, phase, ol: '#FFFFFF', wig: 1 });
  const lu = pr(t, CU.lock - 0.4, 0.4);
  if (lu > 0) b += G(padlock(1 - pr(t, CU.lock - 0.05, 0.1), C.ink), { x: 242, y: lerp(-520, 176, eio(lu)) + (lu >= 1 ? -Math.sin(pr(t, CU.lock, 0.3) * Math.PI) * 10 : 0), s: 1.5 });
  s += G(b, { x: 960, y: 440, s: 1.15 });
  s += G(T('dials still turning...', 960, 820, 32, { fill: '#fff', w: 600, o: .8 }), { o: fade(t, CU.brainIn + 0.5, 0.4) * out(t, CU.lock - 0.5, 0.3) });
  s += P(chip('released model: dials locked', { size: 32, bg: '#243152', fg: '#fff', stroke: '#fff', sw: 3 }), 960, 820, t, CU.lock + 0.35);
  // "the model you actually talk to"
  s += P(speech(230, 140) + T('Hello!', 0, -2, 44, { w: 800 }), 1560, 250, t, CU.talk, { s: 0.9 });
  s += G(T('the model you', 1570, 430, 40, { fill: C.amber }) + T('actually talk to', 1570, 484, 40, { fill: C.amber }), { o: fade(t, CU.talk + 0.3, 0.5) });
  return G(s, { o: fade(t, CU.brainIn, 0.5) });
}

/* ---------- beat B: a doctor, but a generalist ---------- */
function beatB(t, CU, ST) {
  if (t < CU.bStart || t > CU.cStart + 0.7) return '';
  let s = bgLight();
  const listO = out(t, CU.chart - 0.3, 0.35);
  if (listO > 0) {
    let f = P(card(600, 120) + G(mark(true, 32), { x: -235 }) + T('Doctor', -180, 2, 46, { a: 'start', w: 800 }), 1290, 270, t, CU.docBadge);
    f += P(`<rect x="-300" y="-60" width="600" height="120" rx="28" fill="#fff" fill-opacity=".5" stroke="${C.grayD}" stroke-width="5" stroke-dasharray="16 14"/>` + G(heart(26, 'none', C.grayD, 5), { x: -235, y: 2 }) + T('Cardiologist?', -180, 2, 46, { a: 'start', w: 800, fill: C.grayD }), 1290, 420, t, CU.cardio);
    f += G(T('handles most things well:', 1290, 548, 30, { fill: C.tealD }), { o: fade(t, CU.g1 - 0.3, 0.4) });
    [['check-ups', CU.g1, 1130, 625], ['fevers', CU.g2, 1440, 625], ['broken bones', CU.g3, 1130, 715], ['stomach aches', CU.g4, 1440, 715]].forEach(([txt, cue, x, y]) => {
      f += P(chip(txt, { size: 30, bg: '#DDF3EF' }), x, y, t, cue);
    });
    s += G(f, { o: listO });
  }
  // generalist chart
  const co = fade(t, CU.chart, 0.4);
  if (co > 0) {
    let f = P(T('Generalist', 0, 0, 60, { w: 800 }), 1370, 150, t, CU.chart);
    f += P(chip('just like a general-purpose AI model', { size: 28, bg: '#FFE9B8' }), 1370, 222, t, CU.gp);
    const names = ['general', 'kids', 'heart', 'bones', 'skin', 'ER'], hs = [300, 275, 290, 265, 300, 280];
    f += `<line x1="1000" y1="760" x2="1740" y2="760" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
    names.forEach((nm, i) => {
      const x = 1070 + i * 120, h = hs[i] * eout(pr(t, CU.chart + 0.2 + i * 0.12, 0.7));
      f += `<rect x="${x - 40}" y="${(760 - h).toFixed(1)}" width="80" height="${h.toFixed(1)}" rx="10" fill="${i === 2 ? '#F7A8A0' : C.teal}" stroke="${C.ink}" stroke-width="4"/>` + T(nm, x, 792, 24, { w: 600 });
      if (i === 2) f += G(heart(13, C.coral), { x, y: 760 - h + 30, o: pr(t, CU.chart + 1.0, 0.3) });
    });
    const eu = eout(pr(t, CU.expert, 0.6));
    if (eu > 0) {
      f += `<line x1="1000" y1="330" x2="${(1000 + 740 * eu).toFixed(1)}" y2="330" stroke="${C.coral}" stroke-width="6" stroke-dasharray="16 12" stroke-linecap="round"/>`;
      f += G(T('expert level', 1740, 300, 28, { fill: C.coral, a: 'end' }), { o: eu });
      f += G(arrow(1310, 455, 1310, 345, C.coral, 5) + T('?', 1340, 400, 40, { fill: C.coral, w: 800 }), { o: pr(t, CU.expert + 0.5, 0.4) });
    }
    f += G(T('capable at almost everything', 1370, 850, 32, { fill: C.tealD }), { o: fade(t, CU.cap, 0.4) * out(t, CU.expert - 0.1, 0.3) });
    f += G(T('...an expert at nothing in particular', 1370, 850, 32, { fill: C.coral }), { o: fade(t, CU.expert + 0.2, 0.4) });
    s += G(f, { o: co });
  }
  const mood = (t > CU.cardio && t < CU.g1) || t > CU.expert ? 'think' : 'smile';
  s += G(jony(t, 'doctor', { mood }), { x: 520, y: 930 + Math.sin(t * 2) * 2, s: 1.7 });
  return G(s, { o: fade(t, CU.bStart, 0.5) });
}

/* ---------- beat C: chatting isn't learning ---------- */
const PATIENTS = [{ outfit: 'casual', top: '#F4A58A', hair: '#2c1f18', long: true, skin: '#E0A982' }, { outfit: 'teen', top: '#9AD0A0', hair: '#C9B38A' }, { outfit: 'casual', top: '#C9B8E8', hair: '#9AA3B2', glasses: true }];
function beatC(t, CU, ST) {
  if (t < CU.cStart || t > CU.dStart + 0.7) return '';
  let s = bgRoom();
  s += P(chip('chatting is not learning', { size: 38, bg: C.coral, fg: '#fff' }), 760, 190, t, CU.neq);
  // patients walk in, get seen, walk out
  let seen = 0;
  [CU.p1, CU.p2, CU.p3].forEach((st, i) => {
    const u = t - st; if (u >= 1.3) seen++;
    if (u < 0 || u > 2.95) return;
    const uin = eout(pr(u, 0, 0.9)), uout = eio(pr(u, 2.0, 0.9)), x = lerp(lerp(-170, 300, uin), -170, uout), moving = (u < 0.9 || u > 2.0) ? 1 : 0;
    s += G(person(t, { seed: i + 3, mood: u > 1.3 ? 'smile' : 'think', ...PATIENTS[i] }), { x, y: 925 - Math.abs(Math.sin(t * 9.2)) * 11 * moving, s: 1.3 });
    s += P(speech(200, 130) + T('?', 0, -4, 80, { w: 800 }), 250, 320, u, 0.85, { s: 0.62, o: out(u, 1.25, 0.2) });
    s += P(mark(true, 34), 250, 330, u, 1.3, { o: out(u, 2.0, 0.3) });
  });
  s += G(jony(t, 'doctor', { mood: 'smile', armL: 0.25 * Math.max(0, Math.sin(t * 2.1)) }), { x: 640, y: 925 + Math.sin(t * 2) * 2, s: 1.5 });
  // his locked brain
  s += [[812, 455, 12], [880, 425, 17], [962, 400, 23]].map(([px, py, r], i) => P(`<circle r="${r}" fill="#fff" stroke="${C.ink}" stroke-width="4"/>`, px, py, t, CU.cStart + 0.5 + i * 0.12)).join('');
  let b = card(600, 440) + G(brain(t, { frozen: 1, wig: 0 }) + G(padlock(0), { x: 242, y: 176, s: 1.5 }), { y: -5, s: 0.66 });
  s += P(b, 1400, 400, t, CU.cStart + 0.7);
  s += P(chip('patients seen: ' + seen, { size: 32 }), 1400, 690, t, CU.p1 + 1.0);
  s += P(chip('changes to his brain: 0', { size: 32, bg: C.amber }), 1400, 780, t, CU.same);
  return G(s, { o: fade(t, CU.cStart, 0.5) });
}

/* ---------- beat D: one more step to go ---------- */
function beatD(t, CU, ST) {
  if (t < CU.dStart) return '';
  let s = bgLight();
  const glow = fade(t, CU.step, 0.4);
  s += `<rect x="1180" y="720" width="540" height="230" rx="16" fill="#E9D8B4" stroke="${C.ink}" stroke-width="5"/>`;
  s += `<rect x="830" y="826" width="350" height="124" rx="14" fill="${C.amber}" opacity="${(glow * (0.5 + 0.2 * Math.sin(t * 5))).toFixed(3)}" filter="url(#blur)"/>`;
  s += `<rect x="840" y="836" width="340" height="114" rx="14" fill="${mix('#E9D8B4', '#FFD36B', glow)}" stroke="${C.ink}" stroke-width="5"/>`;
  s += G(`<path d="M690 760 Q820 640 990 800" fill="none" stroke="${C.grayD}" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/><path d="M1040 790 Q1180 560 1330 690" fill="none" stroke="${C.grayD}" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>`, { o: fade(t, CU.goal + 0.5, 0.5) });
  s += P(`<circle r="118" fill="#fff" fill-opacity=".6" stroke="${C.coral}" stroke-width="6" stroke-dasharray="16 14"/>` + G(heart(58), { y: 4, s: 1 + 0.07 * Math.sin(t * 6) }), 1450, 430, t, CU.goal);
  s += P(chip('heart specialist', { size: 32, bg: '#fff' }), 1450, 600, t, CU.goal + 0.3);
  s += P(T('One more step to go...', 0, 0, 76, { w: 800 }), 1010, 215, t, CU.step);
  s += G(jony(t, 'doctor', { mood: (t > CU.goal && t < CU.step + 0.4) ? 'think' : 'smile' }), { x: 480, y: 930 + Math.sin(t * 2) * 2, s: 1.6 });
  return G(s, { o: fade(t, CU.dStart, 0.5) });
}

SCENES.s4 = { render(t, CU, ST) { return beatA(t, CU, ST) + beatLock(t, CU, ST) + beatB(t, CU, ST) + beatC(t, CU, ST) + beatD(t, CU, ST); } };
})();
