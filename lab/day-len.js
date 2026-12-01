// ☁️ Đẩy LAB ONLINE lên Cloudflare (anh 01/12, cách B)
//   node lab/day-len.js            → đẩy trang + danh mục + font lên R2 (lab/…) — làm mỗi khi sửa index.html / danh-muc.json / kho-vfx.json
//   node lab/day-len.js --worker   → (lần đầu / khi sửa worker.js) cài Worker `meme-lab` gắn bucket kho-vfx + đặt bí mật + bật link workers.dev
//   node lab/day-len.js --kenh <thư mục báo cáo ngày>   → đẩy báo cáo kênh (report.json, advice.md, y-tuong.md) lên R2 kenh/<ngày>/ (weekly.sh trên Mac gọi)
// File bí mật (KHÔNG in, KHÔNG commit) — Windows D:\tools\ · Mac ~/.config/chaos-battle-lab/ :
//   kho-vfx-r2.txt (khoá R2: acc= id= secret=) · cf-api-token.txt (token Cloudflare: Workers Scripts Edit, Workers R2 Storage Edit, Account Analytics Read, Account Settings Read) · meme-lab-pass.txt (mật khẩu lab)
const fs = require('fs'), path = require('path'), os = require('os');
const LAB = __dirname, GAME = [process.env.GAME_DIR, ...['chaos-battle-lab', '#chaos-battle-lab'].flatMap(n => [path.resolve(LAB, '..', '..', n), path.join(os.homedir(), 'Projects', n)])].find(p => p && fs.existsSync(path.join(p, 'tools', 'x', 'r2.js')));
const DIRS = ['D:/tools', path.join(os.homedir(), '.config', 'chaos-battle-lab')];
const sec = f => { const p = DIRS.map(d => path.join(d, f)).find(x => fs.existsSync(x)); return p ? fs.readFileSync(p, 'utf8').trim() : null; };
const R2 = require(path.join(GAME, 'tools', 'x', 'r2.js'));
if (!R2.ok) { console.log('❌ máy này chưa có khoá R2 (kho-vfx-r2.txt)'); process.exit(2); }
const ACC = Object.fromEntries(sec('kho-vfx-r2.txt').split(/\r?\n/).map(l => l.split('='))).acc;
const NAME = 'meme-lab', GAME_URL = 'https://hh-vibecode.github.io/chaos-battle-lab/';
async function cf(method, p, body, isForm) {
  const tok = sec('cf-api-token.txt'); if (!tok) throw new Error('chưa có cf-api-token.txt');
  const r = await fetch('https://api.cloudflare.com/client/v4/accounts/' + ACC + p, { method, headers: { authorization: 'Bearer ' + tok, ...(isForm || !body ? {} : { 'content-type': 'application/json' }) }, body: isForm ? body : body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({})); if (!j.success) throw new Error(`${method} ${p} → ${r.status} ${JSON.stringify(j.errors || j).slice(0, 200)}`); return j.result;
}
(async () => {
  const a = process.argv.slice(2);
  if (a[0] === '--kenh') {   // báo cáo kênh (số RIÊNG TƯ — chỉ vào bucket riêng tư, không vào repo)
    const d = path.resolve(a[1]), day = path.basename(d); if (!/^\d{4}-\d\d-\d\d$/.test(day)) throw new Error('thư mục phải tên YYYY-MM-DD');
    for (const f of ['report.json', 'advice.md', 'y-tuong.md']) if (fs.existsSync(path.join(d, f))) await R2.put(path.join(d, f), `kenh/${day}/${f}`);
    return console.log('✅ đã đẩy báo cáo kênh ' + day);
  }
  for (const f of ['index.html', 'danh-muc.json', 'kho-vfx.json', 'sw.js']) await R2.put(path.join(LAB, f), 'lab/' + f);
  await R2.put(path.join(LAB, 'fonts'), 'lab/fonts/');
  // 🎞️ (anh 01/12 "phim trên lab tải sẵn, xem đỡ lag") chép bản MỚI NHẤT của mỗi phim (films.json repo game) sang R2 phim/<id>-<h>.mp4 — R2 châu Á gần VN hơn GitHub Releases.
  //    Bản cũ (khác mã h) tự xoá → R2 không phình. Tải từ GitHub về RAM từng phim một (≤ ~30 MB / phim).
  const F = JSON.parse(fs.readFileSync(path.join(GAME, 'video', 'films.json'), 'utf8')), have = new Set((await R2.list('phim/')).map(o => o.key)), want = new Set();
  for (const [id, v] of Object.entries(F)) { if (!v.file || !v.h) continue; const key = `phim/${id}-${v.h}.mp4`; want.add(key); if (have.has(key)) continue;
    const r = await fetch(v.file); if (!r.ok) { console.log('⚠️ không tải được phim ' + id); continue; }
    const tmp = path.join(fs.existsSync('D:/tools/tmp') ? 'D:/tools/tmp' : os.tmpdir(), `lab-${id}.mp4`); fs.writeFileSync(tmp, Buffer.from(await r.arrayBuffer())); await R2.put(tmp, key); fs.unlinkSync(tmp); console.log('🎞️ chép phim ' + id); }
  for (const k of have) if (!want.has(k)) { await R2.rm(k); console.log('🧹 xoá phim cũ ' + k); }
  if (!a.includes('--worker')) return console.log('✅ đã đẩy trang lab lên R2 (Worker tự đọc bản mới)');
  const pass = sec('meme-lab-pass.txt'), tok = sec('cf-api-token.txt'); if (!pass || !tok) throw new Error('thiếu meme-lab-pass.txt hoặc cf-api-token.txt');
  const fd = new FormData();
  fd.append('metadata', new Blob([JSON.stringify({ main_module: 'worker.js', compatibility_date: '2026-11-01',
    bindings: [{ type: 'r2_bucket', name: 'KHO', bucket_name: 'kho-vfx' }, { type: 'plain_text', name: 'GAME', text: GAME_URL }, { type: 'plain_text', name: 'ACC', text: ACC }] })], { type: 'application/json' }));
  fd.append('worker.js', new Blob([fs.readFileSync(path.join(LAB, 'worker.js'))], { type: 'application/javascript+module' }), 'worker.js');
  await cf('PUT', '/workers/scripts/' + NAME, fd, true); console.log('✅ đã cài Worker ' + NAME);
  for (const [n, v] of [['LAB_PASS', pass], ['CF_TOKEN', tok]]) await cf('PUT', `/workers/scripts/${NAME}/secrets`, { name: n, text: v, type: 'secret_text' });
  console.log('✅ đã đặt bí mật (mật khẩu + token đọc số liệu)');
  let sub = await cf('GET', '/workers/subdomain').then(r => r.subdomain).catch(() => null);
  if (!sub) { sub = 'memelab' + Math.floor(1000 + Math.random() * 9000); await cf('PUT', '/workers/subdomain', { subdomain: sub }); }
  await cf('POST', `/workers/scripts/${NAME}/subdomain`, { enabled: true, previews_enabled: false });
  const url = `https://${NAME}.${sub}.workers.dev/`; fs.writeFileSync(path.join(LAB, 'link.txt'), url + '\n');
  console.log('🔗 LINK LAB: ' + url + '  (ghi vào lab/link.txt)');
})().catch(e => { console.log('❌', e.message); process.exit(1); });
