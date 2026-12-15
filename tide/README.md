# Saltwick • Catch & Release

A 45-second English vertical short drawn with code. There are 2,700 distinct timeline samples at 60 fps and two 1080 × 1920 H.264 exports. The town, cast, layouts, script, Foley and prop choreography were created for this story. Only the low-level drawing library in engine/00-paint.js and parts of the export and mixing infrastructure carry over from the previous production.

## Build locally

Install Node 24, Python 3.12 and FFmpeg 7 with libass, libx264, AAC and FFprobe. Install DejaVu Sans and DejaVu Serif with Bold styles system-wide. Use a fresh directory with at least 1 GB available. Run these commands inside the extracted Saltwick folder.

```sh
npm install
python -m pip install -r requirements.txt
python mix.py
node runner.cjs still 0,182,281,440,508,619,836,986,1191,1674,2275,2511,2682
python build.py all
python checks.py
python review.py
```

View Saltwick.mp4 with captions and Saltwick-Clean.mp4 without them. The second version retains the painted lettering on the props. The ASS and SRT sidecars are in English. Run `node runner.cjs poster 753` for a 2160 × 3840 PNG. For a partial rebuild use `python build.py render 0 1 2` and then `python build.py finish` with all 11 cached groups present. Run `python build.py subs` for a caption-only update.

## Animation map

| Frames | Timing and direction |
|---|---|
| 0–237 | Reveal the bait, reach for it and get pulled off the pier. |
| 238–411 | Dennis and Junior reel in a catch aboard the Saltwick. |
| 412–481 | Cut down to Frank at water level. |
| 482–905 | Show the catch horizontally. Punch in on the weight correction. Photo, kiss and release. |
| 906–1159 | Linda confronts Frank at the kitchen counter. |
| 1160–1256 | A close-up of her phone remakes the catch using the same actor functions. |
| 1257–2117 | Alternating reaction close-ups, an awkward silence and a reversal. |
| 2118–2358 | Linda's mother answers the call in a night-time car. |
| 2359–2699 | The camera pulls back to reveal the driver. The seat belt and wink close the scene. |

The production uses layered procedural Canvas artwork with camera transforms and cached high-density brush textures. It does not need a 3D renderer or image assets. The clips and photos seen on the phone are drawn in code. Background and foreground assets are composed separately. The camera and every actor sample the absolute frame number divided by 60. No source video frames are embedded.

- harbor.js, ocean.js, house.js and drive.js contain the sets and shot timing. actors.js and bass.js draw the cast.
- The local Kokoro synthesizer made the six speaking voices. The recorded takes are in lines/ and can be replaced by 24 kHz mono PCM WAV files. Running voices.py is optional and requires kokoro-onnx 0.6.1 and external model files set with KOKORO and VOICES. No model download or internet connection is required to render once packages are installed.
- mix.py handles take selection, inflection, acoustic mouth shapes, musical accents, sound effects and stereo mix. Lip movement estimates the speech envelope and spectrum. It is not phoneme alignment. After editing the dialogue rerun the full render.
- geometry.cjs evaluates the drawing transforms on a minimal canvas. checks.py measures planted boot separation, projected speaking face centers and selected prop contacts. The checks measure distances in local drawing coordinates and eye centers in output pixels. They cannot certify every silhouette or occlusion.
- review.py uses FFprobe and decodes both MP4s. It verifies audio stream identity, frame counts and caption coverage, and saves 90 sampled frames in three contact sheets. See review.json, contacts.json and upload.md.
- The camera and contact review approach was informed by the public [WinkLore cartoon-shorts-kit](https://github.com/WinkLore/cartoon-shorts-kit). The production uses its own renderer and checks. The set and cast from the example are not used.
