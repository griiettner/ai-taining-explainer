/* Scene 5: Post-graduation = LoRA. Reference scene: copy its patterns for new scenes. */
(function () {
/* ---------- beat A: the choice ---------- */
function beatA(t, CU, ST) {
  if (t > CU.bStart + 0.7) return '';
  let s = `<rect width="1920" height="1080" fill="${C.bg}"/><ellipse cx="960" cy="965" rx="900" ry="70" fill="#F1E4CB"/>`;
  const uF = eio(pr(t, CU.fork, 0.9)), uAl = eio(pr(t, CU.already, 0.9));
  const forkO = fade(t, CU.fork + 0.2, 0.5) * out(t, CU.already - 0.1, 0.5);
  if (forkO > 0) {
    let f = '';
    for (const d of ['M960 890 C960 730 640 760 440 640', 'M960 890 C960 730 1280 760 1480 640'])
      f += `<path d="${d}" fill="none" stroke="#E7D9BE" stroke-width="56" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="18 24" stroke-linecap="round"/>`;
    // school
    let sc = `<rect x="-150" y="-190" width="300" height="190" fill="#F4A58A" stroke="${C.ink}" stroke-width="5"/><polygon points="-178,-190 0,-282 178,-190" fill="#C8553D" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`;
    sc += `<rect x="-30" y="-92" width="60" height="92" rx="6" fill="#7A4A2E" stroke="${C.ink}" stroke-width="4"/>`;
    for (const wx of [-120, 70]) for (const wy of [-160, -85]) sc += `<rect x="${wx}" y="${wy}" width="50" height="46" rx="5" fill="#CFE8F7" stroke="${C.ink}" stroke-width="4"/>`;
    sc += `<rect x="-62" y="-150" width="124" height="34" rx="6" fill="#fff" stroke="${C.ink}" stroke-width="3"/>` + T('SCHOOL', 0, -132, 22, { ls: 2 });
    sc += `<line x1="0" y1="-282" x2="0" y2="-340" stroke="${C.ink}" stroke-width="5"/><polygon points="0,-340 46,-326 0,-312" fill="${C.teal}" stroke="${C.ink}" stroke-width="3"/>`;
    f += P(sc, 420, 600, t, CU.school);
    f += P(chip('Start over: a whole new degree', { size: 30 }), 420, 225, t, CU.school + 0.5);
    f += P(`<circle r="92" fill="none" stroke="${C.grayD}" stroke-width="6" stroke-dasharray="14 14"/>` + T('?', 0, 4, 120, { fill: C.grayD }), 1480, 470, t, CU.fork + 0.6);
    f += P(chip('+ years of his life', { size: 30, bg: '#FFE9B8' }), 780, 300, t, CU.years);
    f += P(brain(t, { phase: Math.max(0, t - CU.rewrite) * 1.6, wig: 0 }), 760, 448, t, CU.rewrite, { s: 0.4 });
    f += P(chip('rewrite everything', { size: 28 }), 712, 590, t, CU.rewrite + 0.4);
    const su = pr(t, CU.fft, 0.22);
    if (su > 0) f += G(`<rect x="-285" y="-56" width="570" height="112" rx="14" fill="#fff" fill-opacity=".88" stroke="${C.coral}" stroke-width="9"/>` + T('FULL FINE-TUNING', 0, 3, 58, { fill: C.coral, w: 800, ls: 2 }), { x: 430, y: 790, r: -5, s: lerp(1.9, 1, eout(su)), o: su });
    f += P(chip('expensive', { size: 30, bg: '#FFE9B8' }), 250, 905, t, CU.tag1);
    f += P(chip('slow', { size: 30, bg: '#FFE9B8' }), 440, 905, t, CU.tag2);
    f += P(chip('a bit silly', { size: 30, bg: '#FFE9B8' }), 650, 905, t, CU.tag3);
    s += G(f, { o: forkO });
  }
  // thought bubble
  const tbO = out(t, CU.fork - 0.1, 0.4);
  if (tbO > 0) {
    s += G(P(`<circle r="14" fill="#fff" stroke="${C.ink}" stroke-width="4"/>`, 1105, 400, t, CU.thought - 0.25) + P(`<circle r="22" fill="#fff" stroke="${C.ink}" stroke-width="4"/>`, 1160, 350, t, CU.thought - 0.1) +
      P([[-70, 10, 70], [0, -30, 85], [80, 10, 72], [10, 40, 75]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="${C.ink}"/>`).join('') + [[-70, 10, 70], [0, -30, 85], [80, 10, 72], [10, 40, 75]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('') +
        G(heart(52), { x: 5, y: 5, s: 1 + 0.07 * Math.sin(t * 6) }) + G(ecg(1, '#fff', 5), { x: 5, y: 4, s: 0.62 }), 1320, 265, t, CU.thought), { o: tbO });
  }
  // A4: already a doctor
  const a4 = fade(t, CU.already + 0.4, 0.5);
  if (a4 > 0) {
    let f = P(chip('Already a doctor', { size: 42, bg: C.teal, fg: '#fff' }), 1290, 180, t, CU.already + 0.6);
    const rows = [['Knows how to listen', CU.skill1, 310], ['Knows how to examine', CU.skill2, 455], ['Stays calm with a scared patient', CU.skill3, 600]];
    for (const [txt, cue, y] of rows) f += P(card(760, 116) + G(`<circle r="30" fill="${C.teal}" stroke="${C.ink}" stroke-width="4"/>` + check(30), { x: -310 }) + T(txt, -255, 2, 36, { a: 'start' }), 1290, y, t, cue);
    f += P(T('Why relearn all of that?', 0, 0, 62, { fill: C.coral, w: 800 }), 1290, 775, t, CU.why);
    s += G(f, { o: a4 });
  }
  const jx = lerp(960, 560, uAl), jy = lerp(lerp(850, 940, uF), 925, uAl), js = lerp(lerp(1.7, 1.0, uF), 1.75, uAl);
  const mood = (t > CU.school && t < CU.already) ? 'think' : (t > CU.why ? 'think' : 'smile');
  s += G(doctor(t, { mood }), { x: jx, y: jy + Math.sin(t * 2) * 2, s: js });
  return s;
}

/* ---------- beat B: the specialty program ---------- */
function beatB(t, CU, ST) {
  if (t < CU.bStart || t > CU.cStart + 0.7) return '';
  let s = `<rect width="1920" height="1080" fill="#E4F2EF"/><rect y="862" width="1920" height="218" fill="#CDE4DF"/><rect y="856" width="1920" height="10" fill="#B4D3CD"/>`;
  s += `<rect x="90" y="230" width="250" height="300" rx="14" fill="#CFE8F7" stroke="${C.ink}" stroke-width="5"/><line x1="215" y1="230" x2="215" y2="530" stroke="${C.ink}" stroke-width="5"/><line x1="90" y1="380" x2="340" y2="380" stroke="${C.ink}" stroke-width="5"/>`;
  s += G(`<rect x="-290" y="-50" width="580" height="100" rx="50" fill="${C.teal}" stroke="${C.ink}" stroke-width="5"/>` + G(heart(26, '#fff'), { x: -215, y: 2, s: 1 + .08 * Math.sin(t * 6) }) + T('CARDIOLOGY', 30, 3, 46, { fill: '#fff', w: 800, ls: 5 }), { x: 960, y: 112 });
  const tO = out(t, ST('b2') - 0.3, 0.4);
  s += G(P(T('Post-graduation', 0, 0, 96, { w: 800 }), 1250, 400, t, CU.postgrad) + G(T('a specialty program', 1250, 505, 50, { fill: C.tealD }), { o: fade(t, CU.spec, 0.5) }), { o: tO });
  // heart cases
  const cO = fade(t, CU.cases - 0.2, 0.4) * out(t, ST('b3') - 0.35, 0.35);
  if (cO > 0) {
    let f = T('heart cases seen', 1420, 350, 34, { fill: C.tealD });
    f += T(String(Math.round(300 * eio(pr(t, CU.cases, ST('b3') - CU.cases - 0.6)))), 1420, 440, 112, { fill: C.coral, w: 800 });
    for (let i = 0; i < 12; i++) {
      const u = eout(pr(t, CU.cases + i * 0.42, 0.7)); if (u <= 0) continue;
      const cc = `<rect x="-95" y="-65" width="190" height="130" rx="16" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>` + G(heart(17), { x: -58, y: -28 }) + `<rect x="-28" y="-40" width="100" height="10" rx="5" fill="${C.gray}"/><rect x="-28" y="-22" width="70" height="10" rx="5" fill="${C.gray}"/>` + G(ecg(1, C.coral, 4), { x: 0, y: 30, s: 1.15 });
      f += G(cc, { x: lerp(2080, 1420, u), y: lerp(520 + (i * 53) % 200, 700 - i * 6, u), r: lerp(25, (i * 37) % 21 - 10, u) });
    }
    s += G(f, { o: cO });
  }
  // lessons
  const lessons = [['What to look for in an ECG', CU.l1, 270], ['What to worry about first', CU.l2, 450], ['How to explain a scary diagnosis', CU.l3, 630]];
  lessons.forEach(([txt, cue, y], i) => {
    const u = eout(pr(t, cue, 0.55)); if (u <= 0) return;
    let ic = '';
    if (i === 0) ic = `<rect x="-62" y="-44" width="124" height="88" rx="12" fill="#1F2A44"/>` + G(ecg(pr(t, cue + 0.2, 1.3), '#5BE3B5', 4.5), { s: 0.88 });
    if (i === 1) ic = `<circle r="44" fill="${C.coral}" stroke="${C.ink}" stroke-width="4"/>` + T('1', 0, 3, 56, { fill: '#fff', w: 800 });
    if (i === 2) ic = `<path d="M-56 -40 h112 a14 14 0 0 1 14 14 v44 a14 14 0 0 1 -14 14 h-66 l-26 26 v-26 h-20 a14 14 0 0 1 -14 -14 v-44 a14 14 0 0 1 14 -14 z" fill="#fff" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>` + G(heart(22), { y: -6 });
    s += G(card(780, 150) + G(ic, { x: -295 }) + T(txt, -205, 2, 34, { a: 'start' }), { x: 1430 + (1 - u) * 240, y, o: u });
  });
  // characters
  const uw = eout(pr(t, ST('b1') - 0.25, 2.6));
  s += G(doctor(t, { mood: 'smile' }), { x: lerp(-170, 520, uw), y: 925 - Math.abs(Math.sin(t * 9.2)) * 12 * (1 - uw), s: 1.5 });
  const us = eout(pr(t, CU.senior - 0.1, 1.3));
  if (us > 0) {
    s += G(doctor(t, { hair: '#9AA3B2', skin: '#E0A982', glasses: true, bun: true, seed: 2, shirt: C.coral }), { x: lerp(2150, 860, us), y: 925 + Math.sin(t * 2 + 1) * 2, s: 1.5 });
    s += G(chip('Dr. Rivera, cardiologist', { size: 27 }), { x: 860, y: 268, o: fade(t, CU.senior + 1.3, 0.5) * out(t, ST('b3') - 0.4, 0.35) });
  }
  return G(s, { o: fade(t, CU.bStart, 0.5) });
}

/* ---------- beat C + D: inside Jony's head, then LoRA ---------- */
function beatCD(t, CU, ST) {
  if (t < CU.cStart || t > CU.eStart + 0.7) return '';
  let s = `<rect width="1920" height="1080" fill="${C.night}"/><circle cx="900" cy="450" r="760" fill="url(#gNight)"/>`;
  const u3 = eio(pr(t, CU.d3, 0.9));
  const bx = lerp(900, 960, u3), by = lerp(450, 440, u3), bs = lerp(1.2, 0.8, u3);
  const frozen = eio(pr(t, CU.lock, 0.7));
  const pre3 = out(t, CU.d3 - 0.1, 0.5);
  // Jony and thought dots
  s += G(doctor(t, { mood: 'smile', legs: '#5A6C9C', shoes: '#8A6A55' }), { x: 215, y: 935, s: 1.0, o: pre3 });
  s += G([[300, 560, 13], [372, 520, 19], [458, 486, 26]].map(([x, y, r], i) => P(`<circle r="${r}" fill="#fff" opacity=".9"/>`, x, y, t, CU.cStart + 0.5 + i * 0.15)).join(''), { o: pre3 });
  // brain
  const sweep = t - CU.pass - 0.75;
  let b = brain(t, { frozen, ol: '#FFFFFF', sweep, wig: 1 });
  const lu = pr(t, CU.lock - 0.4, 0.4);
  if (lu > 0) b += G(padlock(1 - pr(t, CU.lock - 0.05, 0.1), C.ink), { x: 242, y: lerp(-520, 176, eio(lu)) + (lu >= 1 ? -Math.sin(pr(t, CU.lock, 0.3) * Math.PI) * 10 : 0), s: 1.5 });
  if (t > CU.freeze) for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.3; b += P(star(11, '#DFF3FF'), Math.cos(a) * 330, Math.sin(a) * 270, t, CU.freeze + i * 0.07, { o: 0.9 * out(t, CU.d3 + 0.6, 0.6) }); }
  s += G(b, { x: bx, y: by, s: bs });
  // the LoRA layer
  const lyU = pr(t, CU.layer, 1.0);
  if (lyU > 0) {
    const ph = Math.max(0, t - CU.layer - 1.0) * 0.45 + Math.max(0, t - CU.attach) * 1.1;
    const pulse = Math.sin(pr(t, CU.attach, 0.6) * Math.PI) * 0.12 + Math.sin(pr(t, CU.nudge, 0.7) * Math.PI) * 0.12 + Math.sin(pr(t, CU.trainonly, 0.6) * Math.PI) * 0.1;
    s += G(loraLayer(t, { phase: ph, glow: 0.6 + 0.35 * Math.sin(t * 3) + pulse * 4 }), { x: bx, y: lerp(-160, by - 222 * bs, back(lyU)), s: bs * 0.95 * (1 + pulse), r: -4 });
  }
  // labels under the brain
  s += P(chip('foundations: unchanged', { size: 32, bg: '#243152', fg: '#fff', stroke: '#fff', sw: 3 }), 900, 815, t, CU.lock + 0.35, { o: out(t, CU.freeze - 0.3, 0.3) });
  s += P(chip('original dials: frozen', { size: 32, bg: '#DFF3FF', fg: C.ink, stroke: '#fff', sw: 3 }), 900, 815, t, CU.freeze, { o: pre3 });
  // right column: layer label, C2 tags
  const labA = fade(t, CU.layer + 1.1, 0.4) * out(t, CU.attach - 0.3, 0.3), labB = fade(t, CU.attach, 0.4) * pre3;
  s += G(T('the specialty layer', 1262, 172, 36, { fill: C.amber, a: 'start' }), { o: labA });
  s += G(T('new dials: the only ones we train', 1262, 172, 32, { fill: C.amber, a: 'start' }), { o: labB });
  const tagO = out(t, ST('d1') - 0.4, 0.4);
  [['specialized knowledge', CU.t1, 340], ['specialized habits', CU.t2, 432], ['specialized thinking', CU.t3, 524]].forEach(([x, cue, y]) => {
    s += P(chip(x, { size: 32, bg: '#243152', fg: '#fff', stroke: C.amber, sw: 3 }), 1570, y, t, cue, { o: tagO });
  });
  // LoRA title
  const tu = eio(pr(t, CU.sizebar - 0.7, 0.6));
  const tx = lerp(lerp(1570, 1570, tu), 960, u3), ty = lerp(lerp(400, 300, tu), 100, u3), tsz = lerp(lerp(1, 0.62, tu), 0.4, u3);
  s += P(T('LoRA', 0, 0, 190, { fill: C.amber, w: 800 }) + G(T('Low-Rank Adaptation', 0, 118, 38, { fill: '#fff', w: 600, o: 0.8 }), { o: fade(t, CU.lora + 0.5, 0.5) * (1 - u3) }), tx, ty, t, CU.lora, { s: tsz });
  // size comparison
  const sb = fade(t, CU.sizebar, 0.4) * pre3;
  if (sb > 0) {
    let f = T('original model', 1320, 462, 28, { fill: '#fff', a: 'start', w: 600, o: .85 });
    f += `<rect x="1320" y="486" width="${(480 * eout(pr(t, CU.sizebar, 0.9))).toFixed(1)}" height="46" rx="10" fill="#8E9AB0"/>`;
    const su = pr(t, CU.sizebar + 1.3, 0.4);
    if (su > 0) f += G(T('LoRA add-on: often under 1%', 1320, 588, 28, { fill: C.amber, a: 'start' }) + `<rect x="1317" y="606" width="12" height="58" rx="4" fill="${C.amber}" opacity=".5" filter="url(#blur)"/><rect x="1320" y="612" width="6" height="46" rx="2" fill="${C.amber}"/>` + arrow(1400, 635, 1342, 635, C.amber, 5), { o: su });
    s += G(f, { o: sb });
  }
  // D3 flow diagram
  if (t > CU.d3) {
    s += P(`<path d="M-95 -80 h190 a22 22 0 0 1 22 22 v96 a22 22 0 0 1 -22 22 h-110 l-44 40 v-40 h-36 a22 22 0 0 1 -22 -22 v-96 a22 22 0 0 1 22 -22 z" fill="#fff" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>` + T('?', 0, -8, 110, { w: 800 }), 300, 440, t, CU.q);
    s += G(T('a question comes in', 300, 590, 28, { fill: '#fff', w: 600, o: .85 }), { o: fade(t, CU.q + 0.3, 0.4) });
    s += G(`<line x1="440" y1="440" x2="700" y2="440" stroke="#fff" stroke-width="5" stroke-dasharray="4 18" stroke-linecap="round" opacity=".6"/>`, { o: fade(t, CU.q + 0.4, 0.4) });
    const pu = pr(t, CU.pass, 0.8);
    if (pu > 0 && pu < 1) s += `<circle cx="${lerp(440, 720, eio(pu))}" cy="440" r="15" fill="#fff"/>`;
    const gu = eout(pr(t, CU.pass + 1.5, 0.7));
    if (gu > 0) s += G(arrow(1215, 440, lerp(1215, 1640, gu), 440, '#8E9AB0', 6, '14 14') + G(T('general answer', 1500, 492, 28, { fill: '#AEB8C8', w: 600 }), { o: pr(t, CU.pass + 2.0, 0.4) }), { o: 0.9 });
    const nu = pr(t, CU.nudge, 1.0);
    if (nu > 0) {
      const ang = -24 * back(nu) * Math.PI / 180, L = 430 * eout(pr(t, CU.nudge, 0.5));
      s += arrow(1215, 440, 1215 + Math.cos(ang) * L, 440 + Math.sin(ang) * L, C.amber, 10);
      s += P(G(heart(36), { s: 1 + .08 * Math.sin(t * 6) }), 1690, 240, t, CU.nudge + 0.8);
      s += G(T("the specialist's answer", 1650, 160, 30, { fill: C.amber }), { o: fade(t, CU.nudge + 1.0, 0.4) });
      s += `<path d="M1178 268 Q1240 320 1222 410" fill="none" stroke="${C.amber}" stroke-width="5" stroke-dasharray="3 13" stroke-linecap="round" opacity="${fade(t, CU.nudge, 0.4).toFixed(3)}"/>`;
    }
    s += G(T('Same brain. A slightly different instinct.', 960, 800, 54, { fill: '#fff' }), { o: fade(t, CU.same, 0.6), y: (1 - fade(t, CU.same, 0.6)) * 20 });
  }
  return G(s, { o: fade(t, CU.cStart, 0.5) });
}

/* ---------- beat E: why it's useful ---------- */
function beatE(t, CU, ST) {
  if (t < CU.eStart) return '';
  let s = `<rect width="1920" height="1080" fill="${C.bg}"/><ellipse cx="960" cy="965" rx="900" ry="70" fill="#F1E4CB"/>`;
  const e1O = out(t, CU.e2 - 0.1, 0.4);
  if (e1O > 0) {
    let f = G(T("Why it's so useful", 960, 170, 68, { w: 800 }), { o: fade(t, ST('e1') + 0.3, 0.5) });
    const sub = (a, b) => T(a, 0, 112, 28, { fill: C.grayD, w: 600 }) + T(b, 0, 150, 28, { fill: C.grayD, w: 600 });
    f += P(card(440, 440) + G(`<circle r="74" fill="${C.amber}" stroke="${C.ink}" stroke-width="5"/><circle r="56" fill="none" stroke="${C.ink}" stroke-width="3" opacity=".35"/>` + T('$', 0, 4, 84, { w: 800 }), { y: -95 }) + T('Cheap', 0, 42, 58, { w: 800 }) + sub('train a sliver,', 'not the whole brain'), 440, 530, t, CU.cheap);
    f += P(card(440, 440) + G(`<polygon points="14,-86 -52,10 -6,10 -22,86 54,-18 6,-18" fill="${C.amber}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`, { y: -95 }) + T('Fast', 0, 42, 58, { w: 800 }) + sub('a fraction of the', 'training time'), 960, 530, t, CU.fast);
    let fc = card(440, 440) + G(`<path d="M-56 -80 h76 l40 40 v120 h-116 z" fill="#fff" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M20 -80 v40 h40" fill="${C.gray}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>` + G(heart(22), { x: 0, y: 22 }), { y: -95 }) + T('Small file', 0, 42, 58, { w: 800 });
    [['keep', CU.keep, -135], ['share', CU.share, -8], ['swap', CU.swapw, 128]].forEach(([w, cue, x]) => { fc += P(chip(w, { size: 26, bg: '#DDF3EF', sw: 3, padX: 20 }), x, 132, t, cue); });
    f += P(fc, 1480, 530, t, CU.file);
    s += G(f, { o: e1O });
  }
  if (t > CU.e2) {
    const o2 = fade(t, CU.e2 + 0.1, 0.5), sw = eio(pr(t, CU.swap, 0.9));
    let f = '';
    // diploma
    const dg = fade(t, CU.diploma, 0.5);
    let dp = `<rect x="-170" y="-135" width="340" height="270" rx="20" fill="${C.amber}" opacity="${(dg * (0.55 + 0.25 * Math.sin(t * 5))).toFixed(3)}" filter="url(#blur)"/>`;
    dp += `<rect x="-150" y="-115" width="300" height="230" rx="8" fill="#FFFDF4" stroke="#8B5E34" stroke-width="13"/>` + T('DIPLOMA', 0, -62, 32, { w: 800, ls: 4 }) + T('Dr. Jony', 0, -12, 34, { fill: C.tealD }) + `<rect x="-90" y="22" width="180" height="8" rx="4" fill="${C.gray}"/><rect x="-66" y="42" width="132" height="8" rx="4" fill="${C.gray}"/><circle cx="96" cy="66" r="24" fill="${C.coral}" stroke="${C.ink}" stroke-width="4"/>` + G(star(11, '#fff'), { x: 96, y: 66 });
    f += P(dp, 300, 400, t, CU.e2 + 0.2);
    f += P(chip('diploma: untouched', { size: 30, bg: C.teal, fg: '#fff' }), 300, 585, t, CU.diploma + 0.2);
    // shelf
    let sh = `<rect x="-260" y="-115" width="520" height="230" rx="30" fill="#F1E4CB" stroke="${C.ink}" stroke-width="4"/>` + T('specialty add-ons', 0, -150, 30, { fill: C.tealD });
    [['Cardiology', -160], ['Pediatrics', 0], ['Emergency', 160]].forEach(([n, x]) => { sh += `<circle cx="${x}" cy="-15" r="50" fill="#fff" fill-opacity=".5" stroke="${C.grayD}" stroke-width="4" stroke-dasharray="9 9"/>` + T(n, x, 68, 24, { fill: C.ink, w: 600 }); });
    sh += G(badge('er', 44), { x: 160, y: -15 });
    f += P(sh, 1490, 545, t, CU.e2 + 0.4);
    // Jony and the badges
    const jy = lerp(1560, 930, eout(pr(t, CU.e2, 0.8)));
    f += G(doctor(t, { mood: 'smile' }), { x: 860, y: jy + Math.sin(t * 2) * 2, s: 1.9 });
    const coat = [928, jy - 372], slotC = [1330, 530], slotP = [1490, 530], arc = Math.sin(sw * Math.PI);
    const shelfIn = pop(t, CU.e2 + 0.4) > 0 ? 1 : 0;
    f += G(badge('cardio', 40), { x: lerp(coat[0], slotC[0], sw), y: lerp(coat[1], slotC[1], sw) - arc * 190, s: lerp(38, 44, sw) / 40 });
    if (shelfIn) f += G(badge('peds', 40), { x: lerp(slotP[0], coat[0], sw), y: lerp(slotP[1], coat[1], sw) - arc * 300, s: lerp(44, 38, sw) / 40 * Math.min(1, pop(t, CU.e2 + 0.5)) });
    f += G(chip('Cardiology today', { size: 40, bg: C.coral, fg: '#fff' }), { x: 860, y: 140, o: fade(t, CU.e2 + 0.6, 0.4) * out(t, CU.swap + 0.2, 0.3) });
    f += G(chip('Pediatrics tomorrow', { size: 40, bg: C.blue, fg: '#fff' }), { x: 860, y: 140, o: fade(t, CU.swap + 0.5, 0.4) });
    f += G(T('Same Jony.', 1490, 770, 46, { w: 800 }) + T('New specialty.', 1490, 830, 46, { w: 800, fill: C.tealD }), { o: fade(t, CU.newspec, 0.5) });
    s += G(f, { o: o2 });
  }
  return G(s, { o: fade(t, CU.eStart, 0.5) });
}


SCENES.s5 = { render(t, CU, ST) { return beatA(t, CU, ST) + beatB(t, CU, ST) + beatCD(t, CU, ST) + beatE(t, CU, ST); } };
})();
