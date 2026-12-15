# Moving the film to another machine

Use the two MP4 files for immediate playback. This source archive is independent of the original working directory. Extract the Saltwick directory and use the README build commands. The video does not call GitHub, YouTube, a hosted speech service or an image API.

The 60 fps master uses integer frames starting at 0. All dialogue takes, including alternates, are in lines/. The order and speaker IDs in mix.py are authoritative. The voice names in voices.py let you identify the synthetic cast if you supply compatible Kokoro weights separately. Rebuilding the voice takes is unnecessary. Keeping the WAV files preserves the performance and rhythm.

## Checks after changing a shot

1. Generate representative stills on both sides of every changed cut. Reuse the checks.py landmark tests and inspect for overlaps that numerical tests miss. The checks use the camera matrix from the current frame to normalize local distances.
2. Run python test_render.py to compare selected frame hashes in forward and reverse render order. A clean result establishes repeatability for those frames in the same environment.
3. For a change to the mix, run python mix.py before rendering. The amplitude curves for the new take will drive facial animation. Check captions.py for any timing changes.
4. Run python review.py after assembling both cuts. The script decodes every frame at reduced review size, compares caption motion against the clean delivery, checks the stream metadata and audio hash, and writes three contact sheets. The loudness readout uses FFmpeg's EBU R128 filter.
5. Run python gallery.py for the four-frame preview. To recreate the high-resolution cover use node runner.cjs poster 753. Run python pack.py to package the source.

## Boundaries

The 2.5D style is made with layered hand-authored vector paths, procedural paint and perspective staging. There is no navigable 3D environment. Motion and camera direction are specific to this story. Audio, including the Foley and short harmonic accents, is synthetic. The clean version includes all lettering that belongs to the illustrated objects. It omits dialogue captions. Results on another computer can differ with fonts, Skia, native libraries and encoding versions.
