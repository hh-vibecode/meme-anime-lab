# Công cụ kho khung VFX (01/12/2026, Windows — Python của venv rea-video: numpy + PIL + cv2; rembg ở venv rembg)

1. Dò khung impact + gom đoạn 2–10s: `python do-impact.py <video> <out.json>` (khung khác hẳn CẢ khung trước LẪN sau = impact; cắt cảnh chỉ khác khung trước).
2. Bảng khung từng đoạn để xem / chọn: `python bang.py <out.json> <bang.jpg> [cot=10] [cao=90]` (ô viền đỏ = khung impact).
3. Cắt đoạn đã chọn: ffmpeg `-ss a -to b` → `D:\meme-anime-lab-videos\kho-vfx\<id>\cat.mp4`, thêm 1 dòng vào `lab/kho-vfx.json`.
4. Máy tự xoá nhân vật (chỉ nhóm sạch: nhân vật rõ, nền phẳng): tách khung vào `<id>/goc/NNN.png` →
   `python mask.py isnet-anime <id>/goc <id>/mask` (venv rembg, `U2NET_HOME=D:\tools\rembg-models`) → `python lap.py <id>` → `plate/*.webp` + `slot.json`.
   Soát: `python soat-plate.py <out.jpg> <id> ...` (gốc trên, đã xoá dưới). ⚠️ Chỉ đạt ~một nửa — dùng thật thì xoá tay bằng skill ghep-canh repo game.
5. Tải lên R2: `chaos-battle-lab/tools/x/r2.js put D:/meme-anime-lab-videos/kho-vfx kho/`.
Đường dẫn trong script đang trỏ ổ D của PC; Mac đổi lại trước khi chạy. Mỗi lúc chỉ 1 việc nặng (luật RAM).
