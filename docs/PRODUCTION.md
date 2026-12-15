# From a reference to a finished Short

For the two 60 fps projects, start with [the new episode guide](DIRECTING.md). Sections 2–4 below cover the earlier films.

## 1. Recover and verify

Run these commands at the repository root in a complete checkout. Git contains the media, including all parts of large files. There is no LFS server requirement. A normal checkout is roughly 1 GiB before Git history. Allow several additional gigabytes if running analysis or rendering.

```sh
git clone --depth 1 https://github.com/MRhunaaa/okokl.git
cd okokl
python studio.py verify
python studio.py restore
python studio.py inspect
```

The first operation verifies all 31 deliverables against manifest.json. The second streams their parts in order, validates lengths and SHA-256, and atomically writes to restored/. It verifies any existing copy before reusing it. The last command checks fourteen movies including the reference using FFprobe. Use `python studio.py restore clockwork` or `python studio.py restore tide` for the 60 fps films. For the earlier 45-second film use `python studio.py restore sky`. Use `short` or `trench` for other films. The manifest also preserves the source ZIPs, the 4K PNG set, reference analysis, frame sheets, earlier artwork and development proofs. Original temporary render caches and extracted frames are regenerable.

## 2. Rebuild on the recorded stack

Use [render-environment.txt](render-environment.txt) to compare system versions, fonts and FFmpeg build flags. The original environment ran Linux x86-64 with Python 3.12, Node 24, FFmpeg 7.1.5, libass, libx264, AAC, DejaVu Sans Bold and DejaVu Serif Bold. Install these system dependencies first. The Python lock file captures the versions in the production workspace. For other platforms the per-project requirements are broader. A clean local installation may need internet access for packages. Rendering itself runs offline.

```sh
python -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.lock.txt
npm --prefix sky install
python sky/mix.py
node sky/runner.cjs still 0,165,242,433,549,631,762,898,967,1037,1097,1154,1321,1349
python sky/test_render.py
python sky/build.py all
python sky/review.py
python sky/audit.py
python sky/frames.py
python studio.py compare sky
```

On Windows activate the venv with `.venv\\Scripts\\Activate.ps1`. Use `node sky/runner.cjs poster 0,549,967` to generate 2160 × 3840 PNGs. The 21-frame test renders forward and backward and compares JPEG hashes. The two final MP4 comparisons are stronger and include the encoded audio, bitstream, and container. A mismatch can come from native libraries, fonts, encoder options or build metadata. Check individual audio and image differences before changing code. A restored original always has to match. A new episode will have its own hashes.

To rebuild the earlier comedy use `npm --prefix short install`, `python short/build.py all`, `python short/review.py`, `python short/audit.py`, then `python studio.py compare short`. This cut has its own rig, recorded takes and direct encoding pipeline. The last 15 seconds of the later film contain new animation. The earlier scenes were also repainted and reframed.

## 3. Reconstruct motion from the supplied footage

The historical stages live together in trench/ because the still and film share modules. Open PoppyField.html or Trench.html for the interactive, self-contained players. Read [the still guide](../trench/README.md) and [film guide](../trench/GUIDE.md). On a machine with Chromium available run the following inside trench/.

```sh
npm install
npx playwright install chromium
sh build.sh
python build_movie.py
python export.py extract ../references/hook_720.mp4
python analyze.py
python export.py frame 200
python export.py render
python export.py compare
python report.py
```

The supplied silent clip defines four cuts at 38, 87, 154 and 215. The extraction produces 438 PNGs and sheets at strides 1, 3, 5 and 10. The tracker fits pale-face geometry, a helmet edge and relative background motion. The results in review/measured.json are raw observations. The curated motion in movie/measured.json includes corrections. Preserve both and inspect their differences before changing the renderer. movie/10-timeline.js controls gestures, expressions and prop actions. movie/40-film.js composes shots. The final metrics and caveats are in [Comparison-report.md](../trench/Comparison-report.md). The original source is never projected onto the scene. The reconstruction does not reproduce the supplied video pixel for pixel.

## 4. Direct an original film

The clip above informed the drawing techniques. Idlewick has a separate script and soundtrack. Start the 30 fps production at sky/runner.cjs. It assembles the local engine modules, environment.js, cast.js, film.js, heavens.js and finish.js. The coordinates span 720 × 1280 with a 1.5× output density. Use a frame number divided by 30. Keep the procedural material seed fixed in object coordinates. The frame sheets in the archives are for inspection only.

| Inclusive frames | Staging and joke |
|---|---|
| 0–35 | Open on Joe, fire helmet and coffee hose. Read the costume immediately. |
| 36–185 | Barista right, Joe left, mayor visible between them. Follow the flying apron. |
| 186–249 | The next complaint transfers the hat and sash. |
| 250–341 | Let the outgoing mayor register eleven years of relief. |
| 342–432 | Joe moves from confusion to a plan. |
| 433–643 | Reveal the fire. Alternate the same eye line with Rose. A marshmallow turns brown. |
| 644–761 | The crowd celebrates. Joe raises both hands and asks about the fire department. |
| 762–902 | The helmet drops. The complaint moves up the chain. Draw the sky under the transition. |
| 903–1041 | The halo crosses the screen. Keep Joe’s hand attached to the gravity lever. |
| 1042–1162 | Float the cast, cups and Rose. Send the halo back on the next complaint. |
| 1163–1202 | Hold the reaction before the return cut. |
| 1203–1349 | Return to the café. Allow time to see the ice and the hesitation before “Perfect.” |

The speech schedule in mix.py selects the exact numbered PCM takes. Acoustic energy and spectral bands drive mouth openness and shape. Articulation is approximate. voices.py is optional and requires separate model weights. All required WAV files are committed. Foley and the chord are synthesized in mix.py. captions.py generates both ASS and SRT. Emphasis is in the ASS file. review.py decodes every frame. audit.py compares the visible caption regions against scheduled frame ranges and compares AAC payloads. The camera rig, background, wardrobe, animated halo and switch each have independent code paths.

For a new reference, inspect actual frames, cut boundaries and motion first. Replace the clip-specific tracking assumptions if face color, camera or proportions change. Make a new beat sheet, block silhouettes and contact points, then add expression, cloth and surface detail. Validate selected poses first, render the full sequence, inspect movement and sound, and repeat using the same test scenes. Keep the new master separate from this archive.
