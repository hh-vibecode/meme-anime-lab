// 🎆 ĐẨY KHO "VFX SKILL GAME" (anh 23/12) lên Lab online — tách riêng khỏi Kho VFX của phim.
//   node lab/kho-game.js   → đẩy danh mục kho-vfx-game.json + clip / ảnh bìa còn thiếu lên R2 kho/game/ (trang đọc thẳng, không phải sửa Worker)
//   node lab/kho-game.js --phan → clip còn đang quay: chỉ đẩy những mẫu đã có đủ clip + ảnh
// Thêm hiệu ứng: repo game `tools/x/eteru.mjs phim <mã> --out D:/meme-anime-lab-videos/kho-vfx-game` → thêm 1 dòng vào kho-vfx-game.json → chạy file này.
const fs = require('fs'), path = require('path'), os = require('os');
const LAB = __dirname, GAME = ['chaos-battle-lab', '#chaos-battle-lab'].map(n => path.resolve(LAB, '..', '..', n)).find(p => fs.existsSync(path.join(p, 'tools', 'x', 'r2.js')));
const DIR = ['D:/meme-anime-lab-videos/kho-vfx-game', path.join(os.homedir(), 'meme-anime-lab-videos', 'kho-vfx-game')].find(p => fs.existsSync(p));
const R2 = require(path.join(GAME, 'tools', 'x', 'r2.js')), J = JSON.parse(fs.readFileSync(path.join(LAB, 'kho-vfx-game.json'), 'utf8'));
(async () => {
  if (!R2.ok) throw new Error('máy này chưa có khoá R2');
  const nhom = new Set(J.nhom.map(n => n.k)), ids = new Set();
  for (const x of J.muc) { if (ids.has(x.id)) throw new Error('trùng mã ' + x.id); ids.add(x.id); if (!nhom.has(x.nhom)) throw new Error(x.id + ': nhóm lạ ' + x.nhom); }
  const have = new Map((await R2.list('kho/game/')).map(o => [o.key, o.size])), tmp = [], phan = process.argv.includes('--phan'), tong = J.muc.length;
  if (phan) J.muc = J.muc.filter(x => have.has(`kho/game/${x.id}.jpg`) || (DIR && fs.existsSync(path.join(DIR, x.id + '.jpg'))));   // ảnh bìa ghi sau cùng → có ảnh là clip đã xong
  for (const x of J.muc) for (const e of ['mp4', 'jpg']) { const k = `kho/game/${x.id}.${e}`, f = DIR && path.join(DIR, `${x.id}.${e}`), co = f && fs.existsSync(f);
    if (!co && !have.has(k)) throw new Error('thiếu file ' + x.id + '.' + e); if (co && have.get(k) !== fs.statSync(f).size) tmp.push([f, k]); }
  if (tmp.length) {   // gom vào 1 thư mục để đẩy 1 lượt (r2.js tự chặn trần 5 GB)
    const T = path.join(DIR, '_day'); fs.rmSync(T, { recursive: true, force: true }); fs.mkdirSync(T); for (const [f] of tmp) fs.copyFileSync(f, path.join(T, path.basename(f)));
    await R2.put(T, 'kho/game/'); fs.rmSync(T, { recursive: true, force: true }); }
  const dm = path.join(DIR || os.tmpdir(), '_danh-muc.json'); fs.writeFileSync(dm, JSON.stringify(J)); await R2.put(dm, 'kho/game/danh-muc.json'); fs.unlinkSync(dm);
  console.log(`✅ kho VFX skill game: ${J.muc.length}/${tong} hiệu ứng, ${tmp.length} file mới`);
})().catch(e => { console.log('❌', e.message); process.exit(1); });
