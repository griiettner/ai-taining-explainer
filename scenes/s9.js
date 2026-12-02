/* Scene 9: end credits. No narration; the music carries it. */
(function () {
SCENES.s9 = { render(t, CU) {
  let s = bgLight();
  const row = [['kid', 0.64], ['teen', 0.72], ['student', 0.8], ['grad', 0.8], ['doctor', 0.8]];
  row.forEach(([age, sc], i) => {
    const wave = i === 4 ? 0.75 + 0.2 * Math.sin(t * 7) : 0;
    s += P(jony(t + i, age, { mood: i >= 3 ? 'grin' : 'smile', armR: wave, seed: i }), 560 + i * 200, 540 + Math.sin(t * 2 + i) * 2, t, CU.row + i * 0.12, { s: sc });
  });
  s += G(T('How AI Really Learns', 960, 120, 66, { w: 800 }), { o: fade(t, CU.title, 0.5), y: (1 - fade(t, CU.title, 0.5)) * -14 });
  s += P(T('By @griiettner', 0, 0, 132, { fill: C.coral, w: 800 }), 960, 715, t, CU.by);
  s += G(`<rect x="660" y="800" width="600" height="8" rx="4" fill="${C.amber}"/>`, { o: fade(t, CU.by + 0.3, 0.4) });
  s += G(T('Thanks for watching!', 960, 868, 44, { fill: C.tealD }), { o: fade(t, CU.thanks, 0.5) });
  return s;
} };
})();
