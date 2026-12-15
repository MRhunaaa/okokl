"""Spoken phrases. Start and exclusive end are output frame numbers."""
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent)
lines=[
(0,35,'In this *town...'),
(36,62,'if you *complain'),
(62,101,"about somebody’s *job,"),
(102,128,'it’s *yours.'),
(130,167,'This coffee’s *cold.'),
(188,213,'What *dumbass'),
(213,239,'runs this town?'),
(251,290,'Oh, thank *God.'),
(297,338,'*Eleven years.'),
(344,359,'Wait.'),
(359,379,'So all I have'),
(379,396,'to do is be'),
(396,433,'a *terrible mayor?'),
(460,478,'Well?'),
(484,505,'*Best mayor'),
(505,529,'we’ve ever had.'),
(537,560,'Your *house'),
(560,582,'is on *fire!'),
(591,611,'I *love the'),
(611,642,'open *floor plan.'),
(651,693,'*Four more years!'),
(703,730,'Where the *hell'),
(730,763,'is the *fire *department?!'),
(794,818,'Oh, *shit.'),
(822,841,'Who the *hell'),
(841,860,'came up with'),
(860,888,'this *stupid rule?'),
(906,945,'*Congratulations.'),
(950,973,'You’re *God.'),
(981,997,'Cool.'),
(997,1037,'I’m turning off *gravity.'),
(1063,1089,'You *idiot!'),
(1093,1124,'You’re the *worst God'),
(1124,1147,'we’ve ever had!'),
(1164,1201,'Oh, *damn it.'),
(1217,1254,'How’s the *coffee?'),
(1272,1294,'It’s...'),
(1313,1345,'*Perfect.') ]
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
    cs=n*100//30
    return f'0:00:{cs//100:02d}.{cs%100:02d}'
def srt(n):
    ms=round(n*1000/30)
    return f'00:00:{ms//1000:02d},{ms%1000:03d}'
with open('captions.ass','w',encoding='utf8') as a,open('captions.srt','w',encoding='utf8') as s:
    a.write(header)
    for i,(start,end,words) in enumerate(lines):
        assert len(words.split())<=5
        text=words.replace('*','')
        px=72 if len(text)>20 else 82 if len(text)>16 else 89
        if start in (651,794):px=94
        face=' '.join((r'{\1c&H4CDBFF&}'+w[1:]+r'{\1c&HFFFFFF&}') if w.startswith('*') else w for w in words.split())
        y=1470 if start in (344,359,379,396,537,560,703,730) else 1390
        pos=r'{\pos(502,'+str(y)+r')\fs'+str(px)+'}'
        a.write(f'Dialogue: 0,{ass(start)},{ass(end)},Speech,,0,0,0,,{pos}{face}\n')
        s.write(f'{i+1}\n{srt(start)} --> {srt(end)}\n{text}\n\n')
