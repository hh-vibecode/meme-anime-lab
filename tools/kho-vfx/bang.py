# Bang khung cac doan da do: moi doan 1 hang (10 khung deu + khung impact vien do)
#   python bang.py <do.json> <out.jpg> [cot=10] [cao=90]
import json, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw
FF = 'D:/tools/ffmpeg/ffmpeg.exe'
d = json.load(open(sys.argv[1], encoding='utf8')); out = sys.argv[2]
C = int(sys.argv[3]) if len(sys.argv) > 3 else 10; TH = int(sys.argv[4]) if len(sys.argv) > 4 else 90
TW = int(round(TH * d['w'] / d['h'] / 2)) * 2
def grab(t):
    b = subprocess.run([FF, '-nostdin', '-v', 'error', '-ss', '%.3f' % t, '-i', d['src'], '-frames:v', '1', '-vf', f'scale={TW}:{TH}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return Image.frombytes('RGB', (TW, TH), b) if len(b) == TW * TH * 3 else Image.new('RGB', (TW, TH))
rows = d['doan']; LW = 54
sheet = Image.new('RGB', (LW + C * TW, len(rows) * (TH + 4)), (20, 20, 20)); dr = ImageDraw.Draw(sheet)
for i, g in enumerate(rows):
    ts = sorted(set([round(g['a'] + (g['b'] - g['a']) * k / (C - 1), 2) for k in range(C)])); imp = g['imp_t']
    # thay khung gan impact nhat bang dung khung impact
    for it in imp[:C // 2]:
        j = min(range(len(ts)), key=lambda k: abs(ts[k] - it)); ts[j] = it
    y = i * (TH + 4)
    dr.text((3, y + 3), '#%d' % (i + 1), fill=(255, 255, 0)); dr.text((3, y + 18), '%.1f-' % g['a'], fill=(200, 200, 200)); dr.text((3, y + 32), '%.1fs' % g['b'], fill=(200, 200, 200))
    dr.text((3, y + 50), 'd%.0f' % g['diem'], fill=(255, 120, 120))
    for k, t in enumerate(ts[:C]):
        im = grab(t); x = LW + k * TW; sheet.paste(im, (x, y))
        if t in imp: dr.rectangle([x, y, x + TW - 1, y + TH - 1], outline=(255, 0, 0), width=2)
sheet.save(out, quality=80); print(out, sheet.size)
