"""Start and exclusive end times. Asterisk marks emphasis."""
import os
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
groups=[
(0,.82,'In this *town…'),
(.82,1.91,'you can *hire a guy'),
(1.91,3.24,'to *dump your girlfriend.'),
(3.48,4.85,'*Twenty bucks an hour.'),
(4.94,5.54,'Fine. Just…'),
(5.54,6.56,'let her down *easy.'),
(6.68,7.41,'Got it.'),
(7.61,8.19,'*Emma?'),
(8.19,8.95,'Ben sent me.'),
(9.02,10.07,'He’s *breaking up with me,'),
(10.07,10.66,'isn’t he?'),
(10.74,11.45,'*Yeah.'),
(11.55,12.18,'He couldn’t tell me'),
(12.18,12.92,'*himself?'),
(12.99,13.85,'He made me take'),
(13.85,14.63,'the *bus.'),
(14.93,15.8,'You *hungry?'),
(15.95,16.84,'I could *eat.'),
(19.55,20.09,'Emma…'),
(20.09,21.13,'Will you *marry me?'),
(21.31,22.14,'*Yes!'),
(23.60,24.22,'Hello?'),
(24.31,25.29,'Good news, Ben.'),
(25.29,26.13,'You’re *single.'),
(26.17,27.01,'Who is this?'),
(27.04,27.91,'The guy you *hired'),
(27.91,29.24,'to break up with Emma.'),
(29.35,29.79,'That was'),
(29.79,30.63,'*six years ago!'),
(30.69,31.86,'You said *easy.'),
(31.98,32.53,'And you’re sure'),
(32.53,33.22,'she’s *over me?'),
(33.30,34.09,'Hang on.'),
(34.16,34.72,'Honey?'),
(34.72,35.49,'You still think'),
(35.49,36.03,'about *Ben?'),
(36.10,37.33,'Who the *fuck is Ben?'),
(37.54,38.59,'Yeah, you’re *good.'),
(38.71,39.17,'Wait.'),
(39.17,39.68,'Are you *still'),
(39.68,40.42,'on the *clock?'),
(40.57,41.09,'Daddy?'),
(41.09,41.82,'Who’s *that?'),
(41.96,42.75,'That’s the *man'),
(42.75,43.56,'who’s putting you'),
(43.56,44.49,'through *college.')]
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
        call=any(a*60<=start<b*60 for a,b in [(24.25,26.1),(27,29.29),(30.65,31.9),(33.25,34),(37.51,38.64)])
        reply=294<=start<399
        x=374 if call else 624 if reply else 508
        width=656 if call else 706 if reply else 875
        px=round(min(97,width*100/font.getlength(text)))
        face=' '.join((r'{\1c&H57E3FF&}'+w[1:]+r'{\1c&HFFFFFF&}') if w.startswith('*') else w for w in words.split())
        if text=="to break up with Emma.":
            face="to break up"+r"\Nwith Emma."
            px=84
        y=1450
        if start<197:y=1380
        if 2280<start<2650:y=1488
        if 197<=start<294:y=1510
        pos=r'{\pos(' +str(x)+','+str(y)+r')\fs'+str(px)+r'\fscx94\fscy94\t(0,70,\fscx100\fscy100)}'
        a.write(f'Dialogue: 0,{ass(start)},{ass(end)},Speech,,0,0,0,,{pos}{face}\n')
        s.write(f'{i+1}\n{srt(start)} --> {srt(end)}\n{text}\n\n')
