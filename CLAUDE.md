# Idlewick production handoff

Start at the repository root. The most detailed film is `sky/`. Follow the user's requested mode. Running this code requires no language model, external image generator or cloud rendering account.

## Recover the original

Run `python studio.py restore sky` and `python studio.py inspect sky`. Return the two MP4s from `restored/` and the matching SHA-256 values. Run without `sky` for the complete collection. These are archived originals. Describe them as restored files. Use this route for a byte-identical copy on any system.

## Reproduce from source

1. Read `docs/PRODUCTION.md`, `sky/README.md`, `sky/captions.py` and the recorded environment. Use a fresh working copy. The build regenerates local audio, mouth controls, captions and exports.
2. Keep the voice takes, procedural geometry, integer frame timing, aspect ratio, rendering density, colors, fonts, seeds and encoding options fixed. The shipped WAV takes are part of the source. Re-synthesizing speech changes timing and can change the movie.
3. Run `python sky/test_render.py`, `python sky/build.py all`, `python sky/review.py`, `python sky/audit.py`, then `python studio.py compare sky`. Review the movie with sound, the output sheets and the cuts. See the precise commands in the production guide.
4. Report the actual comparison. If the hashes differ, check source files, dependency versions, recorded fonts, native canvas and FFmpeg. Preserve the original manifests and inspect the difference. Do not substitute archived MP4s for newly generated files in the test.
5. In this production the physical café sign and MAYOR sash stay in the clean cut. There are 1,350 frames at 30 fps. The first spoken words are “In this town...”. Both cuts use the same stereo AAC stream. The original review found 38 caption groups, at most four words and 1,060 frames containing captions.

## Create a new episode

Start from a copy of sky. Keep short, trench, the archived originals and their hashes intact. Read the shot breakdown in the production guide and inspect the reference material the user actually supplies. Measure motion instead of inventing measurements. Generate editable drawings and animation through code. Never feed reference pixels, downloaded characters or rendered movie frames into the painting pipeline. Treat video analysis as evidence for timing and blocking. The Trench tracker is tuned to one particular clip. It cannot automatically solve arbitrary new references.

Use separate local spaces for hands, faces, props and cameras. Maintain left-to-right continuity, anchored feet and matching prop contacts. Lock the dialogue and Foley schedule before adjusting poses. Inspect the joke with and without sound. Preview the actual first and last shots on a narrow display and check for stale pixels, captions across faces, detached hands, visible seams and dead air. Ship both cuts, the subtitle sidecar, editable source, titles, a description, and measured QA. Be precise about what was verified.
