# Idlewick • A Higher Authority

A 45-second vertical animated short. The town has one rule. Complain about someone’s work and you get their job.

## Run locally

The working setup used Node 24, Python 3.12, FFmpeg 7 with libx264, AAC and libass, and the DejaVu Sans and DejaVu Serif families including Bold. Install the fonts system-wide to match signs and captions. Put ffmpeg and ffprobe on PATH. From this directory run the following commands.

```
npm install
python -m pip install -r requirements.txt
node runner.cjs still 0,100,165,241,438,630,742,877,957,1040,1099,1321
python build.py all
python review.py
```

Use your Python 3 executable in place of python when necessary. JPEG proofs go to proof/. The build renders clean.mp4 and captioned.mp4 at 1080 × 1920, 30 fps, H.264 with a stereo AAC soundtrack. Allow a few minutes. The render runs on CPU. npm and pip may need internet access for the initial package installation. All drawing, timing, voice playback, Foley, mixing and encoding run locally.

Use `python build.py clean` after changing artwork or audio. Use `python build.py captioned` to change only the subtitles using an existing clean export. Outputs are overwritten by design. Play either export with a local video player or `ffplay -autoexit -vf scale=450:800 captioned.mp4`.

## How it works

- `engine/` contains the inherited procedural Canvas engine, including its brush, lighting, distant scenery, material, actor, and surface caching routines. The portrait work area is 720 × 1280 logical units at 1.5× density. Some functions from the earlier production are unused.
- `runner.cjs` evaluates the paint modules and new film in a shared JavaScript context, using Skia via @napi-rs/canvas. Studio frames are drawn straight to the target pixel dimensions. Movie export passes raw RGBA to FFmpeg in batches of 150 frames.
- `environment.js` draws the location, counter, signage, trees, tilework, window reflections and masonry. `cast.js` controls hair, wardrobe, facial shapes, gestures, props and poses. `film.js` stages the cuts, camera, dialogue acting, changes of office, sparks and pressure surge. `heavens.js` animates the final act, gate, moving halo, gravity switch and coffee callback. Time is the zero-based frame number divided by 30.
- `lines/` holds the generated dialogue takes. The take numbers used in the edit are in the schedule in `mix.py`. Replacing an individual WAV requires mono 24 kHz signed 16-bit PCM. Run `python mix.py` to refresh the stereo master and frame-based mouth controls for preview. Mouth height and shape follow the voice envelope and frequency bands, so articulation is approximate.
- `captions.py` contains start frames and exclusive end frames. An asterisk marks each highlighted word. It produces an ASS file with positioning and emphasis and an SRT sidecar. Both movies retain the signs and costume lettering.
- `review.py` checks both streams with ffprobe, decodes every frame and creates five contact sheets and review.json. `python frames.py` creates nine additional sheets containing all 1350 frames in order. Each row covers ten frames.
- `upload.md` has five title options and a description.

## Optional voice regeneration

The WAV takes are included. Only new voice generation needs Kokoro. The original generation used kokoro-onnx 0.6.1 and the Kokoro v1.0 weights with voice styles bm_george, am_michael, bm_daniel, af_heart, am_fenrir and am_santa. Install kokoro-onnx==0.6.1 in a separate Python environment, install eSpeak NG if required, and obtain kokoro-v1.0.onnx and voices-v1.0.bin from [the model release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0). Set the environment variables KOKORO and VOICES to the corresponding full file paths. Edit voices.py, rename the take you want to replace, and run `python voices.py`. Existing takes are skipped. If speech length changes, adjust schedule, captions and acting beats before rebuilding.

## Extra checks

Run `python audit.py` after rendering both cuts. This compares the final encoded caption area to the clean movie at all 1350 presentation times. It reports any cues on the wrong frames and tests whether the two AAC streams match. It requires the same version of captions.py used to render the film. Run `python pack.py` to create a portable source bundle excluding the large MP4 exports.

## Working on one scene

The engine caches nine silent five-second video segments under cache/. Each segment starts on an exact five-second boundary. After a full build, change a scene in the last ten seconds and run `python build.py part 7 8`, followed by `python build.py assemble`. The latter command joins all nine existing segments and muxes the complete soundtrack once, avoiding audio seams. Rebuild all parts if you change global drawing or move dialogue across scenes.

## Direction

The cast stays on a consistent axis for each conversation. The original coffee-counter sequence now has a closer opening, adjusted blocking, a layered foreground, and a tighter cut to the departing mayor. The second act introduces a new character and switches from warm masonry and smoke to marble, clouds and brass. Watch Rose in the background when gravity changes. The final cup and the opening hose are connected by the coffee gag.

## Print-resolution frames

Use `node runner.cjs poster 0,549,967` to paint three lossless 2160 × 3840 PNGs in proof/. Choose any frame number from 0 through 1349. This re-evaluates the scene and surface caches at twice the movie's linear resolution.

`finish.js` provides the attached fabric weave, chipped enamel, metallic highlights, gold leaf counter scrollwork, detailed shoes, town gardens, curled ivy, street lamps, smoke banks and atmospheric light. The random brush strokes are seeded in object coordinates so they travel with the animated props.

Run `python test_render.py` to render 21 frames in ascending and descending order and check their hashes. This test intentionally spans the scene cuts and the close-up at the end.
