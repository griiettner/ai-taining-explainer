"""Build scenes for the Jony video.

  .venv/bin/python build.py s3 s4        build those scenes: narration, timings, cues, subtitles, scene audio
  .venv/bin/python build.py all          build every scene that has a scenes/<id>.json
  .venv/bin/python build.py --assemble   join all built scenes and lay the music under them (full_audio)

Each scene is described by scenes/<id>.json:
  { "n": 5, "label": "Post-graduation = LoRA", "lead": 0.7, "tail": 1.0,
    "segs": [ {"id": "a1", "pause": 0.45, "text": "Narration as it should be SPOKEN.", "show": "optional subtitle override"} ],
    "cues": { "name": ["a1", 1.2] },            seconds after the start of a segment (or of an earlier cue)
    "sfx":  [ {"type": "pop", "at": "name", "f": 620, "gain": 0.16},
              {"type": "loop", "sound": "step", "from": ["a1", 0], "to": ["a1", 2], "every": 0.34} ] }
"at" / "from" / "to" accept: a cue name, a segment id, [name, offset], or a number of seconds in the scene.
"""
import hashlib, json, re, subprocess, sys, wave
from pathlib import Path
import numpy as np
from scipy.signal import butter, lfilter, resample_poly

HERE = Path(__file__).parent
SR = 44100
VOICE, SPEED = "am_fenrir", 1.0
ALL = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9"]
for d in ("audio/cache", "out/audio", "data"):
    (HERE / d).mkdir(parents=True, exist_ok=True)

# ---------------------------------------------------------------- narration (Kokoro, cached)
_kokoro = _tok = None
# Pronunciation fixes applied to the phonemes before synthesis: {what the model would say: what it should say}
PHONEME_FIXES = {
    "sp\u02c8\u025b\u0283\u0259l\u027ei": "sp\u02c8\u025b\u0283\u0259lti",   # specialty: a clear "t", not a flapped "d"
    "\u02c8e\u026a\u02c8a\u026a": "\u02c8e\u026a \u02c8a\u026a",   # AI: two separate, fully stressed letters
    "\u02c8e\u026aa\u026a": "\u02c8e\u026a \u02c8a\u026a",
    "\u02cce\u026a\u02c8a\u026a": "\u02c8e\u026a \u02c8a\u026a",
    "p\u0279\u026at\u0279\u02c8e\u026an\u026a\u014b": "p\u0279\u02c8i\u02d0 t\u0279\u02c8e\u026an\u026a\u014b",   # pretraining: "pre" + "training", with a full "pree"
    "\u0279\u1d7b\u0279\u02c8a\u026a": "\u0279\u02cci\u02d0 \u0279\u02c8a\u026a",   # rewrite / rewriting: a full "ree" before "write"
    "\u0279\u1d7bl\u02c8\u025c\u02d0n": "\u0279\u02cci\u02d0 l\u02c8\u025c\u02d0n",   # relearn: a full "ree" before "learn"
    "t\u02c8u\u02d0 \u0250 \u02c8\u025bm": "t\u02c8u\u02d0 \u02c8e\u026a \u02c8\u025bm",   # 2 a.m.: both letters spoken
}
def phonemes(text):
    global _tok
    if _tok is None:
        from kokoro_onnx.tokenizer import Tokenizer
        _tok = Tokenizer()
    ph = _tok.phonemize(text, "en-us")
    for bad, good in PHONEME_FIXES.items():
        ph = ph.replace(bad, good)
    return ph

def narrate(text):
    """Return mono float audio at 44.1 kHz for one narration segment."""
    global _kokoro
    ph = phonemes(text)
    key = hashlib.sha1(f"{VOICE}|{SPEED}|{ph}".encode()).hexdigest()[:16]
    f = HERE / "audio/cache" / f"{key}.wav"
    if not f.exists():
        from kokoro_onnx import Kokoro
        if _kokoro is None:
            _kokoro = Kokoro(str(HERE / "models/kokoro-v1.0.onnx"), str(HERE / "models/voices-v1.0.bin"))
        x, sr = _kokoro.create(ph, voice=VOICE, speed=SPEED, lang="en-us", is_phonemes=True)
        loud = np.where(np.abs(x) > 0.012)[0]
        x = x[max(0, loud[0] - int(0.03 * sr)): loud[-1] + int(0.12 * sr)]
        x = resample_poly(x, 147, 80)
        x = np.clip(x / max(1e-6, np.abs(x).max()) * 0.95, -1, 1)
        with wave.open(str(f), "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
            w.writeframes((x * 32767).astype(np.int16).tobytes())
    with wave.open(str(f)) as w:
        return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768

# ---------------------------------------------------------------- subtitles
def display(text):
    text = (text.replace("Johnny", "Jony").replace("Lora", "LoRA").replace("E C G", "ECG").replace("A-I", "AI").replace("A I", "AI"))
    return re.sub(r"\b[Rr]ag\b", "RAG", text)

def chunks(text, limit=58):
    res = []
    for sent in re.split(r"(?<!\bDr\.)(?<!\bMr\.)(?<!\bMs\.)(?<=[.?!])\s+", text):   # never break after a title
        parts = [sent]
        while True:
            longest = max(parts, key=len)
            if len(longest) <= limit:
                break
            cuts = [m.end() for m in re.finditer(r"[,:]\s", longest)]
            if not cuts:
                break
            cut = min(cuts, key=lambda i: abs(i - len(longest) / 2))
            i = parts.index(longest)
            parts[i:i + 1] = [longest[:cut].strip(), longest[cut:].strip()]
        res += parts
    return res

# ---------------------------------------------------------------- sound effects
rng = np.random.default_rng(7)
def tt(d): return np.arange(int(d * SR)) / SR
def bp(x, lo, hi):
    b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], btype="band"); return lfilter(b, a, x)
def lp(x, f):
    b, a = butter(2, f / (SR / 2)); return lfilter(b, a, x)
def bell(f, d, tau):
    t = tt(d); return np.sin(2 * np.pi * f * t) * np.exp(-t / tau) * np.minimum(1, t / 0.003)

def s_pop(f=520.0, **_):
    t = tt(0.16); fr = f * (1 + 1.1 * t / 0.16)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t / 0.045) * np.minimum(1, t / 0.004)
def s_whoosh(d=0.6, lo=500, hi=3500, **_):
    return bp(rng.standard_normal(int(d * SR)), lo, hi) * np.sin(np.pi * tt(d) / d) ** 2 * 0.9
def s_thud(**_):
    t = tt(0.3); body = np.sin(2 * np.pi * np.cumsum(np.maximum(95 - 120 * t, 40)) / SR) * np.exp(-t / 0.08)
    return body + 0.5 * bp(rng.standard_normal(len(t)), 800, 4000) * np.exp(-t / 0.012)
def s_lock(**_):
    t = tt(0.5); x = np.zeros(len(t))
    for off, amp in ((0.0, 0.7), (0.1, 1.0)):
        i = int(off * SR); tl = t[: len(t) - i]
        ping = (np.sin(2 * np.pi * 1900 * tl) + 0.6 * np.sin(2 * np.pi * 2850 * tl)) * np.exp(-tl / 0.03)
        x[i:] += amp * (0.5 * ping + bp(rng.standard_normal(len(tl)), 1500, 6000) * np.exp(-tl / 0.008))
    i = int(0.1 * SR); tl = t[: len(t) - i]
    x[i:] += 0.9 * np.sin(2 * np.pi * 130 * tl) * np.exp(-tl / 0.07)
    return x
def s_ding(f=880.0, d=1.8, **_):
    t = tt(d)
    return sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t / tau) for m, a, tau in ((1, 1, 0.7), (2.76, 0.45, 0.4), (5.4, 0.2, 0.2))) * np.minimum(1, t / 0.003)
def s_sparkle(**_):
    x = np.zeros(int(0.9 * SR))
    for k, f in enumerate((1319, 1568, 1976, 2637)):
        b = bell(f, 0.55, 0.13); i = int(k * 0.07 * SR); x[i:i + len(b)] += b
    return x * 0.6
def s_shimmer(**_):
    x = np.zeros(int(1.6 * SR))
    for k, f in enumerate((2093, 2637, 3136, 3951, 4186, 5274)):
        b = bell(f, 1.0, 0.3); i = int(k * 0.09 * SR); x[i:i + len(b)] += b
    return x * 0.35
def s_ratchet(d=1.5, r0=9, r1=22, **_):
    x = np.zeros(int((d + 0.1) * SR)); tc = 0.0
    while tc < d:
        t = tt(0.03); i = int(tc * SR)
        x[i:i + len(t)] += bp(rng.standard_normal(len(t)), 1800, 5000) * np.exp(-t / 0.006)
        tc += 1 / (r0 + (r1 - r0) * tc / d)
    return x
def s_heartbeat(**_):
    x = np.zeros(int(0.5 * SR))
    for off, f, a in ((0, 62, 1.0), (0.17, 78, 0.7)):
        t = tt(0.16); i = int(off * SR); x[i:i + len(t)] += a * np.sin(2 * np.pi * f * t) * np.sin(np.pi * t / 0.16) ** 2
    return x
def s_step(**_):
    t = tt(0.07); return lp(rng.standard_normal(len(t)), 500) * np.exp(-t / 0.02) * 2.5
def s_hmm(**_):
    x = np.zeros(int(0.8 * SR))
    for off, f in ((0, 392), (0.2, 523)):
        t = tt(0.5); i = int(off * SR); x[i:i + len(t)] += np.sin(2 * np.pi * f * t) * np.sin(np.pi * t / 0.5) ** 2 * 0.8
    return x
def s_page(**_):
    t = tt(0.28); return bp(rng.standard_normal(len(t)), 1200, 6500) * np.minimum(1, t / 0.05) * np.exp(-np.maximum(0, t - 0.05) / 0.07)
def s_buzz(**_):
    t = tt(0.38); return lp(np.sign(np.sin(2 * np.pi * 138 * t)), 900) * np.minimum(1, t / 0.01) * np.minimum(1, (0.38 - t) / 0.05) * 0.6
def s_correct(**_):
    x = np.zeros(int(0.9 * SR))
    for off, f in ((0, 660), (0.13, 990)):
        b = bell(f, 0.6, 0.18); i = int(off * SR); x[i:i + len(b)] += b
    return x * 0.8
def s_beep(f=1000.0, **_):
    t = tt(0.13); return np.sin(2 * np.pi * f * t) * np.minimum(1, t / 0.005) * np.minimum(1, (0.13 - t) / 0.02) * 0.7
def s_bell(d=1.3, **_):
    t = tt(d); trem = 0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 21 * t))
    return (np.sin(2 * np.pi * 1760 * t) + 0.5 * np.sin(2 * np.pi * 2640 * t)) * trem * np.minimum(1, (d - t) / 0.3) * 0.5
def s_cheer(d=2.0, **_):
    t = tt(d); x = bp(rng.standard_normal(len(t)), 700, 5000) * np.sin(np.pi * t / d) ** 1.2 * 0.5
    for _i in range(70):
        i = int(rng.uniform(0, d - 0.06) * SR); c = tt(0.03)
        x[i:i + len(c)] += bp(rng.standard_normal(len(c)), 1200, 6000) * np.exp(-c / 0.008) * rng.uniform(0.4, 1.0) * np.sin(np.pi * i / len(t))
    return x
def s_scribble(d=0.7, **_):
    t = tt(d); return bp(rng.standard_normal(len(t)), 2000, 6000) * (0.5 + 0.5 * np.sin(2 * np.pi * 11 * t)) ** 2 * np.minimum(1, (d - t) / 0.1) * 0.8
def s_tick(**_):
    t = tt(0.04); return np.sin(2 * np.pi * 2400 * t) * np.exp(-t / 0.006)
def s_riser(d=0.9, **_):
    t = tt(d); fr = 300 + 700 * (t / d) ** 2
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.sin(np.pi * t / d) ** 2 * 0.6
def s_alert(**_):
    x = np.zeros(int(0.7 * SR))
    for off, f in ((0, 880), (0.3, 660)):
        t = tt(0.26); i = int(off * SR); x[i:i + len(t)] += np.sin(2 * np.pi * f * t) * np.minimum(1, t / 0.01) * np.minimum(1, (0.26 - t) / 0.04) * 0.7
    return x

SOUNDS = {k[2:]: v for k, v in globals().items() if k.startswith("s_")}
GAIN = dict(pop=.16, whoosh=.22, thud=.5, lock=.32, ding=.2, sparkle=.14, shimmer=.16, ratchet=.1, heartbeat=.3, step=.12, hmm=.1,
            page=.25, buzz=.14, correct=.16, beep=.1, bell=.14, cheer=.2, scribble=.12, tick=.12, riser=.12, alert=.12)

# ---------------------------------------------------------------- build one scene
def build(sid):
    spec = json.loads((HERE / "scenes" / f"{sid}.json").read_text())
    lead, tail = spec.get("lead", 0.7), spec.get("tail", 1.0)
    tl, subs, voice, t = {}, [], [], lead
    segs = spec["segs"]
    for k, seg in enumerate(segs):
        x = narrate(seg["text"]); dur = len(x) / SR
        tl[seg["id"]] = {"start": round(t, 3), "dur": round(dur, 3), "end": round(t + dur, 3)}
        voice.append((t, x))
        cs = chunks(seg.get("show") or display(seg["text"])); tot = sum(len(c) for c in cs); ts = t
        for c in cs:
            d = dur * len(c) / tot; subs.append({"s": round(ts, 3), "e": round(ts + d, 3), "text": c}); ts += d
        t += dur + (seg.get("pause", 0.4) if k < len(segs) - 1 else 0)
    total = round(t + tail, 3)

    cues = {}
    def when(at):
        if isinstance(at, (int, float)): return float(at)
        if isinstance(at, str):
            if at in cues: return cues[at]
            if at in tl: return tl[at]["start"]
            raise SystemExit(f"[{sid}] unknown cue or segment: {at!r}")
        return when(at[0]) + at[1]
    for name, at in spec.get("cues", {}).items():
        cues[name] = round(when(at), 3)

    n = int(total * SR); mixd = np.zeros(n + SR)
    def add(x, at, gain):
        i = int(max(at, 0) * SR); x = x[: max(0, len(mixd) - i)]; mixd[i:i + len(x)] += gain * x
    for at, x in voice:
        add(x, at, 0.84)
    for fx in spec.get("sfx", []):
        kind = fx["type"]
        if kind == "loop":
            snd = fx["sound"]; at, end = when(fx["from"]), when(fx["to"])
            while at < end:
                add(SOUNDS[snd](**fx.get("args", {})), at, fx.get("gain", GAIN[snd])); at += fx["every"]
        else:
            if kind not in SOUNDS: raise SystemExit(f"[{sid}] unknown sound: {kind!r}. Available: {sorted(SOUNDS)}")
            args = {k: v for k, v in fx.items() if k not in ("type", "at", "gain")}
            add(SOUNDS[kind](**args), when(fx["at"]), fx.get("gain", GAIN[kind]))
    mixd = mixd[:n]; peak = np.abs(mixd).max()
    if peak > 0.97: mixd *= 0.97 / peak
    with wave.open(str(HERE / "out/audio" / f"{sid}.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mixd * 32767).astype(np.int16).tobytes())
    data = {"n": spec.get("n", 0), "label": spec.get("label", ""), "total": total, "tl": tl, "cu": cues, "subs": subs}
    (HERE / "data" / f"{sid}.js").write_text(f"window.SCENE_DATA=window.SCENE_DATA||{{}};window.SCENE_DATA.{sid}=" + json.dumps(data) + ";\n")
    words = sum(len(s["text"].split()) for s in segs)
    print(f"[{sid}] {total:6.1f}s  {len(segs)} segments, {words} words, {len(cues)} cues, {len(spec.get('sfx', []))} sfx")
    return total

# ---------------------------------------------------------------- full mix with music
def assemble():
    have = [s for s in ALL if (HERE / "out/audio" / f"{s}.wav").exists() and (HERE / "data" / f"{s}.js").exists()]
    parts = []
    for s in have:
        with wave.open(str(HERE / "out/audio" / f"{s}.wav")) as w:
            parts.append(np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768)
    voice = np.concatenate(parts); n = len(voice)
    mixd = np.stack([voice, voice], axis=1)
    mf, src = HERE / "audio/music.wav", HERE / "audio/Learning Together.mp4"
    ff = HERE / "node_modules/ffmpeg-static/ffmpeg"
    if not mf.exists() and src.exists():       # first build: decode the music track to audio/music.wav
        subprocess.run([str(ff), "-y", "-loglevel", "error", "-i", str(src), "-vn", "-ac", "2", "-ar", str(SR), str(mf)], check=True)
    if mf.exists():
        with wave.open(str(mf)) as w:
            m = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64).reshape(-1, 2) / 32768
        xf = int(4 * SR)                       # loop with a 4 s crossfade if the video is longer than the track
        while len(m) < n:
            ramp = np.linspace(0, 1, xf)[:, None]
            m = np.concatenate([m[:-xf], m[-xf:] * (1 - ramp) + m[:xf] * ramp, m[xf:]])
        m = m[:n]
        m *= 0.036 / max(1e-6, np.sqrt(np.mean(m ** 2)))
        act = lp((np.abs(voice) > 0.02).astype(float), 2.5)      # duck the music under speech
        duck = 1 - 0.45 * np.clip(act * 1.6, 0, 1)
        tm = np.arange(n) / SR
        env = np.minimum(1, tm / 1.5) * np.clip((n / SR - tm) / 3.5, 0, 1) * duck
        mixd += m * env[:, None]
    peak = np.abs(mixd).max()
    if peak > 0.97: mixd *= 0.97 / peak
    wav = HERE / "out/full_audio.wav"
    with wave.open(str(wav), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mixd * 32767).astype(np.int16).tobytes())
    subprocess.run([str(ff), "-y", "-loglevel", "error", "-i", str(wav), "-c:a", "aac", "-b:a", "160k", str(HERE / "out/full_audio.m4a")], check=True)
    print(f"[assemble] {', '.join(have)}  total {n / SR / 60:.2f} min  music: {'yes' if mf.exists() else 'no'}")

if __name__ == "__main__":
    args = sys.argv[1:]
    if not args:
        raise SystemExit(__doc__)
    ids = [a for a in args if not a.startswith("--")]
    if "all" in ids:
        ids = [s for s in ALL if (HERE / "scenes" / f"{s}.json").exists()]
    for sid in ids:
        build(sid)
    if "--assemble" in args:
        assemble()
