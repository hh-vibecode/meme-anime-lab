// ⚡ BẢN XEM NHẸ cho Lab (anh 18/12 "load phim nhanh hơn"): Lab chỉ để XEM DUYỆT → video đưa lên Studio nén lại cho nhẹ.
//   Clip Kling 480p gốc ~8,8 Mbps (10s ≈ 10 MB), bản ghép 1080p ~18,7 Mbps (14s = 33 MB) → bản xem ≤720p, H.264 CRF 24, moov đầu file (phát ngay), giữ tiếng.
//   Nhẹ hơn ~4–5 lần, nhìn gần như y hệt (chỉ mất chút hạt nhiễu). File GỐC dùng làm phim vẫn ở out/ + R2 fin2-1fg/, KHÔNG lấy từ Lab.
//   require('./nen-xem.js').nhe(file) → đường dẫn bản nhẹ (file tạm) hoặc chính file nếu đã nhẹ / máy không có ffmpeg.
//   node lab/nen-xem.js --lai [--thu]   → nén lại mọi video cũ trong studio/tep/ (bản gốc cất sang studio/goc/ trước khi ghi đè). --thu = chỉ in, không đổi gì.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const TMPD = fs.existsSync('D:/tools/tmp') ? 'D:/tools/tmp' : os.tmpdir();
const bin = n => [`D:/tools/ffmpeg/${n}.exe`, `/usr/local/bin/${n}`, `/opt/homebrew/bin/${n}`].find(p => fs.existsSync(p)) || n;
const FF = bin('ffmpeg'), FP = bin('ffprobe');
const NGUONG = 3.5e6;   // ≤ 3,5 Mbps + ≤ 720p + moov đầu file → coi là đã nhẹ, không nén nữa
function thongTin(f) {
  const j = JSON.parse(execFileSync(FP, ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=height:format=bit_rate', '-of', 'json', f]).toString());
  const b = fs.readFileSync(f).subarray(0, 1 << 20), moov = b.indexOf('moov'), mdat = b.indexOf('mdat');
  return { h: +(j.streams[0] || {}).height || 0, bps: +j.format.bit_rate || 0, dau: moov >= 0 && (mdat < 0 || moov < mdat) };
}
function nhe(f) {
  if (/\.png$/i.test(f) && fs.statSync(f).size > 6e5) {   // (anh 18/12) ảnh GPT ~3 MB → JPG cùng cỡ; ảnh có nền trong suốt thì để nguyên
    let pf = ''; try { pf = execFileSync(FP, ['-v', 'error', '-show_entries', 'stream=pix_fmt', '-of', 'csv=p=0', f]).toString(); } catch (e) { return f; }
    if (/rgba|ya|pal/.test(pf)) return f;
    const j = path.join(TMPD, `lab-nhe-${process.pid}-${Date.now()}.jpg`); execFileSync(FF, ['-v', 'error', '-y', '-i', f, '-q:v', '3', j]);
    console.log(`⚡ ảnh xem nhẹ: ${(fs.statSync(f).size / 1e6).toFixed(1)} → ${(fs.statSync(j).size / 1e6).toFixed(1)} MB`); return j;
  }
  if (!/\.mp4$/i.test(f)) return f;
  let t; try { t = thongTin(f); } catch (e) { console.log('⚠️ không có ffprobe → đưa nguyên file'); return f; }
  if (t.bps <= NGUONG && t.h <= 720 && t.dau) return f;
  const out = path.join(TMPD, `lab-nhe-${process.pid}-${Date.now()}.mp4`);
  execFileSync(FF, ['-v', 'error', '-y', '-i', f, '-vf', "scale=-2:'min(720,ih)'", '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', out]);
  const a = fs.statSync(f).size, z = fs.statSync(out).size;
  if (z >= a) { fs.unlinkSync(out); return f; }
  console.log(`⚡ bản xem nhẹ: ${(a / 1e6).toFixed(1)} → ${(z / 1e6).toFixed(1)} MB`); return out;
}
module.exports = { nhe };
if (require.main === module && process.argv.includes('--lai')) (async () => {
  const GAME = [process.env.GAME_DIR, ...['chaos-battle-lab', '#chaos-battle-lab'].flatMap(n => [path.resolve(__dirname, '..', '..', n), path.join(os.homedir(), 'Projects', n)])].find(p => p && fs.existsSync(path.join(p, 'tools', 'x', 'r2.js')));
  const R2 = require(path.join(GAME, 'tools', 'x', 'r2.js')); if (!R2.ok) { console.log('❌ máy này chưa có khoá R2'); process.exit(2); }
  const thu = process.argv.includes('--thu'), goc = new Set((await R2.list('studio/goc/')).map(o => o.key));
  const L = (await R2.list('studio/tep/')).filter(o => /\.mp4$/i.test(o.key)); let truoc = 0, sau = 0, n = 0;
  for (const [i, o] of L.entries()) {
    const tmp = path.join(TMPD, `lab-goc-${process.pid}.mp4`);
    fs.writeFileSync(tmp, Buffer.from(await (await fetch(R2.presign(o.key, 600))).arrayBuffer()));
    const x = nhe(tmp); truoc += o.size;
    if (x === tmp) { sau += o.size; fs.unlinkSync(tmp); continue; }
    sau += fs.statSync(x).size; n++; console.log(`  [${i + 1}/${L.length}] ${o.key}`);
    if (!thu) { const g = o.key.replace('studio/tep/', 'studio/goc/'); if (!goc.has(g)) await R2.put(tmp, g); await R2.put(x, o.key); }
    fs.unlinkSync(x); fs.unlinkSync(tmp);
  }
  console.log(`✅ ${thu ? '(thử) ' : ''}nén ${n}/${L.length} video: ${(truoc / 1e6).toFixed(0)} → ${(sau / 1e6).toFixed(0)} MB`);
})().catch(e => { console.log('❌ ' + e.message); process.exit(1); });
