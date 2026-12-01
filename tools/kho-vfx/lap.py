# Lap cho nhan vat da tach: python lap.py <dir_id>   (dir_id/goc/*.png + dir_id/mask/*.png -> dir_id/plate/*.webp + slot.json)
import json, os, sys
import cv2, numpy as np
D = sys.argv[1]; G = os.path.join(D, 'goc'); M = os.path.join(D, 'mask'); P = os.path.join(D, 'plate'); os.makedirs(P, exist_ok=True)
names = sorted(f for f in os.listdir(G) if f.endswith('.png'))
fr = [cv2.imread(os.path.join(G, f)) for f in names]
H, W = fr[0].shape[:2]; k = max(3, W // 100)
ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * k + 1, 2 * k + 1))
mk = []
for f in names:
    m = cv2.imread(os.path.join(M, f), cv2.IMREAD_GRAYSCALE)
    m = cv2.resize(m, (W, H)) if m.shape != (H, W) else m
    b = (m > 100).astype(np.uint8)
    if b.mean() < 0.002: b[:] = 0                                   # vet nho li ti -> coi nhu khong co nhan vat
    mk.append(cv2.dilate(b, ker) if b.any() else b)
slots = []; N = len(fr)
for t in range(N):
    m = mk[t].astype(bool); out = fr[t].copy()
    if m.any():
        todo = m.copy()
        for d in sorted(range(-15, 16), key=abs):                  # lay nen tu khung lan can co nen giong
            if d == 0 or not (0 <= t + d < N) or not todo.any(): continue
            o = mk[t + d].astype(bool); ok = ~m & ~o
            if ok.sum() < 100: continue
            diff = np.abs(fr[t].astype(np.int16) - fr[t + d].astype(np.int16))[ok].mean()
            if diff > 6: continue
            take = todo & ~o; out[take] = fr[t + d][take]; todo &= ~take
        if todo.any(): out = cv2.inpaint(out, todo.astype(np.uint8) * 255, 7, cv2.INPAINT_TELEA)
        ys, xs = np.nonzero(m)
        slots.append({'f': t, 'c': [round((xs.min() + xs.max()) / 2 / W, 4), round((ys.min() + ys.max()) / 2 / H, 4)],
                      'w': round((xs.max() - xs.min()) / W, 4), 'h': round((ys.max() - ys.min()) / H, 4)})
    else: slots.append(None)
    cv2.imwrite(os.path.join(P, '%03d.webp' % t), out, [cv2.IMWRITE_WEBP_QUALITY, 92])
json.dump({'w': W, 'h': H, 'n': N, 'slots': slots}, open(os.path.join(D, 'slot.json'), 'w'), separators=(',', ':'))
print(D, N, 'khung,', sum(s is not None for s in slots), 'khung co nhan vat')
