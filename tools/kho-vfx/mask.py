# Tach mat na nhan vat cho 1 thu muc khung: python mask.py <model> <in_dir> <out_dir>
import os, sys
os.environ.setdefault('U2NET_HOME', 'D:/tools/rembg-models')
from rembg import new_session, remove
from PIL import Image
model, src, dst = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(dst, exist_ok=True)
s = new_session(model, providers=['CPUExecutionProvider'])
for f in sorted(os.listdir(src)):
    if not f.lower().endswith(('.png', '.jpg')): continue
    im = Image.open(os.path.join(src, f)).convert('RGB')
    m = remove(im, session=s, only_mask=True)
    m.save(os.path.join(dst, os.path.splitext(f)[0] + '.png'))
    print(f, flush=True)
