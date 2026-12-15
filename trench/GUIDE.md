# Trench reconstruction

## View the film

Open **Trench.html** in a desktop browser with WebGL 2. It generates the textures and draws the animation locally. The first visit to a camera angle can pause while its layers are created. The H.264 exports show each of the 438 frames in sequence at 30 fps, without sound.

The browser preview accepts URL options. Use `?frame=200` for a still, `?titles` for dialogue captions, `?blankSigns` to hide physical lettering or `?scale=1` for 720 × 1280. The browser uses the playback clock to select an integer frame. The offline renderer always evaluates time as frame divided by 30.

## Local tools

The HTML contains all the drawing code and tracks. To rebuild or export, use Python 3.10 or later, Node 20 or later, FFmpeg with libx264, and FFprobe. The optional analysis commands also need the Python packages listed in requirements.txt. In the project directory run the following commands.

```sh
npm install
npx playwright install chromium
python -m pip install -r requirements.txt
python build_movie.py
python export.py preview
```

Open http://127.0.0.1:3000/Trench.html in the browser. Stop the preview server with Ctrl+C. The HTML also works directly from disk. Set the environment variable CHROME to use a particular Chromium executable. Setting GPU to 1 allows Chromium to choose the available hardware driver. The export default allows software WebGL for machines without hardware acceleration.

## Commands

| Goal | Command |
|---|---|
| Extract a supplied silent reference and build contact sheets | `python export.py extract hook_720.mp4` |
| Inspect frame positions and background motion again | `python analyze.py` |
| Build a self-contained player from the source | `python build_movie.py` |
| Render one clean frame | `python export.py frame 200` |
| Render one frame with lettering and subtitles | `python export.py frame 200 titles` |
| Render all frames and encode all three videos | `python export.py render` |
| Render only the 1080 × 1920 sequence | `node render.cjs frames all 1.5` |
| Encode that sequence | `ffmpeg -framerate 30 -i frames/frame_%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 15 -an Clean-1080.mp4` |
| Render only the subtitled sequence | `node render.cjs frames-titles all 1 titles` |
| Compare the decoded comparison video with the extracted reference | `python export.py compare` |

To reproduce the paired export without encoding, run `node render.cjs frames all 1.5 dual`. Run `python export.py encode` afterwards. Export intermediates are high quality JPEGs. The renderer generates them from the drawing code. No reference image or video is needed for rendering. Analysis uses a separate directory and writes its remeasurement to review/measured.json.

## Edit the scene

The earlier painting system lives in src. The animation build uses its drawing tools, terrain meshes and GLSL, horizon, plants, cloth, geology, props and clothing. The previous still entry point stays separate.

- **movie/measured.json** stores measured face rectangles, a fitted edge slope, image motion, affine estimates and corrections derived from the first render. It contains numeric observations only.
- **movie/10-timeline.js** controls the cuts, poses, expression holds, mouth shapes, gestures, foot contacts, wind, impacts and captions.
- **movie/20-actors.js** draws the actors around parent pivots. The hand and foot targets drive curved limbs. The head rotates separately from the torso. The eye function accepts independent lids, gaze and brow offsets.
- **movie/30-set.js** and **35-texture.js** build structures, material layers and the different projections of the trench.
- **movie/40-film.js** composites the scene by depth, draws held objects and controls visibility. The lettering and caption switches are separate.
- **timeline.json** is an exported snapshot of all 438 poses. Change the code or observations and render again to regenerate it.

Each camera has a fitted screen transform and separate depth factors for parallax. The elevated and reverse views have custom geometry. This is a fixed set of 2.5D projections. The footage does not uniquely determine physical camera coordinates, lens focal lengths or the hidden geometry. The rigs are designed for the observed actions. They use drawn curves and endpoint targets, with some accessories painted into the same costume layer. The mouth animation follows visual poses and has no audio input.

## Reproducibility

The generated textures, particles and wind are deterministic functions of the scene and frame. Compare exports in the same browser on the same graphics driver. Text uses a local DejaVu Sans or a browser fallback, which can change the appearance of the signs and captions. The tested system had three CPU cores and used software WebGL. Playback speed depends on local hardware.
