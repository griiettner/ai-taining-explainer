(function () {
SCENES.lineup = { render(t) {
  let s = bgLight();
  const row = [['kid', 0.78, 'kid'], ['teen', 0.9, 'teen'], ['student', 1, 'student'], ['grad', 1, 'grad'], ['doctor', 1, 'doctor']];
  row.forEach(([age, sc, lab], i) => { s += G(jony(t, age, { armR: i === 0 ? 1 : 0, mood: i === 3 ? 'grin' : 'smile' }), { x: 190 + i * 250, y: 560, s: sc * 1.05 }) + T(lab, 190 + i * 250, 610, 30); });
  const others = [[{ outfit: 'casual', hair: '#7A4A2E', long: true, glasses: true, mood: 'smile' }, 'teacher'], [{ outfit: 'patient', hair: '#C9B38A', mood: 'sad' }, 'patient'], [{ outfit: 'doctor', hair: '#9AA3B2', skin: '#E0A982', glasses: true, bun: true, shirt: C.coral }, 'Dr. Rivera'], [{ outfit: 'casual', top: '#F4A58A', hair: '#2c1f18', skin: '#C98E66', mood: 'think', armL: 0.6 }, 'librarian']];
  others.forEach(([o, lab], i) => { s += G(person(t, { seed: i, ...o }), { x: 1440 + (i % 2) * 260, y: i < 2 ? 470 : 930, s: 1.0 }) + T(lab, 1440 + (i % 2) * 260, i < 2 ? 510 : 965, 28); });
  s += G(brain(t, {}), { x: 360, y: 810, s: 0.42 }) + G(padlock(0), { x: 560, y: 780, s: 1.2 }) + G(book(C.teal, 'RAG'), { x: 700, y: 800 }) + G(book(C.coral), { x: 840, y: 800 }) + G(paper(150, 190), { x: 990, y: 800 }) + G(diploma(), { x: 1180, y: 800, s: 0.6 }) + G(speech(200, 130), { x: 1180, y: 660, s: 0.7 }) + G(mark(true), { x: 940, y: 660 }) + G(mark(false), { x: 1020, y: 660 }) + G(star5(34), { x: 860, y: 660 });
  return s; } };
SCENE_DATA.lineup = SCENE_DATA.lineup || { n: 0, label: 'line-up', total: 8, tl: {}, cu: {}, subs: [] };
})();
