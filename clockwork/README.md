# Let Her Down Easy

Original animated comedy with the original score *On the Meter*. The 45-second film has 2,700 frames at 60 fps. Both cuts include the same English voices, music and Foley. One line uses strong language. Clean means no subtitles. The in-world signs remain.

## Rebuild

Extract the entire Easy folder. Use a terminal there. Install Node.js 24, Python 3.12, FFmpeg and FFprobe with libx264, AAC, libass and the DejaVu Sans and Serif fonts including bold. See versions.txt for the reference machine. Linux with DejaVu is recommended for matching type metrics. A CPU is enough.

```sh
npm install
python -m pip install -r requirements.txt
node runner.cjs still 76,421,1017,1119,1242,1781,2607
node runner.cjs poster 76
python build.py all
ffplay -autoexit -x 405 -y 720 Easy.mp4
```

The preview images go to proof. Poster mode draws at 2160 × 3840. The full build writes Easy-Clean.mp4 and Easy.mp4 at 1080 × 1920. No remote rendering, visual media, or voice generation service is required. On Windows, ensure DejaVuSans-Bold.ttf is installed system-wide or place a local copy in the project directory for Pillow. Use the included WAV takes to keep timing identical.

## Edit

- runner.cjs loads the Canvas painter and directs raw RGBA frames to FFmpeg. The drawing utilities in engine/00-paint.js carry over from the previous project. The new film uses layered 2.5D drawing, animated transforms, custom paths, gradients and seeded textures. There is no 3D mesh simulation.
- film.js selects station.js, date.js, garden.js and family.js by frame. Timeline boundaries are 0, 450, 1164, 1404 and 2700 exclusive. All camera and pose functions use frame / 60.
- rig.js, faces.js and props.js control anatomy, acting, two-stage prop grips and draw order. The watch bow sits between the rear palm and the front fingers. The dial swings below it. Edit the grip and prop offsets together, then rerun the checks.
- mix.py edits the dialogue, computes approximate mouth cues, synthesizes Foley and controls the mix. score.py contains the small swing ensemble. mix.py adds the string interlude, plucks and closing chord. On-the-Meter.wav is the separate score with the intentional pauses preserved. It is peak normalized separately from the movie.
- voices.py lists the five synthetic roles and alternate takes. For new lines only, use kokoro-onnx and its local ONNX model and voice bank, set KOKORO and VOICES to their paths and choose a new take index. Existing takes are skipped. Update schedule and captions.py to match. The model files are not bundled.
- captions.py produces captions.ass for positioned highlights and captions.srt for plain subtitle upload. The file upload.md has five title choices and the description.

## Shorter builds

After a full build, use these steps as applicable. Render every affected group when editing movement, dialogue timing, faces or backgrounds. The boundaries are in build.py.

```sh
python build.py audio
python build.py render 0 1 6 7 8 10
python build.py finish
```

Use python build.py subs for a subtitle-only change. For a change to music or effects that leaves mouths and timing intact, run python build.py audio followed by python build.py remix. Remix copies both existing video streams.

## Verification

```sh
python checks.py
python test_render.py
python review.py
```

The first command replays all transforms and measures named landmarks in local art units. The watch test models the glove and dial with conservative circular bounds. Contact tests measure selected points, so always inspect the silhouettes and occlusion at the extremes as well. The second renders 13 frames in opposite orders and compares JPEG hashes. The third decodes both films, compares caption regions against cue timing, validates the AAC streams and measures loudness. Its review sheets sample the captioned film twice per second. masters.txt records the delivered video hashes. Re-encoding on another platform may produce different bytes.

Run python contact_view.py after rendering to make watch.jpg and the full-size grip crop. Run python pack.py and python verify.py to package and test a local rebuild.
