// 🎬 STUDIO (anh 17/12): tab Studio trên Lab = MÀN HÌNH hiện những gì Claude đang làm cho từng cảnh phim. Anh CHỈ XEM ở đó; bàn, duyệt, chọn model vẫn trong CHAT.
//   LUỒNG: anh nạp kịch bản → bàn trong chat → anh chốt → Claude chia SẴN cả kịch bản thành cảnh (nap) → làm xong phần nào đưa lên phần đó (dua). Mỗi cảnh 3 phần: nội dung chữ · khung ảnh · video.
//   node lab/studio.js doc                                                    -> mọi cảnh + tiền (tiền CHỈ báo trong chat, không hiện trên Lab)
//   node lab/studio.js nap "<tên phim>" <danh-sach.json>                      -> chia cảnh: [{id, nhom, so, ten, ke, tt: xong|dang|chua}] (mẫu: chaos-battle-lab/prompts/kich-ban/fin2-canh.json). Chạy lại = cập nhật chữ, giữ nguyên ảnh + video
//   node lab/studio.js viec "Đang vẽ khung cảnh 1F"  |  viec ""              -> dòng nhấp nháy trên đầu: Claude đang làm gì (xong việc / hết phiên thì đặt rỗng)
//   node lab/studio.js tt <canh> <xong|dang|chua>                             -> đổi trạng thái
//   node lab/studio.js hoc <canh> <lo-1,ban-1,…>                           -> khai cảnh này học từ thẻ nào trong KHO CẢNH KEY (lab/canh-key.js). 🔒 Chưa khai thì KHÔNG đẩy được khung (trừ ảnh mẫu mau-*, khung phác phac-*)
//   node lab/studio.js dua <canh> <mục> <ảnh | video .mp4> [--ten "Khung đầu"] [--ghi "Kling 4.5 · nháp 480p"] [--usd 0.29]            -> thêm BẢN MỚI của 1 mục (mục: dau, cuoi, clip…)
//   node lab/studio.js ten <canh> <mục> "tên mới"                                            -> đổi tên mục (vd ghi rõ là bản cũ)
//   node lab/studio.js duyet <canh> <mục> [bản]  ·  sua <canh> <mục> "lời anh" [bản]           -> ghi lại ý anh nói trong chat
//   node lab/studio.js kehoach <canh> <ke-hoach.json>                       -> (anh 17/12 "t cần kiểm soát prompt của m") PHÂN ĐOẠN 3–5s của cảnh nhỏ: [{so, ten, giay, keys:[mục key theo thứ tự], anh:[mục ảnh mẫu], video:mục clip đoạn, model, usd, tl:[{tu, den, ke (việc xảy ra), may (máy quay)}] = TIMELINE anh duyệt (anh 18/12: không đọc câu lệnh nữa, Lab chỉ hiện timeline), cau_en (câu lệnh gửi model, lưu ngầm), tt: chua|cho|dang|xong|loai, ghi}] (dau/cuoi cũ vẫn đọc được)
//        dau / cuoi / anh = mã MỤC ảnh đã `dua` lên cảnh này (vd key-01, mau-giga). Đưa TRƯỚC khi tốn tiền tạo clip → anh xem câu lệnh + ảnh trên Lab rồi duyệt trong chat. Chạy lại = thay cả kế hoạch.
//   node lab/studio.js xoa <canh> <mục>  |  xoa <canh> --ca-canh                              -> xoá 1 mục | xoá cả cảnh + file (17/12: từng xoá nhầm cả cảnh 1G vì lệnh cũ bỏ qua <mục>)
const fs = require('fs'), path = require('path'), os = require('os');
const _f = globalThis.fetch; globalThis.fetch = async (...x) => { for (let i = 0; ; i++) try { return await _f(...x); } catch (e) { if (i >= 4) throw e; await new Promise(r => setTimeout(r, 800 * (i + 1))); } };   // (19/12) rớt mạng → tự thử lại, khỏi hụt bước ghi cuối
const GAME = [process.env.GAME_DIR, ...['chaos-battle-lab', '#chaos-battle-lab'].flatMap(n => [path.resolve(__dirname, '..', '..', n), path.join(os.homedir(), 'Projects', n)])].find(p => p && fs.existsSync(path.join(p, 'tools', 'x', 'r2.js')));
const R2 = require(path.join(GAME, 'tools', 'x', 'r2.js')), a = process.argv.slice(2), opt = k => { const i = a.indexOf('--' + k); return i > 0 ? a[i + 1] : undefined; };
const die = m => { console.log('❌ ' + m); process.exit(2); }; if (!R2.ok) die('máy này chưa có khoá R2');
const KEY = require('./canh-key.js');
const TMP = path.join(fs.existsSync('D:/tools/tmp') ? 'D:/tools/tmp' : os.tmpdir(), `studio-${process.pid}.json`);
const get = async k => { const r = await fetch(R2.presign(k, 60)); if (r.status === 404) return null; if (!r.ok) throw new Error(k + ' → ' + r.status); return r.json(); };
const put = async (k, v) => { fs.writeFileSync(TMP, JSON.stringify(v)); try { await R2.put(TMP, k); } finally { fs.unlinkSync(TMP); } };
const CK = id => `studio/canh/${id}.json`, MA = /^[a-z0-9-]{1,40}$/, TEN = { dau: 'Khung đầu', cuoi: 'Khung cuối', clip: 'Clip' };
const HANG = m => /^key-/.test(m.id) ? 0 : /^mau-/.test(m.id) ? 2 : 1; // key-01, key-02… lên đầu theo số, ảnh mẫu xuống cuối
(async () => {
  const [cmd, id, x, f] = a;
  if (cmd === 'doc') { let usd = 0;
    for (const o of await R2.list('studio/canh/')) { const c = await get(o.key); console.log(`\n■ ${c.phim} · ${c.id} · ${c.ten} · ${c.tt}`);
      for (const m of c.muc) for (const b of m.ban) { usd += b.usd || 0; console.log(`  ${m.id} bản ${b.v} · ${b.tt === 'ok' ? 'DUYỆT' : b.tt === 'sua' ? 'SỬA' : 'chờ anh'}${b.ghi ? ' · ' + b.ghi : ''}${b.loi ? ' — ' + b.loi : ''}`); } }
    return console.log(`\nĐã tiêu: $${usd.toFixed(2)}`); }
  if (cmd === 'viec') return put('studio/viec.json', { t: id || '', at: Date.now() });
  if (cmd === 'nap') { for (const n of JSON.parse(fs.readFileSync(x, 'utf8'))) { if (!MA.test(n.id)) die('mã cảnh sai: ' + n.id); await put(CK(n.id), { ...(await get(CK(n.id)) || { muc: [] }), ...n, phim: id }); } return; }
  if (!MA.test(id || '')) die('mã cảnh chỉ gồm chữ thường không dấu, số, gạch ngang');
  const c = await get(CK(id));
  if (!c) die('chưa có cảnh ' + id + ' (tạo bằng lệnh nap)');
  if (cmd === 'kehoach') { if (!x || !fs.existsSync(x)) die('kehoach <canh> <file.json>'); const K = JSON.parse(fs.readFileSync(x, 'utf8')); if (!Array.isArray(K)) die('file phải là mảng cảnh nhỏ');
    const co = new Set(c.muc.map(m => m.id)), thieu = K.flatMap(k => [k.dau, k.cuoi, ...(k.keys || []), ...(k.anh || []), k.video]).filter(v => v && !co.has(v)); if (thieu.length) die('chưa dua ảnh: ' + [...new Set(thieu)].join(', '));
    c.kh = K; c.khAt = Date.now(); return put(CK(id), c); }
  if (cmd === 'tt') { if (!['xong', 'dang', 'chua'].includes(x)) die('tt: xong | dang | chua'); c.tt = x; return put(CK(id), c); }
  if (cmd === 'xoa' && x && !x.startsWith('--')) { const q = c.muc.find(k => k.id === x); if (!q) die('không có mục ' + x); for (const b of q.ban) await R2.rm(`studio/tep/${id}/${b.file}`); c.muc = c.muc.filter(k => k !== q); return put(CK(id), c); }
  if (cmd === 'xoa' && x !== '--ca-canh') die('xoá CẢ CẢNH phải gõ rõ: xoa ' + id + ' --ca-canh   (xoá 1 mục: xoa ' + id + ' <mục>)');
  if (cmd === 'xoa') { for (const o of await R2.list(`studio/tep/${id}/`)) await R2.rm(o.key); return R2.rm(CK(id)); }
  if (cmd === 'hoc') { const L = (x || '').split(',').filter(Boolean), sai = L.filter(i => !KEY.T.some(t => t.id === i && !t.che)); if (!L.length || sai.length) die('thẻ không có: ' + sai.join(', ') + ' (xem: node lab/canh-key.js <loại>)'); c.hoc = L; return put(CK(id), c); }
  if (!MA.test(x || '')) die('thiếu mã mục (dau, cuoi, clip…)'); let m = c.muc.find(q => q.id === x);
  if (cmd === 'dua') { if (!f || !fs.existsSync(f)) die('dua <canh> <mục> <file>'); if (!/^(mau|phac)-/.test(x) && !(c.hoc || []).length) die('🔒 cảnh ' + id + ' chưa khai học từ mẫu nào. Chạy `node lab/canh-key.js <loại tình huống>`, MỞ ẢNH MẪU xem, rồi `studio.js hoc ' + id + ' <thẻ>`'); if (!m) c.muc.push(m = { id: x, ten: TEN[x] || x, ban: [] }); if (opt('ten')) m.ten = opt('ten'); c.muc.sort((p, q) => HANG(p) - HANG(q) || (HANG(p) ? 0 : p.id < q.id ? -1 : 1));
    const v = (m.ban.at(-1)?.v || 0) + 1, g = require('./nen-xem.js').nhe(f), file = `${x}-v${v}-${Date.now().toString(36)}${path.extname(g).toLowerCase()}`   /* (19/12) gắn giờ: xoá mục rồi đẩy lại từng trùng tên v1 → trình duyệt hiện ảnh cũ (cache 1 năm) */; try { await R2.put(g, `studio/tep/${id}/${file}`); } finally { if (g !== f) fs.unlinkSync(g); }   // ⚡ video → bản xem nhẹ (anh 18/12 load chậm)
    m.ban.push({ v, file, at: Date.now(), ...(opt('ghi') ? { ghi: opt('ghi') } : {}), ...(opt('usd') ? { usd: +opt('usd') } : {}) }); return put(CK(id), c); }
  if (cmd === 'ten') { if (!m || !f) die('ten <canh> <mục> "tên mới"'); m.ten = f; return put(CK(id), c); }
  if (cmd === 'duyet' || cmd === 'sua') { if (!m) die('không có mục ' + x); const v = cmd === 'duyet' ? f : a[4], b = v && !v.startsWith('--') ? m.ban.find(q => q.v === +v) : m.ban.at(-1); if (!b) die('không có bản này');
    b.tt = cmd === 'duyet' ? 'ok' : 'sua'; if (cmd === 'sua') b.loi = f || ''; else { delete b.loi; for (const q of m.ban) if (q !== b && q.tt === 'ok') delete q.tt; } KEY.ghi({ ngay: new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10), canh: id, muc: x, v: b.v, ok: cmd === 'duyet' ? 1 : 0, ...(b.loi ? { loi: b.loi } : {}), hoc: c.hoc || [] }); return put(CK(id), c); }
  die('lệnh: doc | viec | nap | tt | hoc | kehoach | dua | ten | duyet | sua | xoa');
})().catch(e => { console.log('❌ ' + e.message); process.exit(1); });
