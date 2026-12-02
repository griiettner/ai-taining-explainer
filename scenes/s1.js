/* Scene 1: The hook. The "pour knowledge into a brain" picture gets crossed out, then Jony is introduced. */
(function () {
/* a friendly AI head with an opening on top, about 430 x 300, centred */
const robot = (t, mood) => {
  let s = `<rect x="-216" y="-44" width="30" height="88" rx="12" fill="#B9C6D8" stroke="${C.ink}" stroke-width="5"/><rect x="186" y="-44" width="30" height="88" rx="12" fill="#B9C6D8" stroke="${C.ink}" stroke-width="5"/>`;
  s += `<rect x="-190" y="-150" width="380" height="300" rx="72" fill="#DCE6F2" stroke="${C.ink}" stroke-width="6"/>`;
  s += `<ellipse cx="0" cy="-147" rx="62" ry="13" fill="${C.ink}"/>`;
  const py = mood === 'up' ? -10 : 0, bl = (t % 3.4) < 0.12 ? 0.15 : 1;
  for (const x of [-72, 72]) s += `<circle cx="${x}" cy="-18" r="30" fill="#fff" stroke="${C.ink}" stroke-width="5"/><ellipse cx="${x}" cy="${-18 + py}" rx="12" ry="${12 * bl}" fill="${C.ink}"/>`;
  s += `<circle cx="-122" cy="42" r="16" fill="${C.coral}" opacity=".25"/><circle cx="122" cy="42" r="16" fill="${C.coral}" opacity=".25"/>`;
  s += mood === 'oh' ? `<ellipse cx="0" cy="70" rx="16" ry="19" fill="${C.ink}"/>` : `<path d="M-34 58 Q0 88 34 58" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`;
  return s + T('AI', 0, 122, 24, { fill: C.grayD, w: 800, ls: 3 });
};
const sprout = t => G(`<path d="M0 70 C2 30 -6 -8 0 -52" fill="none" stroke="${C.tealD}" stroke-width="10" stroke-linecap="round"/>` +
  `<path d="M0 -6 C-62 -14 -78 -70 -24 -66 C-6 -52 0 -30 0 -6 Z" fill="${C.teal}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>` +
  `<path d="M0 -44 C58 -52 80 -110 26 -108 C8 -94 0 -70 0 -44 Z" fill="#5CCBBD" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`, { r: Math.sin(t * 2) * 3, y: 0 }) +
  `<ellipse cx="0" cy="76" rx="86" ry="20" fill="#C9A77A" stroke="${C.ink}" stroke-width="4"/>`;
const school = () => {
  let sc = `<rect x="-150" y="-190" width="300" height="190" fill="#F4A58A" stroke="${C.ink}" stroke-width="7"/><polygon points="-178,-190 0,-282 178,-190" fill="#C8553D" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>`;
  sc += `<rect x="-30" y="-92" width="60" height="92" rx="6" fill="#7A4A2E" stroke="${C.ink}" stroke-width="6"/>`;
  for (const wx of [-120, 70]) for (const wy of [-160, -85]) sc += `<rect x="${wx}" y="${wy}" width="50" height="46" rx="5" fill="#CFE8F7" stroke="${C.ink}" stroke-width="6"/>`;
  sc += `<line x1="0" y1="-282" x2="0" y2="-344" stroke="${C.ink}" stroke-width="7"/><polygon points="0,-344 50,-328 0,-312" fill="${C.teal}" stroke="${C.ink}" stroke-width="5"/>`;
  return G(sc, { y: 96, s: 0.58 });
};
const medal = () => `<path d="M-46 -112 L0 -20 L46 -112" fill="none" stroke="${C.ink}" stroke-width="32" stroke-linejoin="round"/><path d="M-46 -112 L0 -20 L46 -112" fill="none" stroke="${C.blue}" stroke-width="22" stroke-linejoin="round"/>` + G(badge('cardio', 62), { y: 30 });

SCENES.s1 = { render(t, CU, ST) {
  let s = bgLight();

  /* ---- the misconception: books poured through a funnel into an AI head ---- */
  const aO = out(t, CU.shift, 0.5);
  if (aO > 0) {
    const hx = 960, hy = 670, crossed = t > CU.x;
    let f = P(robot(t, crossed ? 'oh' : (t > CU.books ? 'up' : 'smile')), hx, hy, t, CU.head);
    const fo = fade(t, CU.funnel, 0.2);
    if (fo > 0) {
      const fy = lerp(180, 458, eout(pr(t, CU.funnel, 0.5)));
      f += G(`<ellipse cx="0" cy="-120" rx="160" ry="24" fill="#E09A12" stroke="${C.ink}" stroke-width="6"/>`, { x: hx, y: fy, o: fo });
      if (t > CU.books) {
        const cols = [C.teal, C.coral, C.blue, '#9B7BD4', '#F4A58A'], stop = out(t, CU.x, 0.25);
        for (let i = 0; i < 6; i++) {
          const ph = (t - CU.books) - i * 0.42; if (ph < 0) continue;
          const u = (ph % 2.52) / 1.25; if (u > 1) continue;
          f += G(book(cols[i % 5]), { x: hx + ((i * 97) % 180 - 90) * (1 - u * 0.75), y: lerp(60, 366, u * u), s: lerp(0.72, 0.36, u),
            r: (i % 2 ? 1 : -1) * (12 + u * 70) + i * 13, o: stop * Math.min(1, u * 6) });
        }
      }
      f += G(`<polygon points="-160,-120 160,-120 44,10 44,74 -44,74 -44,10" fill="${C.amber}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><path d="M-118 -98 L-40 -8" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".45"/>`, { x: hx, y: fy, o: fo });
    }
    f += P(chip('training = pouring in knowledge?', { size: 34 }), 1530, 470, t, CU.funnel + 0.35);
    const xu = pr(t, CU.x, 0.22);
    if (xu > 0) f += G(`<path d="M-250 -250 L250 250 M250 -250 L-250 250" fill="none" stroke="#fff" stroke-width="66" stroke-linecap="round"/><path d="M-250 -250 L250 250 M250 -250 L-250 250" fill="none" stroke="${C.coral}" stroke-width="44" stroke-linecap="round"/>`, { x: 960, y: 590, s: lerp(1.7, 1, eout(xu)), o: xu });
    f += P(chip("that's not what happens", { size: 34, bg: C.coral, fg: '#fff' }), 1530, 570, t, CU.x + 0.3);
    const sc = lerp(0.88, 1, aO);
    s += G(f, { x: 960 * (1 - sc), y: 600 * (1 - sc), s: sc, o: aO });
  }

  /* ---- what it is really like: growing up, school, specialist ---- */
  const bIn = fade(t, CU.shift + 0.3, 0.5), bO = out(t, CU.jony - 0.35, 0.4);
  if (bIn > 0 && bO > 0) {
    let f = G(T("It's much closer to...", 960, 205, 64, { w: 800 }), { o: bIn, y: (1 - bIn) * 16 });
    [[480, CU.grow, 'growing up', sprout], [960, CU.school, 'going to school', school], [1440, CU.spec, 'becoming a specialist', medal]].forEach(([x, cue, lab, ic], i) => {
      f += P(card(380, 380) + G(ic(t), { y: -34 }) + T(lab, 0, 138, 30), x, 530, t, cue);
      if (i) f += G(arrow(x - 285, 530, x - 195, 530, C.ink, 7), { o: fade(t, cue - 0.1, 0.3) });
    });
    s += G(f, { o: bO, y: (1 - bO) * -30 });
  }

  /* ---- meet Jony ---- */
  if (t > CU.jony - 0.05) {
    const wv = eio(pr(t, CU.wave, 0.4)), arm = wv * (0.8 + 0.2 * Math.sin((t - CU.wave) * 9));
    s += P(jony(t, 'kid', { armR: arm, mood: t > CU.show ? 'grin' : 'smile' }), 820, 930 + Math.sin(t * 2) * 2, t, CU.jony, { s: 1.45 });
    s += P(chip('Meet Jony', { size: 44, bg: C.teal, fg: '#fff' }), 820, 250, t, CU.jony + 0.35);
    s += P(speech(560, 170) + T("I'll show you how it works!", 0, -2, 38), 1340, 470, t, CU.show);
  }
  return s;
} };
})();
