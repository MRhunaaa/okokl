# Directing a new 45-second Short

Begin with [Let Her Down Easy](../clockwork/Easy-scenes.jpg) and [Catch & Release](../tide/Saltwick-scenes.jpg). Both start with “In this town...” and play a ridiculous rule completely straight. The two films use different worlds, casts and physical jokes. Build the next story around an action the viewer can understand with the sound off.

## Check the workstation

Use Python 3.12, Node 24, FFmpeg 7 with libx264 and libass, FFprobe, DejaVu Sans and DejaVu Serif including bold. From a clone with dependencies available run the following.

```sh
python -m pip install -r requirements.lock.txt
npm --prefix clockwork install
npm --prefix tide install
python -m unittest discover -s tests -v
python benchmark.py both
```

The benchmark runs from temporary subdirectories. It builds the mixes, mouth tracks, subtitles and contact reports from code and included voice takes, then renders six stills per story. It compares the sample files to [recorded SHA-256 values](../tests/samples.json). A mismatch can arise from native fonts or a codec. Inspect and report differences before deciding whether the environment is suitable. A sample test cannot establish equality of all frames.

To reproduce an existing episode, keep the take names and locked settings. Use the following commands in a working copy. Substitute tide for clockwork throughout for Saltwick.

```sh
python clockwork/test_render.py
python clockwork/build.py all
python clockwork/checks.py
python clockwork/review.py
python studio.py compare clockwork
```

## Build a distinct episode

Create a separate episode directory. Take the drawing helpers in engine/00-paint.js and adapt the rendering and audio infrastructure. Keep the old films available as read-only examples. Invent the lead, supporting cast, sets, outfits, voice timing, score, props and ending. Track the new module order in both runner.cjs and geometry.cjs. Replace the production-specific file names, ranges, speaker lists and tests as you go.

**Story pass.** Sketch ten premises privately. Pick one whose opening action sets up a second meaning at the end. Write the last shot first. Give each character a sensible immediate goal. Stage the first absurd action on frame zero and start the English take with “In this town...”. Let the straight character's reaction land before the next line. Remove any sentence that repeats a visible joke. Decide the duration of each silence by playing the edit aloud.

**Blocking pass.** Record an inclusive start and exclusive end frame for each beat, speaker, eye target, expression, weight-bearing foot, grip, reveal, lens move, caption area, audio cue and exit pose. Test the silhouettes in a 270 × 480 preview. Reserve space for the right-side Shorts controls and bottom channel strip. The render segments in build.py divide CPU work. Several camera cuts can occur within one segment.

| Example frames | Study the decision | How to test a new shot |
|---|---|---|
| Easy 0–449 | Photograph tears, hourly rate appears, watch starts | A viewer should identify the offer and the hidden cost on mute. |
| Easy 450–1163 | A pause follows the bus line. The noodle drives a silent gag. | Scrub from each wrist to its chopsticks and follow the noodle endpoints to the mouths. |
| Easy 1164–1403 | The wide pose establishes who kneels. The insert clarifies the ring transfer. | Verify the same hand, approach direction and scale on each side of a cut. |
| Easy 1404–2699 | The clock remains in view. A child changes the meaning of the call. | Keep the visual clue readable. Time the last reveal against the final word. |
| Saltwick 0–905 | The pull, catch and photo establish evidence for later. | Track the boot contact, fishing line tension and water crossing. |
| Saltwick 906–2117 | The phone insert reuses the actors as an illustration. | Match clothing and pose inside the insert and the original action. |
| Saltwick 2118–2699 | A tight shot withholds the driver's identity. | Run the approach frame by frame to catch spoilers near the edges. |

**Painting pass.** Draw in local 720 × 1280 portrait coordinates at 1.5× for the master. Anchor texture seeds in the object so cloth, wood and highlights travel with it. Separate distant structures, air, background action, characters, front occluders and particles. Use consistent warm key light, cool shadow color and small contact shadows. Show seams and wear where they explain shape. Preserve bright readable eyes at night. Animate face asymmetry, lids, gaze and jaw separately. Delay secondary cloth and hair motion until after the change in direction.

## The watch regression

[Inspect the large grip](../clockwork/grip.jpg) and [the eight camera samples](../clockwork/watch.jpg). The hand originally appeared to go through the watch. The correction uses separate drawing layers, a shared local anchor and a second check for clearance.

1. In [rig.js](../clockwork/rig.js), position the wrist once. Draw the rear palm, call the prop renderer, then draw the curled fingers. For the pinch, the local contact sits at (13, 5.85).
2. In [props.js](../clockwork/props.js), hang the bow from the same point. Rotate the watch about that point. The center is 92 units down in a child transform scaled by 0.85. Rotating the entire hand and prop about the dial would shift the grip.
3. [geometry.cjs](../clockwork/geometry.cjs) samples the actual Canvas transform. [checks.py](../clockwork/checks.py) normalizes projected distances by scale. Besides matching the pinch and bow, it checks wrist-to-dial distance minus 27 and 65 × 0.85. The smallest measured clearance was 2.0024 local units over 791 samples. These radii belong to this particular drawing. Measure the new silhouettes and set the bounds before testing them.
4. Inspect the first and last contact, maximum swing, largest zoom, reversals, release and one frame on either side. Look for a ring through a finger, a detached wrist, a prop obscuring an expression or a missing shadow. Preserve the last attached transform when switching to free motion. Make missing probe samples fail the test.
5. Recheck the encoded video with captions. [contact_view.py](../clockwork/contact_view.py) makes phone-size crops and a full-size detail. A wrist test cannot detect a subtitle over a watch.

## Sound and delivery

Record or synthesize fresh takes. The two examples use 24 kHz mono PCM WAV takes, edited in mix.py. The line index in lines/lines.json maps to its WAV filename. Keep unused takes out of the schedule. A reused take number can cause voices.py to skip synthesis. Measure onset and ending against playback, drive the mouth curves from the edited waveform and author highlights in captions.py. Keep each cue at five words or fewer. Rebuild mouth controls and animation after changing speech.

Use material-specific Foley. A latch, door swing and wooden impact have different attacks and tails. Listen without the picture and check that the action is recognizable. In [score.py](../clockwork/score.py) a small swing ensemble leaves room for the bus joke, ticks and noodle impact. The proposal uses strings from mix.py. Give the next film its own motif and intentional rests. Check the quietest line on a phone speaker. The delivered mixes measured −14.6 and −14.5 LUFS integrated.

Render by integer frame at 60 fps. Inspect the full 45 seconds with and without captions, once muted and once with sound. Run order-independence checks, landmark checks and full stream review. Compare both decoded cuts, verify matching audio, review subtitle visibility and inspect every flagged frame. Fix the underlying staging and repeat. The final deliverables are two 1080 × 1920 H.264 MP4s, stereo AAC, English SRT, editable source, selected art, QA, five title options and a short description. State any unresolved differences.
