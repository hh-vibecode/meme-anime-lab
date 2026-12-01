# Do khung IMPACT trong video mau (anh 01/12): khung khac han CA truoc LAN sau (chop, am ban, to 2 mau) -> gom doan 2-10s
#   python do-impact.py <video> <out.json>
import json, subprocess, sys
import numpy as np
FF = 'D:/tools/ffmpeg/ffmpeg.exe'; FP = 'D:/tools/ffmpeg/ffprobe.exe'
src, out = sys.argv[1], sys.argv[2]
FPS = 24
info = json.loads(subprocess.run([FP, '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'json', src], capture_output=True, text=True).stdout)['streams'][0]
W0, H0 = info['width'], info['height']
w = 64; h = max(2, int(round(w * H0 / W0 / 2)) * 2)
p = subprocess.Popen([FF, '-nostdin', '-v', 'error', '-i', src, '-vf', f'fps={FPS},scale={w}:{h}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
fr = []; n = w * h * 3
while True:
    b = p.stdout.read(n)
    if len(b) < n: break
    fr.append(np.frombuffer(b, np.uint8).reshape(h, w, 3))
p.wait()
F = np.stack(fr); del fr; N = len(F)   # uint8, 64 px: ~7 KB / khung
ext = np.zeros(N, np.float32); sat = np.zeros(N, np.float32); mot = np.zeros(N, np.float32)
for t in range(N):
    f = F[t].astype(np.float32); Lt = f[..., 0] * 0.299 + f[..., 1] * 0.587 + f[..., 2] * 0.114
    ext[t] = ((Lt < 35) | (Lt > 220)).mean()                          # ty le diem den / trang tuyet doi (impact to 2 mau)
    mx = f.max(axis=2); mn = f.min(axis=2); sat[t] = ((mx - mn) / (mx + 1e-6)).mean()
    if t: mot[t] = np.abs(f - F[t - 1].astype(np.float32)).mean()  # chuyen dong / thay doi tung khung
A, B = 4, 9
imp = np.zeros(N)
for t in range(N):
    bef = F[max(0, t - B):max(0, t - A + 1)]; aft = F[t + A:t + B + 1]
    if len(bef) < 2 or len(aft) < 2: continue
    ft = F[t].astype(np.float32); dB = np.abs(ft - np.median(bef, axis=0)).mean(); dA = np.abs(ft - np.median(aft, axis=0)).mean()
    imp[t] = min(dB, dA)                                  # cat canh: giong khung sau -> thap; impact: khac ca 2 phia -> cao
score = imp / 255 * (0.6 + ext) * 100
# nguong: vuot ca muc tuyet doi lan top cua chinh video
thr = max(9.0, np.percentile(score, 97))
ev = [t for t in range(N) if score[t] >= thr and score[t] == score[max(0, t - 3):t + 4].max()]
# gom su kien gan nhau (< 1.2s) thanh 1 cum, mo rong 1.2s truoc / 2.0s sau, cat 2-10s
seg = []
for t in ev:
    if seg and t - seg[-1]['e'] <= int(1.2 * FPS): seg[-1]['e'] = t; seg[-1]['ev'].append(t)
    else: seg.append({'s': t, 'e': t, 'ev': [t]})
res = []
for g in seg:
    a = max(0, g['s'] - int(1.2 * FPS)); b = min(N - 1, g['e'] + int(2.0 * FPS))
    if b - a < 2 * FPS: c = (a + b) // 2; a = max(0, c - FPS); b = min(N - 1, a + 2 * FPS)
    if b - a > 10 * FPS: b = a + 10 * FPS
    k = sum(score[t] for t in g['ev']); act = float(mot[a:b + 1].mean())
    res.append({'a': round(a / FPS, 2), 'b': round(b / FPS, 2), 'n_imp': len(g['ev']), 'diem': round(float(k), 1), 'chuyen_dong': round(act, 1),
                'imp_t': [round(t / FPS, 2) for t in g['ev']]})
json.dump({'src': src, 'w': W0, 'h': H0, 'dur': round(N / FPS, 2), 'thr': round(float(thr), 1), 'doan': res}, open(out, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print('%s: %.0fs, %d khung impact, %d doan' % (src.split('/')[-1], N / FPS, len(ev), len(res)))
