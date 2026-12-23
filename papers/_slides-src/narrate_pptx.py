#!/usr/bin/env python3
"""
TOOL:    narrate_pptx.py
FAMILY:  papers-presentations
VERSION: 1.3.0
DATE:    2026-12-24
CHAT:    Will AI search forever for what does not exist (article)
CHANGES: 1.3.0 - --redo for selected slides, --mp4 makes the video version, voice files downloaded when missing,
                 extra respellings from a "respell" entry in the --say file; years spoken as twenty 25
         1.2.0 - respelling list so names are pronounced properly (speech only, notes keep the correct spelling)
         1.1.0 - --say file.json gives spoken text for slides whose notes are instructions to the presenter
         1.0.0 - reads each slide's speaker notes with an offline voice (Kokoro), embeds one MP3 per slide with
                 auto-play and auto-advance; can keep only the first N slides for a sample
"""
__version__ = "1.3.0"
import argparse, io, json, re, subprocess, tempfile
from pathlib import Path
import numpy as np, soundfile as sf
from PIL import Image, ImageDraw
from lxml import etree
from pptx import Presentation
from pptx.media import Video
from pptx.opc.constants import RELATIONSHIP_TYPE as RT
from pptx.parts.media import MediaPart
from kokoro_onnx import Kokoro

MODELS = Path.home() / '.cache' / 'kokoro'
MODEL_URL = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
P = 'http://schemas.openxmlformats.org/presentationml/2006/main'
A = 'http://schemas.openxmlformats.org/drawingml/2006/main'
R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
P14 = 'http://schemas.microsoft.com/office/powerpoint/2010/main'
RT_MEDIA = 'http://schemas.microsoft.com/office/2007/relationships/media'
RESPELL = {'Erdős': 'Airdish', 'Wegener': 'Vaygunner', 'Bhāskara': 'Bah-skuh-ruh', "Bayes'": 'Bayz', 'around 1150': 'around eleven fifty',
           'haivijayanand dot github': 'Hi Vee-jay Aanand, dot git hub,'}
LEAD, TAIL = 600, 1000          # ms of silence before the voice, and before the next slide


def model(name):
    f = MODELS / name
    if not f.exists():
        MODELS.mkdir(parents=True, exist_ok=True)
        tmp = f.with_suffix('.part')
        subprocess.run(['curl', '-sSfL', '-o', tmp, MODEL_URL + name], check=True); tmp.rename(f)
    return str(f)


def video(deck, adir, out):
    """Slides rendered by LibreOffice + the same audio -> one MP4."""
    with tempfile.TemporaryDirectory() as t:
        t = Path(t)
        subprocess.run(['soffice', '--headless', '--convert-to', 'pdf', '--outdir', t, deck], check=True, capture_output=True)
        subprocess.run(['pdftoppm', '-r', '110', '-png', next(t.glob('*.pdf')), t / 's'], check=True)
        parts = []
        for i, png in enumerate(sorted(t.glob('s-*.png')), 1):
            v = t / f'{i:03d}.mp4'; parts.append(f"file '{v}'")
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-loop', '1', '-framerate', '5', '-i', png, '-i', adir / f'{i:02d}.mp3',
                            '-af', f'adelay={LEAD}:all=1,apad=pad_dur={TAIL / 1000}', '-vf', 'scale=1280:-2,format=yuv420p',
                            '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'stillimage', '-c:a', 'aac', '-b:a', '128k',
                            '-ar', '44100', '-shortest', v], check=True)
        (t / 'l.txt').write_text('\n'.join(parts))
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', t / 'l.txt', '-c', 'copy',
                        '-movflags', '+faststart', out], check=True)


def icon():
    im = Image.new('RGBA', (160, 160), (0, 0, 0, 0)); d = ImageDraw.Draw(im); c = (242, 183, 5, 255)
    d.polygon([(20, 60), (48, 60), (84, 28), (84, 132), (48, 100), (20, 100)], fill=c)
    for r in (22, 42): d.arc((84 - r, 80 - r, 84 + r + 8, 80 + r), -50, 50, fill=c, width=9)
    b = io.BytesIO(); im.save(b, 'PNG'); b.seek(0); return b


def speak(k, text, voice, speed, mp3):
    lang = {'b': 'en-gb'}.get(voice[0], 'en-us')
    for x, y in RESPELL.items(): text = text.replace(x, y)
    text = re.sub(r'\b20(\d\d)\b', r'twenty \1', text)      # years: 2025 -> twenty 25
    out = []
    for s in re.split(r'(?<=[.!?:])\s+', text.strip()):
        a, sr = k.create(s, voice=voice, speed=speed, lang=lang)
        out += [a, np.zeros(int(sr * .28), dtype=a.dtype)]
    a = np.concatenate(out); wav = mp3.with_suffix('.wav'); sf.write(wav, a, sr)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', 'loudnorm=I=-17:TP=-1.5', '-ar', '44100',
                    '-b:a', '96k', mp3], check=True)
    return len(a) / sr


def embed(prs, slide, mp3, dur_s):
    part = slide.part
    media = MediaPart.new(prs.part.package, Video.from_blob(mp3.read_bytes(), 'audio/mpeg', mp3.name))
    r_media, r_audio = part.relate_to(media, RT_MEDIA), part.relate_to(media, RT.AUDIO)
    size = 252000
    pic = slide.shapes.add_picture(icon(), (prs.slide_width - size) // 2, prs.slide_height - 306000, size, size)
    pic.name = 'Narration'; sid = pic.shape_id; el = pic._element
    cnv = el.find(f'.//{{{P}}}cNvPr')
    cnv.insert(0, etree.fromstring(f'<a:hlinkClick xmlns:a="{A}" xmlns:r="{R}" r:id="" action="ppaction://media"/>'))
    nv = el.find(f'.//{{{P}}}nvPr')
    nv.append(etree.fromstring(f'<a:audioFile xmlns:a="{A}" xmlns:r="{R}" r:link="{r_audio}"/>'))
    nv.append(etree.fromstring(
        f'<p:extLst xmlns:p="{P}"><p:ext uri="{{DAA4B4D4-6D71-4841-9C94-3DE7FCFB9230}}">'
        f'<p14:media xmlns:p14="{P14}" xmlns:r="{R}" r:embed="{r_media}"/></p:ext></p:extLst>'))
    sld = slide._element
    for tag in ('transition', 'timing'):
        for e in sld.findall(f'{{{P}}}{tag}'): sld.remove(e)
    ms = int(dur_s * 1000)
    trans = f'<p:transition xmlns:p="{P}" spd="med" advClick="1" advTm="{LEAD + ms + TAIL}"><p:fade/></p:transition>'
    timing = f'''<p:timing xmlns:p="{P}"><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>
<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>
<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>
<p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>
<p:par><p:cTn id="5" presetID="1" presetClass="mediacall" presetSubtype="0" fill="hold" nodeType="afterEffect"><p:stCondLst><p:cond delay="{LEAD}"/></p:stCondLst><p:childTnLst>
<p:cmd type="call" cmd="playFrom(0.0)"><p:cBhvr><p:cTn id="6" dur="{ms}" fill="hold"/><p:tgtEl><p:spTgt spid="{sid}"/></p:tgtEl></p:cBhvr></p:cmd>
</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn>
<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>
<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>
<p:audio><p:cMediaNode vol="80000"><p:cTn id="7" fill="hold" display="0"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst>
<p:endCondLst><p:cond evt="onStopAudio" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:endCondLst></p:cTn>
<p:tgtEl><p:spTgt spid="{sid}"/></p:tgtEl></p:cMediaNode></p:audio>
</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>'''
    parser = etree.XMLParser(remove_blank_text=True)
    anchor = sld.find(f'{{{P}}}clrMapOvr')
    if anchor is None: anchor = sld.find(f'{{{P}}}cSld')
    t = etree.fromstring(trans); anchor.addnext(t); t.addnext(etree.fromstring(timing, parser))


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('deck'); ap.add_argument('out'); ap.add_argument('--voice', default='bm_george')
    ap.add_argument('--speed', type=float, default=.95); ap.add_argument('--first', type=int, default=0)
    ap.add_argument('--say', help='JSON {"slide number": "spoken text"}')
    ap.add_argument('--redo', help='speak only these slides (4,5); others reuse their existing audio')
    ap.add_argument('--mp4', action='store_true', help='also write <out>.mp4')
    a = ap.parse_args()
    redo = set(map(int, a.redo.split(','))) if a.redo else None
    say = json.loads(Path(a.say).read_text()) if a.say else {}
    RESPELL.update(say.get('respell', {}))
    k = Kokoro(model('kokoro-v1.0.onnx'), model('voices-v1.0.bin'))
    prs = Presentation(a.deck)
    if a.first:
        ids = prs.slides._sldIdLst
        for s in list(ids)[a.first:]: prs.part.drop_rel(s.rId); ids.remove(s)
    adir = Path(a.out).with_suffix(''); adir.mkdir(parents=True, exist_ok=True)
    for i, s in enumerate(prs.slides, 1):
        f = adir / f'{i:02d}.mp3'
        txt = say.get(str(i)) or s.notes_slide.notes_text_frame.text
        s.notes_slide.notes_text_frame.text = txt
        if redo and i not in redo and f.exists(): d = sf.info(f.with_suffix('.wav')).duration
        else: d = speak(k, txt, a.voice, a.speed, f)
        embed(prs, s, f, d); print(f'slide {i}: {d:.1f} s', flush=True)
    prs.save(a.out)
    if a.mp4: video(a.out, adir, Path(a.out).with_suffix('.mp4'))
