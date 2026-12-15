# Trench reconstruction review

The supplied file was hook_720.mp4. The reference and three exports are silent. Each instrumented pass decoded 438 frames. All measurements below compare the captioned reconstruction with the supplied reference. The four largest changes between consecutive frames in the final render were at frames 38, 87, 154, 215.

## Export verification

| File | Codec | Dimensions | Frame rate | Duration | Frames | Audio streams |
|---|---|---|---|---|---|---|
| Clean.mp4 | h264 | 720 × 1280 | 30/1 | 14.600 s | 438 | 0 |
| Clean-1080.mp4 | h264 | 1080 × 1920 | 30/1 | 14.600 s | 438 | 0 |
| Comparison.mp4 | h264 | 720 × 1280 | 30/1 | 14.600 s | 438 | 0 |

## Comparison by shot

| Pass or frames | Frames | Face center error px | Face velocity error px/frame | Face overlap | Camera error px | SSIM | Luma MAE |
|---|---|---|---|---|---|---|---|
| First pass | 438 | 8.82 | 0.87 | 0.579 | 6.66 | 0.102 | 50.3 |
| Final pass | 438 | 1.39 | 1.00 | 0.615 | 6.44 | 0.112 | 49.0 |
| 0–37 | 38 | 3.21 | 2.65 | 0.598 | 1.77 | 0.149 | 44.9 |
| 38–86 | 49 | 2.16 | 1.72 | 0.608 | 1.42 | 0.074 | 46.0 |
| 87–153 | 67 | 1.35 | 1.04 | 0.613 | 4.81 | 0.159 | 50.1 |
| 154–214 | 61 | 1.11 | 0.77 | 0.635 | 6.49 | 0.108 | 46.9 |
| 215–437 | 223 | 0.99 | 0.62 | 0.616 | 8.81 | 0.101 | 50.5 |

The face detector found a candidate in 438 of 438 final frames. It compares the centroid of the bounding rectangle of a pale connected region near the lead character. Position accuracy benefits from having used those same measured centers to drive the rig. This score does not measure the correctness of the expressions. Face overlap is intersection over union of pale pixels near the face. Velocity error measures the change in center error on adjacent frames within a shot.

Camera error compares the motion of four points under robust optical flow fits from the start of each shot. Characters and parallax can affect the fits. The camera metric is a proxy for relative motion. SSIM and mean absolute luminance error use 180 × 320 grayscale images. The CSV includes a permissive edge proximity score with a two pixel tolerance at that scale. Busy textures can inflate it. The contact sheets show the reference, the captioned render and an absolute luminance difference map for each frame, with yellow indicating larger differences.

## Visual review

- **0–37.** The original pose, moving flag and throwing action are present. Shovel perspective, airborne clods, the pin and background reaction differ.
- **38–86.** The high view uses a custom projection of the shared materials. The trench corners, walkways, scale of the extras and soil pattern are visibly different.
- **87–153.** Camera travel, foot contacts, pointing and the wink are keyed separately. The arc of each foot, shovel motion and wall silhouette are approximate.
- **154–214.** The flash, dust, crouch and wide eyes occur in this shot. The field, platform, background figures and debris have different silhouettes.
- **215–437.** The dialogue includes the red face, gestures, sandcastle collapse and pin placement. The mustache, arm bends, hand contacts, pin trajectory and individual mouth poses differ. Caption font, scale and transition frames are approximate.

The still illustration and the footage have different compositions. The video controls framing here. No reference frames enter the renderer. Comparison files contain reference thumbnails solely for inspection. These results do not establish pixel equivalence or a fully reconstructed free camera 3D world.
