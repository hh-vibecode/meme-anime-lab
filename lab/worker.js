// ☁️ LAB ONLINE (anh 01/12, cách B) — Cloudflare Worker gắn thẳng bucket R2 `kho-vfx` (binding KHO): KHÔNG cần khoá trên máy nào.
//   Mở link workers.dev trên mọi máy / điện thoại → nhập MẬT KHẨU 1 lần (cookie ký HMAC, nhớ 1 năm).
//   Trang + danh mục nằm trong R2 (lab/index.html, lab/danh-muc.json, lab/kho-vfx.json, lab/fonts/…) → sửa lab chỉ cần `lab/day-len.js` đẩy file, không phải sửa Worker.
//   Bí mật (đặt qua API, không nằm trong mã): LAB_PASS (mật khẩu) · CF_TOKEN (đọc số liệu dùng R2 chính xác — GraphQL Analytics) · ACC (account id).
//   Phần chỉ có ở lab chạy trên máy: tiến độ đang xuất phim, video vừa xuất trên Desktop, nút làm lại báo cáo kênh.
const YEAR = 365 * 864e5;
const enc = new TextEncoder();
async function sign(env, msg) { const k = await crypto.subtle.importKey('raw', enc.encode(env.LAB_PASS), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(msg)))].map(b => b.toString(16).padStart(2, '0')).join(''); }
async function authed(req, env) { const c = (req.headers.get('cookie') || '').match(/lab=(\d+)\.([0-9a-f]{64})/); if (!c || +c[1] < Date.now()) return false; return (await sign(env, c[1])) === c[2]; }
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const LOGIN = msg => new Response(`<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Meme Lab</title>
<style>@font-face{font-family:Anton;src:url('/lab/fonts/Anton-Regular.ttf')}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#101014 radial-gradient(circle at 1px 1px,rgba(255,255,255,.07) 1.2px,transparent 1.4px) 0 0/14px 14px;font:16px "Segoe UI",sans-serif;color:#000}
form{background:#fffdf3;border:3px solid #000;border-radius:16px;box-shadow:7px 7px 0 #000;padding:24px;width:min(340px,88vw);transform:rotate(-1deg);text-align:center}
h1{font:40px Anton,Impact,sans-serif;margin:0 0 4px;color:#fff;-webkit-text-stroke:2px #000;paint-order:stroke fill;text-shadow:3px 3px 0 #000}img{width:90px;border:3px solid #000;border-radius:14px}
input{width:100%;box-sizing:border-box;margin:14px 0 10px;padding:10px;border:3px solid #000;border-radius:10px;font-size:18px}button{width:100%;padding:10px;border:3px solid #000;border-radius:10px;background:#ffd21f;font-weight:800;font-size:17px;box-shadow:3px 3px 0 #000}
p{margin:8px 0 0;color:#c00;font-weight:700}</style></head><body><form method="post" action="/login"><img src="/game/assets/avatars/huhcat/avatarUrl.webp" alt=""><h1>MEME LAB</h1><div>Mật khẩu là gì? Huh?</div>
<input type="password" name="p" autofocus autocomplete="current-password"><button>Vào lab</button>${msg ? `<p>${msg}</p>` : ''}</form></body></html>`, { status: 401, headers: { 'content-type': 'text/html; charset=utf-8' } });
async function r2json(env, key) { const o = await env.KHO.get(key); return o ? o.json() : null; }
async function serveR2(req, env, key) {   // stream có Range (tua video)
  const rg = req.headers.get('range'), m = rg && rg.match(/bytes=(\d*)-(\d*)/);
  const opt = m ? { range: m[1] ? { offset: +m[1], ...(m[2] ? { length: +m[2] - +m[1] + 1 } : {}) } : { suffix: +m[2] } } : {};
  const o = await env.KHO.get(key, opt); if (!o) return new Response('không có', { status: 404 });
  const h = new Headers(); o.writeHttpMetadata(h); h.set('etag', o.httpEtag); h.set('accept-ranges', 'bytes'); h.set('cache-control', key.startsWith('phim/') ? 'private, max-age=31536000, immutable' : 'private, max-age=3600');   // (anh 08/12 "tăng tốc tải") phim/<id>-<mã>.mp4: mỗi bản 1 mã riêng → trình duyệt nhớ hẳn, xem lại không tải lại
  if (m && o.range) { const off = o.range.offset ?? (o.size - o.range.suffix), len = o.range.length ?? (o.size - off); h.set('content-range', `bytes ${off}-${off + len - 1}/${o.size}`); h.set('content-length', String(len)); return new Response(o.body, { status: 206, headers: h }); }
  h.set('content-length', String(o.size)); return new Response(o.body, { headers: h });
}
async function listAll(env, prefix) { const out = []; let cur; do { const r = await env.KHO.list({ prefix, cursor: cur }); out.push(...r.objects); cur = r.truncated ? r.cursor : null; } while (cur); return out; }
async function usage(env) {   // dung lượng: đếm thẳng bucket · lượt gọi: GraphQL Analytics của Cloudflare (CHÍNH XÁC, gộp mọi máy)
  const objs = await listAll(env, ''), bytes = objs.reduce((s, o) => s + o.size, 0), by = {}; for (const o of objs) { const p = o.key.split('/')[0]; by[p] = (by[p] || 0) + o.size; }
  const now = new Date(), start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString(), ops = { a: null, b: null };
  const A = new Set(['ListBuckets', 'PutBucket', 'ListObjects', 'PutObject', 'CopyObject', 'CompleteMultipartUpload', 'CreateMultipartUpload', 'UploadPart', 'UploadPartCopy', 'ListMultipartUploads', 'ListParts', 'PutBucketEncryption', 'PutBucketCors', 'PutBucketLifecycleConfiguration', 'LifecycleStorageTierTransition']);
  const B = new Set(['HeadBucket', 'HeadObject', 'GetObject', 'UsageSummary', 'GetBucketEncryption', 'GetBucketLocation', 'GetBucketCors', 'GetBucketLifecycleConfiguration']);
  try { const q = { query: `query($a:String!,$s:Time!,$e:Time!){viewer{accounts(filter:{accountTag:$a}){r2OperationsAdaptiveGroups(limit:10000,filter:{datetime_geq:$s,datetime_leq:$e}){sum{requests} dimensions{actionType}}}}}`, variables: { a: env.ACC, s: start, e: now.toISOString() } };
    const r = await (await fetch('https://api.cloudflare.com/client/v4/graphql', { method: 'POST', headers: { authorization: 'Bearer ' + env.CF_TOKEN, 'content-type': 'application/json' }, body: JSON.stringify(q) })).json();
    const g = r.data.viewer.accounts[0].r2OperationsAdaptiveGroups; ops.a = 0; ops.b = 0;
    for (const x of g) { if (A.has(x.dimensions.actionType)) ops.a += x.sum.requests; else if (B.has(x.dimensions.actionType)) ops.b += x.sum.requests; }
  } catch (e) { ops.err = 'chưa lấy được số Cloudflare: ' + String(e.message || e).slice(0, 80); }
  return { ok: true, online: true, exact: ops.a != null, bytes, files: objs.length, byPrefix: by, ops, month: start.slice(0, 7), free: { bytes: 10 * 1024 ** 3, a: 1e6, b: 1e7 }, cap: 5 * 1024 ** 3, at: Date.now() };
}
const MEM = {};   // (anh 08/12 "tăng tốc tải") nhớ tạm trong Worker 60s: danh sách phim GitHub + phim đã chép sang R2 → mở trang không phải đi hỏi lại mỗi lần
const memo = async (k, fn) => { const c = MEM[k]; if (c && Date.now() - c.t < 60000) return c.v; const v = await fn(); MEM[k] = { t: Date.now(), v }; return v; };
export default {
  async fetch(req, env) {
    const u = new URL(req.url), p = u.pathname;
    if (p.startsWith('/game/')) return Response.redirect(env.GAME + p.slice(6) + u.search, 302);   // tài nguyên game công khai (GitHub Pages)
    if (p.startsWith('/lab/fonts/')) return serveR2(req, env, p.slice(1));
    if (p === '/sw.js') { const o = await env.KHO.get('lab/sw.js'); return new Response(o ? o.body : '', { headers: { 'content-type': 'text/javascript', 'cache-control': 'no-store' } }); }   // tải sẵn phim trong trình duyệt
    if (p === '/login' && req.method === 'POST') {
      const f = await req.formData(); await new Promise(r => setTimeout(r, 600));   // chậm lại chống dò mật khẩu
      if (String(f.get('p') || '') !== env.LAB_PASS) return LOGIN('Sai rồi. Thử lại nào.');
      const exp = String(Date.now() + YEAR); return new Response(null, { status: 303, headers: { location: '/', 'set-cookie': `lab=${exp}.${await sign(env, exp)}; Path=/; Max-Age=${YEAR / 1000}; HttpOnly; Secure; SameSite=Lax` } });
    }
    if (!(await authed(req, env))) return p.startsWith('/api/') || p.startsWith('/r2/') ? json({ err: 'chưa đăng nhập' }, 401) : LOGIN('');
    if (p === '/' ) { const o = await env.KHO.get('lab/index.html'); return new Response(o ? o.body : 'chưa đẩy lab lên', { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } }); }
    if (p.startsWith('/r2/studio/tep/')) return serveR2(req, env, decodeURIComponent(p.slice(4)));   // 🎬 tab Studio: chỉ hiện, Claude ghi bằng lab/studio.js
    if (p === '/api/studio') { const L = await Promise.all((await listAll(env, 'studio/canh/')).map(o => r2json(env, o.key))); return json({ viec: await r2json(env, 'studio/viec.json'), canh: L.filter(Boolean).sort((x, y) => x.id < y.id ? -1 : 1) }); }
    if (p.startsWith('/r2/kho/') || p.startsWith('/r2/phim/')) return serveR2(req, env, decodeURIComponent(p.slice(4)));
    const dm = () => r2json(env, 'lab/danh-muc.json'), films = () => memo('films', () => fetch(env.GAME + 'video/films.json', { cf: { cacheTtl: 120 } }).then(r => r.json()).catch(() => ({})));
    let PH = null; const phimR2 = async () => PH || (PH = await memo('phimR2', async () => new Set((await listAll(env, 'phim/')).map(o => o.key))));   // phim đã chép sang R2 (châu Á, gần VN) → ưu tiên hơn GitHub
    const vurl = async (F, id) => { const v = F[id]; if (!v) return null; const k = `phim/${id}-${v.h}.mp4`; return (await phimR2()).has(k) ? '/r2/' + k : v.file; };
    const withUrl = async (l, F) => Promise.all((l || []).map(async x => ({ ...x, url: await vurl(F, x.id), at: F[x.id] ? F[x.id].at : null })));
    if (p === '/api/phim') { const [d, F] = await Promise.all([dm(), films()]); const noi = (d.phim && d.phim.noi) || {};
      const muc = await withUrl(d.phim && d.phim.muc, F);
      for (const x of muc) if (noi[x.id]) x.list = (await Promise.all(noi[x.id].map(k => vurl(F, k)))).filter(Boolean);
      return json({ online: true, ten: d.phim && d.phim.ten, muc, moi: [] }); }
    if (p === '/api/vfx') { const [d, F, k] = await Promise.all([dm(), films(), r2json(env, 'lab/kho-vfx.json')]);
      const have = new Set((await listAll(env, 'kho/')).filter(o => /\/(cat|plate)\.mp4$/.test(o.key)).map(o => o.key));
      const kho = ((k && k.muc) || []).map(m => { const src = {}; for (const f of ['cat.mp4', 'plate.mp4']) if (have.has(`kho/${m.id}/${f}`)) src[f] = `/r2/kho/${m.id}/${f}`; return { ...m, src }; });
      return json({ online: true, test: await withUrl(d.vfxTest, F), tieuBan: await withUrl(d.vfxTieuBan, F), kho, r2: true, khoD: null }); }
    if (p === '/api/film-status') return json({ online: true });
    if (p === '/api/r2-usage') return json(await usage(env));
    return new Response('không có', { status: 404 });
  }
};
