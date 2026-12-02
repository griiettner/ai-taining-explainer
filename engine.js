/* Scene engine: joins the scenes into one timeline and draws the overlays (chapter chip, subtitles, fades).
   A scene file registers itself:  SCENES.s3 = { render(t, CU, ST, data) { return svg; } }
     t    seconds since the start of this scene
     CU   cue times for this scene (from scenes/s3.json), e.g. CU.lock
     ST   ST('a2') = start time of narration segment a2
     data { total, tl, cu, subs, n, label } */
window.SCENES = window.SCENES || {};
window.SCENE_DATA = window.SCENE_DATA || {};
const ALL_SCENES = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9'];
const QUERY = new URLSearchParams(location.search);
const ONLY = QUERY.get('scene');
window.SHOW_SUBS = true;
const WATERMARK = '@griiettner';

function sceneOrder() { return (ONLY ? [ONLY] : ALL_SCENES).filter(id => SCENE_DATA[id] || SCENES[id]); }
function sceneLayout() { let t = 0; return sceneOrder().map(id => { const total = (SCENE_DATA[id] || { total: 8 }).total; const e = { id, start: t, total }; t += total; return e; }); }
function totalTime() { return sceneLayout().reduce((a, e) => a + e.total, 0); }

function sceneSvg(id, t) {
  const d = SCENE_DATA[id] || { cu: {}, tl: {}, subs: [], total: 8, n: 0, label: id };
  const sc = SCENES[id];
  if (!sc) return bgLight() + T('Scene ' + (d.n || id), 960, 470, 90, { w: 800 }) + T(d.label || '', 960, 580, 48, { fill: C.tealD }) + T('animation coming soon', 960, 670, 34, { fill: C.grayD, w: 600 });
  const ST = k => { if (!d.tl[k]) throw new Error(id + ': unknown segment ' + k); return d.tl[k].start; };
  const CU = new Proxy(d.cu, { get(o, k) { if (typeof k === 'string' && !(k in o)) throw new Error(id + ': unknown cue ' + k); return o[k]; } });
  try { return sc.render(t, CU, ST, d); }
  catch (e) { console.error(e); return bgLight() + T('Error in ' + id, 960, 480, 60, { fill: C.coral }) + T(String(e.message).slice(0, 90), 960, 560, 30, { w: 600 }); }
}

function overlaySvg(id, t, first, last) {
  const d = SCENE_DATA[id] || { subs: [], total: 8, n: 0, label: id };
  let s = '';
  if (d.n) {
    const lab = d.label || '', w = 176 + lab.length * 13.2;
    s += G(`<rect x="0" y="0" width="${w}" height="50" rx="25" fill="#fff" fill-opacity=".9" stroke="${C.ink}" stroke-width="2.5"/>` + T('SCENE ' + d.n, 24, 26, 21, { a: 'start', fill: C.coral, w: 800, ls: 2 }) + T(lab, 150, 26, 23, { a: 'start', w: 700 }), { x: 40, y: 34 });
  }
  if (d.n) s += G(`<rect x="-196" y="-24" width="196" height="48" rx="24" fill="#141A2D" fill-opacity=".38"/>` + T(WATERMARK, -98, 1, 25, { fill: '#fff', w: 700, o: .92 }), { x: 1884, y: 58 });
  if (window.SHOW_SUBS) {
    const sub = d.subs.find(q => t >= q.s - 0.05 && t < q.e + 0.12);
    if (sub) { const w = sub.text.length * 36 * 0.53 + 80;
      s += `<rect x="${960 - w / 2}" y="975" width="${w}" height="66" rx="18" fill="#141A2D" fill-opacity=".88" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>` + T(sub.text, 960, 1009, 36, { fill: '#fff', w: 600 }); }
  }
  const fin = 1 - pr(t, 0, first ? 0.6 : 0.35), fout = pr(t, d.total - (last ? 0.9 : 0.35), last ? 0.8 : 0.35), f = Math.max(fin, fout);
  if (f > 0) s += `<rect width="1920" height="1080" fill="${(first && fin >= fout) || (last && fout > fin) ? '#000' : C.bg}" opacity="${f.toFixed(3)}"/>`;
  return s;
}

window.renderScene = function (id, t, first = true, last = true) {
  document.getElementById('stage').innerHTML = DEFS + sceneSvg(id, t) + overlaySvg(id, t, first, last);
};
window.renderAt = function (T_) {
  const L = sceneLayout(); if (!L.length) return;
  let i = L.findIndex(e => T_ < e.start + e.total); if (i < 0) i = L.length - 1;
  window.renderScene(L[i].id, Math.min(T_ - L[i].start, L[i].total), i === 0, i === L.length - 1);
};
