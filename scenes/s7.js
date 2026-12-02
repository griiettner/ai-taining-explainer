/* Scene 7: The hospital = Harness. */
(function () {
const RIVERA = { outfit: 'doctor', hair: '#9AA3B2', skin: '#E0A982', glasses: true, bun: true, shirt: C.coral, seed: 2 };

/* ---------- local icons (around the origin) ---------- */
const hosp = () => {
  let s = `<rect x="-70" y="-150" width="140" height="70" rx="8" fill="#fff" stroke="${C.ink}" stroke-width="5"/><rect x="-150" y="-90" width="300" height="210" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="5"/>`;
  s += `<rect x="-9" y="-140" width="18" height="50" rx="3" fill="${C.coral}"/><rect x="-25" y="-124" width="50" height="18" rx="3" fill="${C.coral}"/>`;
  for (const x of [-118, -58, 22, 82]) for (const y of [-62, 2]) s += `<rect x="${x}" y="${y}" width="36" height="40" rx="5" fill="#CFE8F7" stroke="${C.ink}" stroke-width="3.5"/>`;
  return s + `<rect x="-26" y="60" width="52" height="60" rx="5" fill="${C.teal}" stroke="${C.ink}" stroke-width="4"/>`;
};
const bottle = () => `<rect x="-28" y="-18" width="56" height="70" rx="10" fill="${C.amber}" stroke="${C.ink}" stroke-width="4"/><rect x="-32" y="-46" width="64" height="28" rx="7" fill="#fff" stroke="${C.ink}" stroke-width="4"/><rect x="-18" y="2" width="36" height="26" rx="4" fill="#fff" opacity=".9"/>` + G(mark(true, 19), { x: 30, y: 44 });
const warn = () => `<polygon points="0,-52 58,46 -58,46" fill="${C.amber}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/><rect x="-5" y="-22" width="10" height="38" rx="5" fill="${C.ink}"/><circle cx="0" cy="29" r="6.5" fill="${C.ink}"/>`;
const clip = (u = 1) => { let s = `<rect x="-44" y="-52" width="88" height="110" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="4"/><rect x="-20" y="-62" width="40" height="20" rx="6" fill="${C.gray}" stroke="${C.ink}" stroke-width="4"/>`;
  [-22, 4, 30].forEach((y, i) => { s += `<rect x="-8" y="${y - 4}" width="40" height="8" rx="4" fill="${C.gray}"/>` + G(check(20, C.teal), { x: -26, y, o: clamp(u * 3 - i) }); }); return s; };
const heads = () => [[-40, 16, '#4A3222', C.skin], [40, 16, '#2c1f18', '#C98E66'], [0, -26, '#C9853A', '#F2C29B']].map(([x, y, h, sk]) =>
  `<circle cx="${x}" cy="${y}" r="26" fill="${sk}" stroke="${C.ink}" stroke-width="4"/><path d="M${x - 26} ${y - 3} C${x - 28} ${y - 36} ${x + 28} ${y - 36} ${x + 26} ${y - 3} C${x + 12} ${y - 16} ${x - 12} ${y - 16} ${x - 26} ${y - 3} Z" fill="${h}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><circle cx="${x - 9}" cy="${y + 4}" r="3" fill="${C.ink}"/><circle cx="${x + 9}" cy="${y + 4}" r="3" fill="${C.ink}"/><path d="M${x - 8} ${y + 13} Q${x} ${y + 19} ${x + 8} ${y + 13}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`).join('');
const calc = () => { let s = `<rect x="-40" y="-54" width="80" height="108" rx="12" fill="${C.ink}"/><rect x="-28" y="-42" width="56" height="26" rx="5" fill="#8EE6CF"/>`;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += `<rect x="${-28 + c * 21}" y="${-8 + r * 19}" width="14" height="13" rx="3" fill="${r === 2 && c === 2 ? C.amber : '#fff'}"/>`; return s; };
const gear = () => { let s = ''; for (let i = 0; i < 8; i++) s += `<rect x="-6" y="-33" width="12" height="16" rx="3" fill="${C.grayD}" stroke="${C.ink}" stroke-width="3" transform="rotate(${i * 45})"/>`;
  return s + `<circle r="22" fill="${C.gray}" stroke="${C.ink}" stroke-width="4"/><circle r="8" fill="#fff" stroke="${C.ink}" stroke-width="3"/>`; };
const pages = () => G(paper(150, 190, 5), { x: -9, y: -3, s: 0.3, r: -9 }) + G(paper(150, 190, 5), { x: 9, y: 4, s: 0.3, r: 7 });
const miniBrain = (fill = '#F8BBC6') => LOBES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 22}" fill="${C.ink}"/>`).join('') + LOBES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');
const twoBrains = () => G(miniBrain('#BFD7FF'), { x: -12, y: -8, s: 0.075 }) + G(miniBrain('#F8BBC6'), { x: 12, y: 9, s: 0.075 });
const tree = () => `<line x1="0" y1="-20" x2="-26" y2="20" stroke="${C.ink}" stroke-width="4"/><line x1="0" y1="-20" x2="0" y2="20" stroke="${C.ink}" stroke-width="4"/><line x1="0" y1="-20" x2="26" y2="20" stroke="${C.ink}" stroke-width="4"/><circle cx="0" cy="-22" r="12" fill="${C.amber}" stroke="${C.ink}" stroke-width="4"/>` + [-26, 0, 26].map(x => `<circle cx="${x}" cy="22" r="10" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>`).join('');
const noEntry = () => `<circle r="30" fill="${C.coral}" stroke="${C.ink}" stroke-width="4"/><rect x="-18" y="-6" width="36" height="12" rx="4" fill="#fff"/>`;

/* ---------- beat A: eager Jony, then the doubt ---------- */
function beatA(t, CU, ST) {
  if (t > CU.pull + 0.9) return '';
  let s = bgRoom();
  s += `<rect x="230" y="270" width="200" height="150" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="5"/>` + G(heart(34), { x: 330, y: 348 });
  s += `<rect x="1490" y="300" width="250" height="560" rx="10" fill="#F3D9A8" stroke="${C.ink}" stroke-width="5"/><rect x="1530" y="350" width="170" height="150" rx="8" fill="#CFE8F7" stroke="${C.ink}" stroke-width="4"/><circle cx="1522" cy="610" r="13" fill="${C.amber}" stroke="${C.ink}" stroke-width="4"/>`;
  s += G(chip('Patient room', { size: 28 }), { x: 1615, y: 250 });
  const walk = eout(pr(t, ST('a1') - 0.3, 4.4)), jx = lerp(-190, 1170, walk);
  const doubt = t > CU.doubt;
  const jy = 925 - Math.abs(Math.sin(t * 9.2)) * 12 * (1 - walk);
  s += G(jony(t, 'doctor', { mood: doubt ? 'think' : 'grin', armR: 0.3 }), { x: jx, y: jy, s: 1.5 });
  s += G(paper(150, 190, 5), { x: jx + 232, y: jy - 280, s: 0.5, r: 10 });
  s += P(T('?', 0, 0, 130, { fill: C.coral, w: 800 }), jx - 10, 262, t, CU.doubt, { r: Math.sin(t * 3) * 6 });
  const wu = pr(t, CU.wrong, 0.25);
  if (wu > 0) s += G(T('What if', 0, -52, 96, { fill: C.coral, w: 800 }) + T("I'm wrong?", 0, 56, 96, { fill: C.coral, w: 800 }), { x: 560, y: 590, s: lerp(1.7, 1, eout(wu)), o: wu, r: -4 });
  const z = eio(pr(t, CU.pull, 0.8)), sc = lerp(1, 0.42, z);
  return G(s, { x: 960 * (1 - sc), y: 600 * (1 - sc), s: sc, o: 1 - z });
}

/* ---------- beat B: pull back, the hospital's safeguards ---------- */
const STATIONS = [
  ['pharm', 350, 300, 'Pharmacist', 'a second look', () => bottle()],
  ['alert', 350, 525, 'Alert system', 'flags risky combos', () => warn()],
  ['check', 350, 750, 'Checklist', 'before every surgery', (t, cue) => clip(pr(t, cue + 0.1, 0.8))],
  ['docs', 1570, 300, 'Other doctors', 'reason it through', () => G(heads(), { x: -6, s: 0.86 })],
  ['lab', 1570, 525, 'The lab', 'does the math', () => calc()],
  ['senior', 1570, 750, 'Senior doctor', 'signs off big calls', t => G(person(t, RIVERA), { y: 70, s: 0.34 })],
];
function beatB(t, CU, ST) {
  if (t < CU.pull || t > CU.cStart + 0.7) return '';
  let s = `<rect width="1920" height="1080" fill="${C.mint}"/><rect x="70" y="118" width="1780" height="805" rx="44" fill="#F6FBFA" stroke="${C.ink}" stroke-width="5"/>`;
  s += `<circle cx="960" cy="118" r="36" fill="#fff" stroke="${C.ink}" stroke-width="5"/><rect x="954" y="96" width="12" height="44" rx="3" fill="${C.coral}"/><rect x="938" y="112" width="44" height="12" rx="3" fill="${C.coral}"/>`;
  s += P(chip('HOSPITAL POLICY', { size: 24, bg: C.amber, sw: 3 }), 960, 186, t, CU.policy - 0.5);
  s += G(T('Nobody relies on memory or willpower', 960, 236, 34), { o: fade(t, CU.policy, 0.5) });
  const cx = 960, cy = 570;
  STATIONS.forEach(([key, x, y, head, sub, icon], i) => {
    const cue = CU[key], lit = fade(t, cue, 0.3), pulse = Math.sin(pr(t, cue, 0.5) * Math.PI) * 0.07;
    const bad = key === 'lab' ? Math.sin(pr(t, CU.oops, 1.6) * Math.PI) : 0;
    const side = x < 960 ? 1 : -1, ex = x + side * 232;
    s += `<line x1="${ex}" y1="${y}" x2="${cx - side * 150}" y2="${cy + (y - cy) * 0.25}" stroke="${bad > 0.05 ? C.coral : mix('#C4CFD6', C.teal, lit)}" stroke-width="${5 + lit}" stroke-dasharray="4 14" stroke-linecap="round" opacity="${fade(t, CU.pull + 0.4 + i * 0.08, 0.4).toFixed(3)}"/>`;
    let c = `<rect x="-230" y="-95" width="460" height="190" rx="26" fill="${mix('#E9EEF0', C.paper, lit)}" stroke="${bad > 0.05 ? C.coral : mix('#AEB8C4', C.ink, lit)}" stroke-width="${bad > 0.05 ? 7 : 4}" filter="url(#sh)"/>`;
    c += G(G(icon(t, cue), { x: -150 }) + T(head, -78, -24, 34, { a: 'start' }) + T(sub, -78, 22, 25, { a: 'start', w: 600, fill: C.grayD }), { o: lerp(0.38, 1, lit) });
    c += P(mark(true, 22), 208, -78, t, cue + 0.25);
    if (key === 'senior') c += `<path d="M-74 62 q14 -22 26 0 t26 0 t26 0 t26 -6 l34 -8" fill="none" stroke="${C.coral}" stroke-width="4.5" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - pr(t, cue, 0.6)).toFixed(3)}"/>`;
    if (key === 'lab') c += P(mark(false, 24), -208, -78, t, CU.oops, { o: out(t, CU.retry + 1.6, 0.4) });
    s += G(c, { x, y, s: pop(t, CU.pull + 0.25 + i * 0.08) * (1 + pulse) });
  });
  // the "try again" loop
  const ru = pr(t, CU.retry, 0.9);
  if (ru > 0) {
    s += `<path d="M997.3 358.3 A215 215 0 1 1 852.5 383.8" fill="none" stroke="${C.coral}" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - eio(ru)).toFixed(3)}"/>`;
    s += G(`<polygon points="26,0 -10,-18 -10,18" fill="${C.coral}"/>`, { x: 852.5, y: 383.8, r: -30, s: pop(t, CU.retry + 0.8, 0.3) });
    s += P(chip('try again', { size: 32, bg: C.coral, fg: '#fff' }), 960, 846, t, CU.retry + 0.9);
  }
  const mood = (t > CU.oops && t < CU.retry + 0.9) ? 'oh' : 'smile';
  s += G(jony(t, 'doctor', { mood }), { x: cx, y: 760 + Math.sin(t * 2) * 2, s: lerp(0.6, 1.0, eout(pr(t, CU.pull, 0.8))) });
  return s;
}

/* ---------- beat C: the harness around the model ---------- */
const NODES = [
  ['tools', 400, 345, 'tools', gear], ['documents', 400, 570, 'documents', pages], ['models', 430, 795, 'other models', twoBrains],
  ['agents', 1490, 795, 'sub-agents', tree], ['checks', 1520, 570, 'output checks', () => mark(true, 30)], ['limits', 1520, 345, 'limits', noEntry],
];
function beatC(t, CU, ST) {
  if (t < CU.cStart || t > CU.dStart + 0.7) return '';
  const bx = 960, by = 545, R = 235;
  let s = bgNight(bx, by);
  s += P(T('HARNESS', 0, 0, 112, { fill: C.amber, w: 800, ls: 6 }), 960, 142, t, CU.title);
  s += G(T("everything around the model that isn't the model", 960, 226, 30, { fill: '#fff', w: 600, o: 0.85 }), { o: fade(t, CU.around, 0.5) });
  const boom = Math.sin(pr(t, CU.built, 0.7) * Math.PI) * 0.06;
  NODES.forEach(([key, x, y, label, icon]) => {
    const cue = CU[key], a = Math.atan2(y - by, x - bx), o = fade(t, cue + 0.15, 0.4);
    s += `<line x1="${(x - Math.cos(a) * 62).toFixed(1)}" y1="${(y - Math.sin(a) * 62).toFixed(1)}" x2="${(bx + Math.cos(a) * (R + 16)).toFixed(1)}" y2="${(by + Math.sin(a) * (R + 16)).toFixed(1)}" stroke="#fff" stroke-width="4" stroke-dasharray="3 13" stroke-linecap="round" opacity="${(o * 0.55).toFixed(3)}"/>`;
    s += P(`<circle r="54" fill="#fff" stroke="${C.amber}" stroke-width="6"/>` + icon(), x, y, t, cue, { s: 1 + boom });
    s += G(T(label, x, y + 84, 28, { fill: '#fff' }), { o });
  });
  // the try / verify / retry ring
  const lu = fade(t, CU.loop, 0.8);
  if (lu > 0) {
    let ring = `<circle r="${R}" fill="none" stroke="${C.amber}" stroke-width="7" stroke-dasharray="20 18" stroke-linecap="round"/>`;
    for (const k of [0, 180, 270]) { const a = k * Math.PI / 180; ring += G(`<polygon points="20,0 -12,-15 -12,15" fill="${C.amber}"/>`, { x: Math.cos(a) * R, y: Math.sin(a) * R, r: k + 90 }); }
    s += G(ring, { x: bx, y: by, r: (t - CU.loop) * 14, o: lu, s: lerp(0.86, 1, lu) + boom });
    [['try', -90, 'try'], ['verify', 50, 'verify'], ['rtry', 130, 'retry']].forEach(([key, k, lab]) => { const a = k * Math.PI / 180;
      s += P(chip(lab, { size: 28, bg: C.amber, fg: C.ink, stroke: '#fff', sw: 3, padX: 20 }), bx + Math.cos(a) * R, by + Math.sin(a) * R, t, CU[key]); });
  }
  s += G(brain(t, { frozen: 1, ol: '#FFFFFF', wig: 0 }) + G(padlock(0), { x: 242, y: 176, s: 1.5 }), { x: bx, y: by - 14, s: 0.6 * Math.min(1, pop(t, CU.cStart + 0.3, 0.5)) });
  s += G(chip('the model', { size: 22, bg: '#243152', fg: '#fff', stroke: '#fff', sw: 2.5, padX: 16 }), { x: bx, y: by + 168, o: fade(t, CU.around + 0.6, 0.4) });
  s += P(chip("built an agent loop? you've built a harness", { size: 28, bg: C.amber, fg: C.ink, stroke: '#fff', sw: 3 }), 960, 898, t, CU.built);
  return G(s, { o: fade(t, CU.cStart, 0.5) });
}

/* ---------- beat D: mistakes get caught; great doctor + great hospital ---------- */
function beatD(t, CU, ST) {
  if (t < CU.dStart) return '';
  let s = bgLight();
  const g = fade(t, CU.great, 0.5);
  // d1: a mistake flies out and is caught
  const d1o = out(t, CU.great - 0.1, 0.4);
  if (d1o > 0) {
    const mu = eio(pr(t, CU.mistake + 0.5, CU.caught - CU.mistake - 0.5)), caught = pr(t, CU.caught, 0.3);
    let f = `<line x1="900" y1="540" x2="1560" y2="540" stroke="${C.gray}" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round" opacity="${fade(t, CU.mistake, 0.4).toFixed(3)}"/>`;
    f += P(G(person(t, { outfit: 'patient', hair: '#C9B38A', mood: 'smile', seed: 4 }), { s: 1.15 }), 1650, 925, t, CU.dStart + 0.3);
    f += P(`<path d="M0 -92 L78 -62 V6 C78 56 40 86 0 100 C-40 86 -78 56 -78 6 V-62 Z" fill="${C.teal}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>` + check(64), 1250, 540, t, CU.shield, { s: 1 + Math.sin(caught * Math.PI) * 0.15 });
    f += P(mark(false, 44), lerp(880, 1160, mu), 540 - Math.sin(mu * Math.PI) * 70, t, CU.mistake, { s: 1 - caught * 0.45, o: 1 - caught * 0.55 });
    f += G(T('a mistake', lerp(880, 1160, mu), 620 - Math.sin(mu * Math.PI) * 70, 28, { fill: C.coral }), { o: fade(t, CU.mistake + 0.2, 0.3) * (1 - clamp((mu - 0.5) / 0.3)) });
    f += P(chip('caught', { size: 36, bg: C.teal, fg: '#fff' }), 1250, 700, t, CU.caught);
    s += G(f, { o: d1o });
  }
  // d2: the hospital behind Jony, versus Jony alone
  if (g > 0) {
    let f = P(hosp(), 640, 680, t, CU.great, { s: 2.0 });
    [[340, 560], [940, 560], [340, 840], [940, 840]].forEach(([x, y], i) => { f += P(mark(true, 30), x, y, t, CU.great + 0.5 + i * 0.14); });
    f += G(T('A great doctor in a great hospital', 960, 168, 58, { w: 800 }), { o: g });
    f += G(T('beats a great doctor alone.', 960, 244, 58, { w: 800, fill: C.tealD }), { o: fade(t, CU.beats, 0.5) });
    f += P(T('>', 0, 0, 190, { fill: C.amber, w: 800 }), 1180, 640, t, CU.beats);
    f += P(`<circle r="210" fill="none" stroke="${C.grayD}" stroke-width="5" stroke-dasharray="12 14" opacity=".7"/>` + G(jony(t, 'doctor', { mood: 'think', seed: 3 }), { y: 170, s: 0.95, o: 0.55 }), 1500, 650, t, CU.beats + 0.2);
    s += G(f, { o: g });
    s += G(person(t, RIVERA), { x: 775, y: 930, s: 1.02, o: fade(t, CU.great + 0.3, 0.5) });
  }
  s += G(jony(t, 'doctor', { mood: t > CU.great ? 'grin' : 'smile' }), { x: lerp(620, 520, eio(g)), y: 930 + Math.sin(t * 2) * 2, s: lerp(1.5, 1.08, eio(g)) });
  return G(s, { o: fade(t, CU.dStart, 0.5) });
}

SCENES.s7 = { render(t, CU, ST) { return beatB(t, CU, ST) + beatA(t, CU, ST) + beatC(t, CU, ST) + beatD(t, CU, ST); } };
})();
