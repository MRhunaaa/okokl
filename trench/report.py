import numpy as np,cv2 as v, json,subprocess as sp
from pathlib import Path
def metrics(d):return np.loadtxt('review/'+d+'/metrics.csv',skiprows=1,delimiter=',')
a=metrics('final');b=metrics('first')
def row(label,values):
 s=np.nanmean(values,axis=0)
 return f'| {label} | {len(values)} | {s[3]:.2f} | {s[4]:.2f} | {s[5]:.3f} | {s[7]:.2f} | {s[2]:.3f} | {s[8]:.1f} |'
cuts=sorted(np.argsort(a[:,9])[-4:].tolist())
txt="""# Trench reconstruction review

The supplied file was hook_720.mp4. The reference and three exports are silent. Each instrumented pass decoded 438 frames. All measurements below compare the captioned reconstruction with the supplied reference. The four largest changes between consecutive frames in the final render were at frames """+', '.join(map(str,cuts))+""".

## Export verification

| File | Codec | Dimensions | Frame rate | Duration | Frames | Audio streams |
|---|---|---|---|---|---|---|
"""
for file in ['Clean.mp4','Clean-1080.mp4','Comparison.mp4']:
 streams=json.loads(sp.check_output(['ffprobe','-loglevel','error','-count_frames','-show_streams','-of','json',file]))['streams']
 im=streams[0]
 assert im['nb_read_frames']=='438' and im['avg_frame_rate']=='30/1' and len(streams)==1 and float(im['duration'])==14.6
 txt+=f"| {file} | {im['codec_name']} | {im['width']} × {im['height']} | {im['avg_frame_rate']} | {float(im['duration']):.3f} s | {im['nb_read_frames']} | 0 |\n"
txt+="""
## Comparison by shot

| Pass or frames | Frames | Face center error px | Face velocity error px/frame | Face overlap | Camera error px | SSIM | Luma MAE |
|---|---|---|---|---|---|---|---|
"""+row('First pass',b)+'\n'+row('Final pass',a)+'\n'
for shot in range(1,6):
 sub=a[a[:,1]==shot]
 txt+=row(f'{int(sub[0,0])}–{int(sub[-1,0])}',sub)+'\n'
txt+=f"""
The face detector found a candidate in {np.isfinite(a[:,3]).sum()} of 438 final frames. It compares the centroid of the bounding rectangle of a pale connected region near the lead character. Position accuracy benefits from having used those same measured centers to drive the rig. This score does not measure the correctness of the expressions. Face overlap is intersection over union of pale pixels near the face. Velocity error measures the change in center error on adjacent frames within a shot.

Camera error compares the motion of four points under robust optical flow fits from the start of each shot. Characters and parallax can affect the fits. The camera metric is a proxy for relative motion. SSIM and mean absolute luminance error use 180 × 320 grayscale images. The CSV includes a permissive edge proximity score with a two pixel tolerance at that scale. Busy textures can inflate it. The contact sheets show the reference, the captioned render and an absolute luminance difference map for each frame, with yellow indicating larger differences.

## Visual review

- **0–37.** The original pose, moving flag and throwing action are present. Shovel perspective, airborne clods, the pin and background reaction differ.
- **38–86.** The high view uses a custom projection of the shared materials. The trench corners, walkways, scale of the extras and soil pattern are visibly different.
- **87–153.** Camera travel, foot contacts, pointing and the wink are keyed separately. The arc of each foot, shovel motion and wall silhouette are approximate.
- **154–214.** The flash, dust, crouch and wide eyes occur in this shot. The field, platform, background figures and debris have different silhouettes.
- **215–437.** The dialogue includes the red face, gestures, sandcastle collapse and pin placement. The mustache, arm bends, hand contacts, pin trajectory and individual mouth poses differ. Caption font, scale and transition frames are approximate.

The still illustration and the footage have different compositions. The video controls framing here. No reference frames enter the renderer. Comparison files contain reference thumbnails solely for inspection. These results do not establish pixel equivalence or a fully reconstructed free camera 3D world.
"""
Path('Comparison-report.md').write_text(txt)
print(txt[:1400])
