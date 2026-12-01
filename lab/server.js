// 🧪 LAB RIÊNG (anh 01/12) — chạy LOCAL trên máy anh: http://localhost:8790
//   Windows: ELECTRON_RUN_AS_NODE=1 "D:/Microsoft VS Code/Code.exe" lab/server.js   ·   Mac: node lab/server.js
//   tắt: ... lab/server.js --stop   (luật: tiến trình nền không dùng nữa thì tắt)
// 3 phần: 📊 YouTube (báo cáo kênh) · 🎬 Phim (rạp Final Part 1 + tiến độ làm phim) · 🧪 Kho VFX (cảnh test, tiêu bản, kho khung VFX trên R2).
// Thay Studio cũ của repo game (đã xoá: tab Trận đấu, Commenter vs 3 meme, leaderboard tự động).
// NỐI VỚI GAME: repo game nằm CẠNH repo này (../chaos-battle-lab) — lab đọc thẳng: video/films.json (link phim), out/status (tiến độ xuất phim),
//   out/bao-cao-kenh (báo cáo kênh, riêng tư), và mọi tài nguyên game qua /game/<đường dẫn> (ảnh meme, tiếng, cine-kit… để làm phim như cũ).
// Kho VFX: file ở D:\meme-anime-lab-videos\kho-vfx\<id>\ (máy đang giữ) hoặc Cloudflare R2 bucket kho-vfx (riêng tư, link tạm 1 giờ qua chaos-battle-lab/tools/x/r2.js).
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process');
const WIN = process.platform === 'win32', HOME = os.homedir(), PORT = 8790;
// 💻 mọi máy (anh 01/12: "giữa các thiết bị dùng đều"): repo game = GAME_DIR, hoặc nằm cạnh repo này, hoặc ~/Projects/chaos-battle-lab (Mac)
//    (anh 01/12) clone mới đặt tên thư mục có # ở đầu (#chaos-battle-lab) để tự xếp lên đầu → tìm cả 2 kiểu tên
const LAB = __dirname, PAR = path.resolve(LAB, '..', '..'), GAME = [process.env.GAME_DIR, path.join(PAR, 'chaos-battle-lab'), path.join(PAR, '#chaos-battle-lab'),
  path.join(HOME, 'Projects', 'chaos-battle-lab'), path.join(HOME, 'Projects', '#chaos-battle-lab')]
  .find(p => p && fs.existsSync(path.join(p, 'js', 'game.js')));
if (!GAME) { console.log('❌ không thấy repo game chaos-battle-lab (đặt cạnh meme-anime-lab, hoặc GAME_DIR=...)'); process.exit(2); }
const SDIR = path.join(GAME, 'out', 'status'), PIDF = path.join(os.tmpdir(), 'meme-lab-server.pid');
const MB = path.join(HOME, 'Desktop', 'Meme Battles');   // video xuất xong (phim + trận) — luật CLAUDE.md repo game
const KHO_D = ['D:/meme-anime-lab-videos/kho-vfx', path.join(HOME, 'meme-anime-lab-videos', 'kho-vfx')].find(p => fs.existsSync(p)) || null;
const ALLOW = [GAME, LAB, MB, ...(KHO_D ? [KHO_D] : [])].map(p => path.resolve(p));
if (process.argv.includes('--stop')) {
  try { const p = +fs.readFileSync(PIDF, 'utf8'); process.kill(p); fs.unlinkSync(PIDF); console.log('đã tắt Lab (pid ' + p + ')'); } catch (e) { console.log('Lab không chạy'); }
  process.exit(0);
}
let R2 = { ok: false }; try { R2 = require(path.join(GAME, 'tools', 'x', 'r2.js')); } catch (e) {}
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.gif': 'image/gif', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.mov': 'video/quicktime', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg', '.ttf': 'font/ttf', '.glb': 'model/gltf-binary' };
const alive = pid => { try { process.kill(pid, 0); return true; } catch (e) { return false; } };
const readJ = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return null; } };
const okPath = p => { const r = path.resolve(p); return ALLOW.some(a => r === a || r.startsWith(a + path.sep)); };
const send = (res, code, body, type) => { res.writeHead(code, { 'Content-Type': type || 'application/json', 'Cache-Control': 'no-store' }); res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };
function serveFile(req, res, p) {
  if (!okPath(p) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) return send(res, 404, 'không có file', 'text/plain');
  const st = fs.statSync(p), type = MIME[path.extname(p).toLowerCase()] || 'application/octet-stream', rg = req.headers.range;
  if (rg) { const m = rg.match(/bytes=(\d*)-(\d*)/); const a = m[1] ? +m[1] : 0, b = m[2] ? +m[2] : st.size - 1;
    res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${a}-${b}/${st.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': b - a + 1 }); fs.createReadStream(p, { start: a, end: b }).pipe(res); return; }
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' }); fs.createReadStream(p).pipe(res);
}
const films = () => readJ(path.join(GAME, 'video', 'films.json')) || {};
const withUrl = l => { const F = films(); return (l || []).map(x => ({ ...x, url: F[x.id] ? F[x.id].file : null, at: F[x.id] ? F[x.id].at : null })); };
function filmVideos() {   // phim vừa xuất (không phải trận "A vs B")
  const out = [], walk = (d, depth) => { let ls = []; try { ls = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
    for (const e of ls) { const p = path.join(d, e.name); if (e.isDirectory() && depth < 1 && !e.name.endsWith('.chunks')) walk(p, depth + 1);
      else if (/\.(mp4|mov)$/i.test(e.name) && !/ vs /i.test(e.name) && !/^Commenter/i.test(e.name)) { const s = fs.statSync(p); out.push({ p, name: e.name, mt: s.mtimeMs, size: s.size }); } } };
  walk(MB, 0); walk(path.join(GAME, 'video'), 0); return out.sort((a, b) => b.mt - a.mt).slice(0, 30);
}
function kho() {
  const j = readJ(path.join(LAB, 'kho-vfx.json')) || { muc: [] };
  return j.muc.map(m => { const loc = KHO_D ? path.join(KHO_D, m.id) : null, src = {};
    for (const f of ['cat.mp4', 'plate.mp4']) {
      if (loc && fs.existsSync(path.join(loc, f))) src[f] = '/file?p=' + encodeURIComponent(path.join(loc, f));
      else if (R2.ok && (f === 'cat.mp4' || m.xoa === 'tu-dong')) src[f] = R2.presign('kho/' + m.id + '/' + f, 3600);
    }
    return { ...m, src, may: !!(loc && fs.existsSync(loc)) }; });
}
let R2c = null;
http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x'), q = Object.fromEntries(u.searchParams);
  try {
    if (u.pathname === '/') return serveFile(req, res, path.join(LAB, 'index.html'));
    if (u.pathname.startsWith('/lab/')) return serveFile(req, res, path.join(LAB, decodeURIComponent(u.pathname.slice(5))));   // font / ảnh riêng của lab
    if (u.pathname.startsWith('/game/')) return serveFile(req, res, path.join(GAME, decodeURIComponent(u.pathname.slice(6))));   // 🔗 tài nguyên game (ảnh meme, tiếng, js) cho làm phim
    if (u.pathname === '/file') return serveFile(req, res, q.p);
    if (u.pathname === '/api/phim') { const d = readJ(path.join(LAB, 'danh-muc.json')) || {}; const F = films(), noi = (d.phim && d.phim.noi) || {}; return send(res, 200, { ten: d.phim && d.phim.ten, muc: withUrl(d.phim && d.phim.muc).map(x => noi[x.id] ? { ...x, list: noi[x.id].map(k => F[k] && F[k].file).filter(Boolean) } : x), moi: filmVideos() }); }
    if (u.pathname === '/api/film-status') { const j = readJ(path.join(SDIR, 'film.json')); if (j) { j.alive = j.pid ? alive(j.pid) : false; j.hasLive = fs.existsSync(path.join(SDIR, 'film-live.jpg')); } return send(res, 200, j || {}); }
    if (u.pathname === '/api/film-live') return serveFile(req, res, path.join(SDIR, 'film-live.jpg'));
    // 💸 (anh 01/12) mức dùng Cloudflare R2 so với hạn MIỄN PHÍ — dung lượng chính xác, lượt gọi ước tính (máy này). Đệm 5 phút (mỗi lần đếm file = 1 lượt Class A)
    if (u.pathname === '/api/r2-usage') { if (!R2.ok) return send(res, 200, { ok: false });
      if (!R2c || Date.now() - R2c.at > 300000 || q.f) R2c = await R2.usage(); return send(res, 200, { ok: true, ...R2c }); }
    if (u.pathname === '/api/vfx') { const d = readJ(path.join(LAB, 'danh-muc.json')) || {}; return send(res, 200, { test: withUrl(d.vfxTest), tieuBan: withUrl(d.vfxTieuBan), kho: kho(), r2: !!R2.ok, khoD: KHO_D }); }
    // 📊 BÁO CÁO KÊNH (anh 29/11) — out/bao-cao-kenh/<ngày>/report.json + advice.md của repo game (riêng tư, gitignore)
    if (u.pathname === '/api/kenh') {
      const KD = path.join(GAME, 'out', 'bao-cao-kenh'); let days = []; try { days = fs.readdirSync(KD).filter(d => /^\d{4}-\d\d-\d\d$/.test(d) && fs.existsSync(path.join(KD, d, 'report.json'))).sort().reverse(); } catch (e) {}
      const d = days.includes(q.d) ? q.d : days[0]; if (!d) return send(res, 200, { days });
      const rd = f => { try { return fs.readFileSync(path.join(KD, d, f), 'utf8'); } catch (e) { return ''; } };
      const j = readJ(path.join(SDIR, 'kenh.json')); let log = ''; try { log = fs.readFileSync(path.join(SDIR, 'kenh-run.log'), 'utf8').split('\n').slice(-30).join('\n'); } catch (e) {}
      return send(res, 200, { days, d, report: readJ(path.join(KD, d, 'report.json')), advice: rd('advice.md'), ideas: rd('y-tuong.md'), run: { pid: j && j.pid, alive: !!(j && j.pid && alive(j.pid)), log } });
    }
    if (u.pathname === '/api/kenh/run' && req.method === 'POST') {   // làm lại báo cáo (vidIQ ~40 credit + lời khuyên) — tools/kenh/weekly.sh, CHỈ Mac
      if (WIN) return send(res, 400, { err: 'Báo cáo kênh chỉ chạy trên Mac (cần Chrome + tiện ích vidIQ + Claude CLI).' });
      const j = readJ(path.join(SDIR, 'kenh.json')); if (j && j.pid && alive(j.pid)) return send(res, 409, { err: 'báo cáo đang chạy (pid ' + j.pid + ')' });
      fs.mkdirSync(SDIR, { recursive: true }); const fd = fs.openSync(path.join(SDIR, 'kenh-run.log'), 'w');
      const ch = spawn('nice', ['-n', '10', '/bin/bash', 'tools/kenh/weekly.sh'], { cwd: GAME, detached: true, stdio: ['ignore', fd, fd] }); ch.unref();
      fs.writeFileSync(path.join(SDIR, 'kenh.json'), JSON.stringify({ pid: ch.pid, started: Date.now() })); return send(res, 200, { pid: ch.pid });
    }
    send(res, 404, 'không có', 'text/plain');
  } catch (e) { send(res, 500, { err: String(e.message || e) }); }
}).listen(PORT, '127.0.0.1', () => { fs.writeFileSync(PIDF, String(process.pid)); console.log(`🧪 Lab: http://localhost:${PORT}  (tắt: lab/server.js --stop)`); });
