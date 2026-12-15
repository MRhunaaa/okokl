# Idlewick studio handoff for coding assistants

## Read RULES.md first

[RULES.md](RULES.md) is binding for every new video. It lists each mistake already made and the rule that replaces it. Every episode needs new characters, new locations and a new theme: write a brief like [brief.example.json](brief.example.json) and run `python novelty.py brief.json` until it passes, before drawing anything. When the owner points out a fault, fix that kind of fault in every shot and add the rule the same day. The newest production, and the best engine for human characters, is [returns](returns/README.md).

## Start with the requested result

- **Get the delivered files.** Run `python studio.py restore clockwork` then `python studio.py inspect clockwork`. Substitute `tide` for Saltwick, `previews` for smaller Saltwick exports, `sky` for the 45-second 30 fps film, `short` for its 30-second predecessor or `trench` for the silent study. Use no selection for the full collection. Preserve the recorded hashes. A successful restore establishes identity with the existing files.
- **Rebuild a specific film.** Read that directory's README and versions. Run the [sample checks](docs/DIRECTING.md#check-the-workstation) for either 60 fps production. Render from source and compare the new MP4s with `python studio.py compare clockwork` or `python studio.py compare tide`. Use [the earlier workflow](docs/PRODUCTION.md) for sky, short and trench. Keep archived exports out of the render inputs. Report actual hashes and differences.
- **Make the next episode.** Read [DIRECTING.md](docs/DIRECTING.md), then inspect both current productions. Use a new folder, a different premise, fresh character silhouettes and new locations. Reuse the painter, timing math, audio and QA techniques. Establish new visual anchors and redraw every story-specific prop. Read the [Indonesian prompts](docs/PROMPT-ID.md) for a production brief. Deliver the working film and sources.

## Inspect these files first

| Question | Inspect |
|---|---|
| What quality is expected? | clockwork/Easy-scenes.jpg, tide/Saltwick-scenes.jpg, both sets of review-0.jpg through review-2.jpg |
| How should fingers wrap around props? | clockwork/grip.jpg, watch.jpg, rig.js, props.js, geometry.cjs, checks.py |
| How do several sets stay coherent? | tide/film.js, ocean.js, house.js, drive.js, RULES.md |
| How do performances drive mouths? | lines/lines.json, mix.py, mouths.json, clockwork/faces.js and tide/actors.js |
| How do I time jokes and music? | clockwork/score.py, mix.py, captions.py and the final two exports at playback speed |
| What gets checked? | contacts.json, review.json, test_render.py, tests/samples.json and benchmark.py |

## Finish honestly

Deliver both 1080 × 1920 cuts, English SRT, original source, separate score when applicable, five titles, a description and review evidence. Inspect hands at 1:1 and the full cut at phone size. Listen in stereo and mono. Record unresolved issues. Treat reported statistics as evidence about individual tests. Generated facial cues approximate speech. New projects need their own checks. Retention and audience response need real viewer data.
