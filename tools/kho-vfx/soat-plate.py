# Bang soat xoa nhan vat: moi doan 1 hang cap (goc tren, da xoa duoi), 6 khung co nhan vat trai deu
import json, os, sys
from PIL import Image, ImageDraw
K = 'D:/meme-anime-lab-videos/kho-vfx'; ids = sys.argv[2:]; TW, TH = 192, 108
rows = []
for id in ids:
    s = json.load(open(f'{K}/{id}/slot.json'))['slots']; have = [i for i, x in enumerate(s) if x]
    pick = [have[int(j * (len(have) - 1) / 5)] for j in range(6)] if have else []
    r = Image.new('RGB', (6 * TW, 2 * TH + 16), (20, 20, 20)); d = ImageDraw.Draw(r); d.text((4, 2), id, fill=(255, 220, 0))
    for j, i in enumerate(pick):
        g = Image.open(f'{K}/{id}/goc/{i:03d}.png').convert('RGB').resize((TW, TH)); p = Image.open(f'{K}/{id}/plate/{i:03d}.webp').convert('RGB').resize((TW, TH))
        r.paste(g, (j * TW, 16)); r.paste(p, (j * TW, 16 + TH))
    rows.append(r)
S = Image.new('RGB', (6 * TW, len(rows) * (2 * TH + 22)), (40, 40, 40))
for k, r in enumerate(rows): S.paste(r, (0, k * (2 * TH + 22)))
S.save(sys.argv[1], quality=85); print(S.size)
