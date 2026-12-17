# 🎬 LAB · TAB STUDIO — mọi thứ cần nhớ (chốt 17/12/2026)

## Mục đích
Anh KIỂM SOÁT được từng cảnh trước khi tốn tiền: thấy storyboard, keyframe, ảnh mẫu, câu lệnh, model, giá, trạng thái. Anh CHỈ XEM trên Lab (link online, mật khẩu ở `meme-lab-pass.txt`, không dán chat); bàn, duyệt, sửa đều trong chat.

## Tầng cảnh (anh 17/12: "kịch bản → cảnh lớn → cảnh nhỏ → phân đoạn 3–5s")
| Tầng | Lưu ở đâu | Ví dụ |
|---|---|---|
| Kịch bản (phim) | trường `phim` của mỗi cảnh | Final Part 2 |
| Cảnh lớn | trường `nhom` | 1. Hai phe lao vào |
| Cảnh nhỏ | 1 file `studio/canh/<id>.json` trên R2 | `f2-1c` · 1C Chill đấu Depressed |
| Phân đoạn 3–5s | mảng `kh` trong cảnh nhỏ | Đoạn 1: key-01 → key-02, câu lệnh, Kling 4.5 |
Danh sách cảnh: `chaos-battle-lab/prompts/kich-ban/<phim>-canh.json` → `node lab/studio.js nap "<phim>" <file>` (chạy lại = cập nhật chữ, giữ ảnh + video).

## Lệnh (`node lab/studio.js …`, cần khoá R2)
- `doc` — in mọi cảnh + bản + tiền đã tiêu (tiền CHỈ báo trong chat, không hiện trên Lab).
- `viec "Đang vẽ key 1F"` — dòng "đang làm gì" (hết việc đặt rỗng).
- `tt <cảnh> xong|dang|chua` — trạng thái cảnh nhỏ.
- `hoc <cảnh> <thẻ,…>` — khai đã học thẻ nào trong kho cảnh key (`lab/canh-key.js`); chưa khai thì không `dua` được (trừ `mau-*`, `phac-*`).
- `dua <cảnh> <mục> <ảnh|mp4> [--ten "…"] [--ghi "…"] [--usd 0.49]` — thêm BẢN MỚI của 1 mục. Đặt tên mục: `key-01…` (keyframe), `mau-<tên>` (ảnh mẫu nhân vật / đạo cụ), `clip-01…` (clip từng đoạn), `video` (video cả cảnh nhỏ).
- `kehoach <cảnh> <file.json>` — PHÂN ĐOẠN của cảnh nhỏ, mảng: `{so, ten, giay, keys:[key-01,key-02,…], anh:[mau-…], video:"clip-01", model, usd, cau, cau_en, tt, ghi}`.
  `cau` = câu lệnh TIẾNG VIỆT cho anh duyệt (anh 17/12: "prompt tiếng Việt hết, t ok m chuyển sang tiếng Anh sau"); `cau_en` = bản tiếng Anh gửi model, chỉ thêm SAU khi anh duyệt.
  `tt`: chua · cho (chờ anh duyệt) · dang (đang tạo) · xong · loai. Mọi mục trong keys / anh / video phải `dua` lên trước, thiếu là lệnh báo lỗi.
- `ten`, `duyet <cảnh> <mục> [bản]`, `sua <cảnh> <mục> "lời anh"`, `xoa <cảnh> <mục>` / `xoa <cảnh> --ca-canh` — ghi lời anh duyệt / chê (tự vào `playbook/anh-cham.json`).

## Giao diện (tối giản, anh 17/12)
- Danh sách trái: cảnh CHƯA XONG gom theo cảnh lớn; cảnh ĐÃ XONG dồn xuống "Đã xong (n)" thu gọn.
- Trang cảnh nhỏ: đường dẫn cảnh lớn · tên + trạng thái → Kịch bản → Phân đoạn (mỗi đoạn: thông số, dải keyframe →, ảnh mẫu, clip đoạn, câu lệnh thu gọn) → Video → "Ảnh khác" thu gọn (ảnh chưa gắn vào đoạn nào).
- Không chữ chạy, đồng hồ, linh vật, mô tả dài. Sửa giao diện → giữ kiểu tối giản (khối CSS cuối `<style>`).

## Quy trình với anh
1. Claude chuẩn bị XONG HẾT storyboard + key + câu lệnh tiếng Việt của mọi cảnh → `dua` + `kehoach` (tt `cho`).
2. Anh + Claude duyệt TỪNG CẢNH (anh xem Lab, nói trong chat) → sửa đúng đoạn / key anh chỉ.
3. Ảnh ổn hết → anh bảo "làm video" → Claude dịch câu lệnh sang tiếng Anh (`cau_en`), chạy clip 1 lượt (mỗi lần 1 clip, báo tổng tiền trước), `dua` clip vào đoạn, đổi tt.
Luật làm phim: checklist 🎬 đầu `chaos-battle-lab/CLAUDE.md`.

## Đẩy lên + soát
- Sửa `lab/index.html` / `danh-muc.json` / `kho-vfx.json` → `node lab/day-len.js` (chép lên R2, Worker tự đọc bản mới). Sửa `lab/worker.js` → `day-len.js --worker`.
- KHÔNG bật `lab/server.js` cho anh xem (anh chỉ xem online). Bản server.js trên máy KHÔNG có tab Studio.
- Claude tự soát giao diện: máy chủ tạm chạy đúng `worker.js` với dữ liệu R2 thật + trang local (cách làm 17/12: import worker.js, giả `env.KHO` bằng `tools/x/r2.js` presign + list, `LAB_PASS` tạm) → `tools/x/cdp.js --launch --url <máy chủ tạm> --steps …` chụp từng tab → xong TẮT cả máy chủ tạm lẫn trình duyệt (`cdp.js --stop`).
