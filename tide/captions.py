"""Caption edits in seconds. Frames are snapped to the nearest sixtieth."""
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent)
groups=[
(0,.87,'In this *town…'),
(.87,2,'the *fish go fishing.'),
(2.12,3.34,'Oh! *Twenty bucks.'),
(4.01,4.96,'Dad! You got *one!'),
(5.06,5.64,'*Easy.'),
(5.64,6.84,'Let him *tire himself out.'),
(7.01,7.97,'I’m *tired.'),
(8.12,9.18,'Two hundred'),
(9.18,10,'and *forty pounds.'),
(10.06,11.11,'One *eighty-five.'),
(11.24,11.93,'They *lie'),
(11.93,12.71,'when they’re *scared.'),
(15.16,15.88,'*Frank?'),
(16.04,16.64,'Why are *you'),
(16.64,17.47,'on a *dating app?'),
(17.65,18.09,'What?'),
(18.09,19.27,'I’m *not on a dating app.'),
(19.44,20.16,'Then who the *hell'),
(20.16,20.87,'is *this?'),
(21.04,22.29,'Oh, that’s *Dennis.'),
(22.46,23.27,'*Dennis.'),
(23.45,24.22,'He *picked me up'),
(24.22,25.12,'down at the *pier.'),
(25.27,25.87,'*And?'),
(26,27.31,'Gave me *twenty bucks.'),
(27.70,28.51,'We *kissed.'),
(29.43,30.26,'I should’ve *led'),
(30.26,31.13,'with the *fishing.'),
(31.31,32.01,'Wait a *minute.'),
(32.01,32.59,'Why are *you'),
(32.59,33.34,'on a dating app?'),
(33.55,34.06,'I’m *not.'),
(34.06,35.17,'My *mother sent me this.'),
(35.42,36.11,'Mom, are you'),
(36.11,36.55,'on a *date'),
(36.55,37.15,'with a *fish?'),
(37.32,38.04,'*Linda.'),
(38.04,39.47,'I’m *seventy-nine.'),
(39.55,41.06,'He owns a *boat.'),
(41.22,42.26,'And he can *drive'),
(42.26,43.24,'at *night.'),
(43.32,44.90,'Seat belt, *gorgeous.')]
groups[16:17]=[(18.09,18.58,'I’m *not on'),(18.58,19.27,'a dating app.')]
lines=[(round(60*a),round(60*b),w) for a,b,w in groups]
header="""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
ScaledBorderAndShadow: yes
WrapStyle: 2
YCbCr Matrix: TV.709
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Speech,DejaVu Sans,83,&H00FFFFFF,&H00FFFFFF,&H001B1016,&H7406000A,-1,0,0,0,100,100,-1,0,1,7,4,5,0,0,0,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
def ass(n):
    cs=n*100//60
    return f'0:00:{cs//100:02d}.{cs%100:02d}'
def srt(n):
    ms=round(n*1000/60)
    return f'00:00:{ms//1000:02d},{ms%1000:03d}'
with open('captions.ass','w',encoding='utf8') as a,open('captions.srt','w',encoding='utf8') as s:
    a.write(header)
    for i,(start,end,words) in enumerate(lines):
        assert len(words.split())<=5
        text=words.replace('*','')
        from PIL import ImageFont
        font=ImageFont.truetype("DejaVuSans-Bold.ttf",100)
        px=round(min(97,87500/font.getlength(text)))
        face=' '.join((r'{\1c&H57E3FF&}'+w[1:]+r'{\1c&HFFFFFF&}') if w.startswith('*') else w for w in words.split())
        y=1450
        if 4<=start/60<7 or 8<=start/60<13:y=1514
        if 8<=start/60<10 or 11.22<=start/60<12.73:y=1298
        if 19.33<=start/60<20.95:y=182
        if 35.3<=start/60<39.4:y=1404
        pos=r'{\pos(508,'+str(y)+r')\fs'+str(px)+r'\fscx94\fscy94\t(0,70,\fscx100\fscy100)}'
        a.write(f'Dialogue: 0,{ass(start)},{ass(end)},Speech,,0,0,0,,{pos}{face}\n')
        s.write(f'{i+1}\n{srt(start)} --> {srt(end)}\n{text}\n\n')
