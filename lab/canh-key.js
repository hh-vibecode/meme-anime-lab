// 🎴 KHO CẢNH KEY (anh 17/12: "dạy rất nhiều rồi, làm cách nào để m nhớ được") — tra mẫu THEO TÌNH HUỐNG trước khi vẽ key.
//   node lab/canh-key.js                  -> các loại tình huống đang có
//   node lab/canh-key.js lo-dien ban-tia  -> in thẻ của loại đó + những điều anh đã chê + lời anh chấm gần đây. ĐỌC rồi MỞ ẢNH MẪU xem bằng mắt.
// Thêm mẫu mới (anh gửi clip / ảnh): thêm 1 thẻ vào playbook/canh-key.json {id, loai, y, giay, mau, anh}. Lời anh duyệt / chê ở Studio tự ghi vào playbook/anh-cham.json (lab/studio.js).
// 🔒 lab/studio.js KHÔNG cho đẩy khung của 1 cảnh khi cảnh chưa khai đã học thẻ nào (lệnh `hoc`).
const fs = require('fs'), path = require('path'), P = path.join(__dirname, '..', 'playbook'), rd = (f, d) => { try { return JSON.parse(fs.readFileSync(path.join(P, f), 'utf8')); } catch (e) { if (e.code === 'ENOENT') return d; throw e; } };
const T = rd('canh-key.json', []), C = rd('anh-cham.json', []);
module.exports = { T, ghi: x => fs.writeFileSync(path.join(P, 'anh-cham.json'), '[\n' + [...rd('anh-cham.json', []), x].map(o => JSON.stringify(o)).join(',\n') + '\n]\n') };
if (require.main === module) { const L = process.argv.slice(2), loai = [...new Set(T.map(t => t.loai).filter(l => l !== '*'))];
  if (!L.length) console.log(loai.map(l => `${l} (${T.filter(t => t.loai === l).length})`).join(' · '));
  for (const l of L) { if (!loai.includes(l)) { console.log(`Chưa có loại "${l}". Có: ${loai.join(', ')}`); continue; } console.log(`\n■ ${l}`); for (const t of T.filter(t => t.loai === l)) console.log(`  [${t.id}] ${t.y}${t.giay ? ' · ' + t.giay : ''}${t.anh ? `\n       anh: "${t.anh}"` : ''}\n       mẫu: ${t.mau}`); }
  if (L.length) { console.log('\n⛔ ANH ĐÃ CHÊ'); for (const t of T.filter(t => t.che)) console.log(`  ${t.y} — "${t.anh}"`); if (C.length) { console.log('\n🗣️ ANH CHẤM GẦN ĐÂY'); for (const c of C.slice(-15)) console.log(`  ${c.ok ? 'DUYỆT' : 'CHÊ'} ${c.canh}/${c.muc} bản ${c.v}${c.loi ? ' — ' + c.loi : ''}`); } } }
