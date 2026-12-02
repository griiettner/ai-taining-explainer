# How AI Really Learns

An animated explainer that follows Jony from middle school to the hospital to show what each piece of modern AI actually does: weights, pretraining, fine-tuning, reinforcement learning, LoRA, RAG, and the harness.

[![AI training is not memorizing](out/youtube/thumbnail_b.png)](https://www.youtube.com/watch?v=8TBxHF5FnKc)

**[Watch on YouTube](https://www.youtube.com/watch?v=8TBxHF5FnKc)** · **[Project page](https://griiettner.github.io/ai-taining-explainer/)** · **[Interactive player](https://griiettner.github.io/ai-taining-explainer/player.html)**

Most people think training an AI means pouring knowledge into its brain. It is much closer to going to school: training shapes how the model behaves, and the facts stay fuzzy. This repository holds the script and everything needed to rebuild the 8-minute video from source, including the drawings, the narration and the sound effects.

## The analogy

| In the story | In AI |
| --- | --- |
| Jony | The model |
| The dials in his brain | Weights |
| Middle and high school | Pretraining |
| Med school | Fine-tuning |
| Clinical rotations with Dr. Rivera | Reinforcement learning from human feedback |
| Final exam | Evaluation |
| Diploma, with the padlock | The released model, weights frozen |
| Cardiology specialty | LoRA |
| Hospital library | RAG |
| Guessing without the book | Hallucination |
| The hospital's checks and policies | Harness |
| A patient | A prompt |

The full narration is in [jony-ai-training-script.md](jony-ai-training-script.md), along with a 60-second version for shorts.

## Chapters

| Time | Scene |
| --- | --- |
| 0:00 | The myth: pouring knowledge into a brain |
| 0:16 | Middle school = Pretraining (and what weights are) |
| 0:55 | Med school = Fine-tuning and reinforcement learning |
| 2:43 | Final exam and diploma = Evaluation and frozen weights |
| 3:38 | Post-graduation = LoRA |
| 5:20 | The hospital library = RAG (and hallucinations) |
| 6:20 | The hospital = Harness |
| 7:29 | Recap and cheat sheet |

## How it works

There is no video editor involved. Every frame is drawn by code, so the whole video can be rebuilt after changing a single word.

1. **Each scene is two files.** `scenes/s3.json` holds the narration, the cue points and the sound effects. `scenes/s3.js` draws the picture as a pure function of time and returns SVG.
2. **`build.py` makes the audio.** It narrates each line with [Kokoro](https://github.com/thewh1teagle/kokoro-onnx), a small text-to-speech model that runs locally. It then measures the clips to work out the timeline, subtitles and cue times, synthesizes the sound effects, and mixes everything over the music.
3. **`player.html` plays it in the browser.** This is the review surface: scrub, jump between scenes and toggle subtitles before rendering anything.
4. **`render.mjs` makes the video.** It steps headless Chrome through the timeline frame by frame and encodes the result with ffmpeg at 1080p, 30 fps.

## Requirements

- macOS with Google Chrome installed. The renderer uses Chrome's default macOS path, and the drawings use the Avenir Next font.
- Node.js 20 or newer
- [uv](https://docs.astral.sh/uv/) for the Python 3.11 environment

## Setup

```sh
git clone https://github.com/griiettner/ai-taining-explainer.git
cd ai-taining-explainer

# Renderer (puppeteer-core and a bundled ffmpeg)
npm install

# Narration
uv venv --python 3.11 .venv
uv pip install --python .venv/bin/python kokoro-onnx soundfile numpy scipy

# Voice model, about 340 MB
mkdir -p models
curl -L -o models/kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -L -o models/voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
```

The background music, "Learning Together", is included at `audio/Learning Together.mp4`. The first build decodes it to `audio/music.wav`. To use a different track, save it as `audio/music.wav` in stereo, 44.1 kHz, 16-bit. If neither file is there, the build still works and the video simply has no music.

## Build

```sh
# 1. Narration, timings, subtitles, sound effects and the full audio mix
.venv/bin/python build.py all --assemble

# 2. Preview in the browser
open player.html

# 3. Render the video to out/jony_full.mp4
node render.mjs video

# 4. Render the YouTube thumbnails to out/youtube/
node thumb.mjs
```

The first audio build narrates every line and takes a few minutes. After that, clips are cached in `audio/cache/` and only changed lines are narrated again. A full video render takes about 12 minutes on an Apple Silicon Mac.

Useful while editing a scene:

```sh
.venv/bin/python build.py s5 --assemble     # rebuild one scene's audio, then the full mix
node render.mjs sheet s5 check 20 60 95     # stills at 20 s, 60 s and 95 s -> frames/check.jpg
node render.mjs video s5                    # render one scene -> out/s5.mp4
```

In the player, Space plays and pauses, the arrow keys skip 5 seconds, and C toggles subtitles. Add `?scene=s5` to the address to work on a single scene.

## Project layout

| Path | What it is |
| --- | --- |
| `jony-ai-training-script.md` | The script: analogy, scenes, narration and the short version |
| `scenes/` | One `.json` (narration, cues, sound effects) and one `.js` (drawing) per scene |
| `lib.js` | Shared drawing library: palette, timing helpers, icons, the characters and the brain |
| `engine.js` | Joins the scenes into one timeline and draws the scene label, watermark and subtitles |
| `build.py` | Narration, timeline, subtitles, sound effects and the music mix |
| `audio/Learning Together.mp4` | The background music |
| `player.html` | Browser player for review |
| `render.mjs` | Frame renderer and video encoder |
| `thumb.html`, `thumb.mjs` | YouTube thumbnails, drawn with the same library |
| `out/youtube/` | Thumbnails, title, description, chapters and tags |

`index.html` is the GitHub Pages landing page. `data/` and `out/full_audio.m4a` are generated by `build.py` but committed so the interactive player works on Pages. `audio/cache/`, `out/audio/` and `frames/` are not committed.

## Making it your own

- **Narration.** Edit the `text` of a segment in `scenes/<id>.json` and rebuild. Write it the way it should be spoken; the optional `show` field overrides the subtitle.
- **Pronunciation.** `PHONEME_FIXES` in `build.py` corrects words the voice gets wrong, such as "AI", "pretraining" and "2 a.m.". Fixes are applied to the phonemes, so one entry covers every occurrence.
- **Voice.** Change `VOICE` in `build.py` to any Kokoro voice. The video uses `am_fenrir`.
- **Timing.** Cues are offsets from the start of a narration segment, so the animation stays in sync when the narration changes length.
- **Watermark.** Change `WATERMARK` in `engine.js`. The credits card is `scenes/s9.js`.
- **A new scene.** Add `scenes/s10.json` and `scenes/s10.js`, then add `s10` to the scene lists in `build.py`, `engine.js` and `player.html`.

## Credits

Created by [@griiettner](https://github.com/griiettner).

- Narration: [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) through [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx), voice `am_fenrir`
- Rendering: [puppeteer-core](https://pptr.dev/) and [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)
- Music: "Learning Together" by [@griiettner](https://github.com/griiettner), made with [Suno](https://suno.com/)

## License

The code, script and drawings are released under the [MIT License](LICENSE).

The music track is included so the video can be rebuilt as published. It is not covered by the MIT License; please ask before using it elsewhere. The voice model is downloaded during setup and has its own license.
