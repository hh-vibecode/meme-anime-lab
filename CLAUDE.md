# Meme Anime Lab — thư viện cảnh anime cho Meme Cinema

🙈 **(anh 23/12, LUẬT ĐẦU TIÊN, áp cho game · pod · phim) KHÔNG HIỆN GÌ LÊN MÀN HÌNH CỦA ANH.** Mọi thứ chạy NGẦM: không bật cửa sổ, không mở thư mục (Explorer / Finder), không mở trình duyệt / video / app, không giành tiêu điểm.
   Trình duyệt luôn chạy headless; trang nào bắt buộc phải hiện cửa sổ → HỎI anh trước, chờ anh đồng ý mới mở. Làm xong thì trả lời + gắn LINK file ngay trong chat là được. CHỈ mở thư mục / cửa sổ khi anh nhắn yêu cầu mở.
🎬 (anh 17/12) ĐỤNG TỚI PHIM / CẢNH / KEY / CLIP AI → đọc "CHECK TRƯỚC KHI LÀM PHIM" (10 dòng) ở đầu `../chaos-battle-lab/CLAUDE.md` TRƯỚC.

Làm việc bằng tiếng Việt, gọi người dùng là **anh** (anh Hải). Repo `hh-vibecode/meme-anime-lab` (CÔNG KHAI — anh chọn 9/11/2026), nhánh `main`.
Thư mục trên máy: `0.van-phong-ao/meme-anime-lab`, nằm CẠNH `0.van-phong-ao/chaos-battle-lab` (repo game) — công cụ ở đây mượn `chaos-battle-lab/tools/x/cdp.js`.

## 🧪 LAB RIÊNG (anh chốt 01/12/2026) — ĐỌC ĐẦU TIÊN
📁 (anh 01/12) PHIÊN ĐẦU TIÊN trên máy mới, khi KÉO (clone) repo về: đặt tên thư mục bắt đầu bằng `#` (vd `#chaos-battle-lab`, `#meme-anime-lab`) để tự xếp lên đầu.
   Thư mục đã có sẵn (PC `D:\0.van-phong-ao\…`, Mac `~/Projects/chaos-battle-lab`) GIỮ NGUYÊN, không tự đổi tên. Lab tìm được repo game cả 2 kiểu tên.
Repo này giờ là LAB RIÊNG của anh: game (`chaos-battle-lab`) CHỈ CÒN ĐÁNH NHAU, mọi thứ phim + VFX Lab chuyển sang đây.
- Chạy: Windows `ELECTRON_RUN_AS_NODE=1 "D:/Microsoft VS Code/Code.exe" lab/server.js` · Mac `node lab/server.js` → http://localhost:8790 · tắt `lab/server.js --stop`
  (luật: tiến trình nền không dùng nữa thì tắt).
- 🎬 TAB **STUDIO** — CHỐT 17/12 tối (anh: "t cần kiểm soát prompt của m", "khoa học, tối giản") — XEM `lab/STUDIO.md` (đủ mọi thứ về Lab: tầng cảnh, lệnh, trạng thái, quy trình duyệt, soát giao diện).
  Tóm tắt: Kịch bản (phim) → CẢNH LỚN (`nhom`) → CẢNH NHỎ (1 mục Studio, vd `f2-1c`) → PHÂN ĐOẠN 3–5s (`studio.js kehoach`: keyframe theo thứ tự + ảnh mẫu + câu lệnh TIẾNG VIỆT cho anh duyệt, bản tiếng Anh dịch sau).
  Claude chuẩn bị XONG HẾT mọi cảnh → anh + Claude duyệt từng cảnh trên Lab → anh bảo "làm video" → chạy clip 1 lượt. Anh chỉ XEM trên Lab, bàn + duyệt trong chat.
- 🎴 (anh 17/12) KHO CẢNH KEY: `lab/canh-key.js <tình huống>` + `playbook/canh-key.json` = những gì anh đã dạy, xếp theo TÌNH HUỐNG, thẻ nào cũng trỏ tới ảnh mẫu. Tra + mở ảnh TRƯỚC khi vẽ key; `studio.js` chặn đẩy khung nếu cảnh chưa khai `hoc`. Anh gửi mẫu / duyệt / chê → thêm thẻ ngay trong phiên (lời duyệt / chê qua `duyet` / `sua` tự ghi vào `playbook/anh-cham.json`).
  CÒN PHẢI PHÂN TÍCH thành thẻ: ds-rengoku-akaza, fight-2, hxh-kurapika-uvogin, jjk-gojo-toji, jjk-todo-hanami, naruto-final-cr.
- 🎆 (anh 23/12) TAB **VFX Skill Game** = kho hiệu ứng cho SKILL TRONG GAME, tách riêng khỏi Kho VFX của phim. Danh mục `lab/kho-vfx-game.json`, clip ở `D:\meme-anime-lab-videos\kho-vfx-game\` + R2 `kho/game/`, đẩy bằng `lab/kho-game.js` (sửa giao diện thì vẫn `day-len.js`). Cách lấy thêm / gắn vào game: repo game `docs/notes/vfx-cong-cu.md` mục 5.
- 5 tab: Studio · Phim · Kho VFX · VFX Skill Game · Kho Sound (anh 07/12 BỎ tab YouTube + báo cáo kênh hằng tuần, không dùng nữa):
  **Phim** (rạp Final Part 1 + tiến độ xuất phim + phim vừa xuất) · **Kho VFX** (cảnh test, tiêu bản cutscene đã duyệt, kho khung VFX cắt từ video mẫu).
  · **Kho Sound** (anh 12/12: mọi tiếng của game, có tên — riêng từng meme · dùng chung theo nhóm hiệu ứng; đọc `/game/assets/audio/kho-sound.json`, danh mục sinh ở repo game bằng `tools/x/sfx-catalog.js && tools/x/kho-sound.js`).
- NỐI VỚI GAME: lab tự tìm repo game (`GAME_DIR` → nằm cạnh repo này → `~/Projects/chaos-battle-lab`), đọc thẳng `video/films.json`, `out/status/film.json`,
  và mọi tài nguyên game qua `/game/<đường dẫn>` (ảnh meme, tiếng, cine-kit). LÀM PHIM VẪN BẰNG CÔNG CỤ TRONG REPO GAME (render-cine, film-video, lab-video…) như cũ.
- Danh mục: `lab/danh-muc.json` (phim / vfxTest / vfxTieuBan — mục mới = 1 dòng; video lấy theo id trong films.json; `phim.noi` = tập nối nhiều phần).
  Kho khung VFX: `lab/kho-vfx.json` + file ở `D:\meme-anime-lab-videos\kho-vfx\<id>\` và Cloudflare R2 bucket `kho-vfx` (RIÊNG TƯ, link tạm 1 giờ qua `chaos-battle-lab/tools/x/r2.js`).
  Khoá R2: Windows `D:\tools\kho-vfx-r2.txt` · Mac `~/.config/chaos-battle-lab/kho-vfx-r2.txt` — KHÔNG in, KHÔNG commit. Máy chưa có khoá: lab vẫn chạy, chỉ không mở được kho qua R2.
- Cần hiệu ứng trong kho cho meme nào: ANH BẢO → Claude nối sang game bằng lệnh (skill `ghep-canh` repo game + `KHO_VFX`). KHÔNG có nút tự động.
- Video mẫu VFX anh gửi: ≤30s. Chỉ lấy cảnh giao tranh dồn dập / hiệu ứng đẹp (đoạn 2–10s quanh khung impact), bỏ cảnh thường, bỏ video kiến thức.
- 🧹 GIAO DIỆN TỐI GIẢN (anh 17/12, THAY kiểu meme 01/12): nền phẳng, chữ hệ thống thường (đủ tiếng Việt), thẻ viền mảnh không bóng / không nghiêng, tab chữ gạch chân, 1 màu nhấn cho trạng thái; KHÔNG chữ chạy, đồng hồ, ảnh linh vật trang trí, mô tả dài trong thẻ. Khối CSS "GIAO DIỆN TỐI GIẢN" cuối `<style>` của `lab/index.html` đè kiểu cũ.

## ⚠️ ĐỌC TRƯỚC — luồng này dựng trên máy PC Windows (9/11/2026), anh dùng 1 PC + 1 Mac
- Anh làm trên **2 máy: PC Windows + MacBook**, đẩy chung lên `main`. Đầu mỗi phiên: `git pull` repo này (và repo game nếu dựng phim).
- Bộ nhớ Claude của từng máy KHÔNG sang máy kia → mọi luật / cách làm / ghi nhớ phải nằm trong FILE của repo này.
- Công cụ viết để chạy được CẢ 2 máy (Node thuần + trình duyệt chạy ngầm, không npm, không ffmpeg). Đã chạy thử trọn vòng trên PC (9/11);
  **trên Mac CHƯA chạy lần nào** → lần đầu ở Mac: chạy `node tools/hoc-clip.js --test` trước, đúng đáp án mới dùng thật (xem "Tự kiểm" dưới).
- Repo CÔNG KHAI: không chứa khoá / mật khẩu; video gốc KHÔNG lên GitHub; ảnh khung chỉ để phân tích, nén nhỏ.

## Mục đích
Anh nạp clip anime / phim mẫu → Claude cắt cảnh → xem bảng khung → viết bảng cảnh + rút LUẬT đạo diễn + CÔNG THỨC CODE → dùng khi dựng phim
trong game (bộ khung `chaos-battle-lab/js/cine-kit.js`, skill `dung-phim` — skill đó đã ghi: trước khi lên bảng phân cảnh phải đọc `playbook/` ở đây).
Claude KHÔNG tự học / không nhớ giữa các phiên — chỉ những gì GHI RA FILE ở đây mới dùng lại được.
Claude KHÔNG xem được video, KHÔNG nghe được tiếng → xem chuỗi KHUNG HÌNH + đường độ to tiếng; nội dung tiếng (thoại, kiểu nhạc) anh ghi chú lúc nạp (`--note`).
Đã cân nhắc + bỏ (9/11): Gemini / ChatGPT xem video hộ (thêm tài khoản; Gemini mặc định chỉ ~1 khung/giây — thưa hơn mình), dịch vụ ngoài qua MCP (gửi video ra ngoài, tốn tiền).

## Nguyên tắc công cụ (anh chốt 9/11/2026, ĐỔI 10/11/2026)
10/11 anh cho phép: KÉO công cụ / model / asset ngoài về DÙNG (không chỉ tham khảo) khi đủ 4 điều kiện:
(a) đã MỞ trang gốc xác nhận có thật + còn bảo trì; (b) giấy phép cho dùng (video đăng YouTube); (c) chạy được trên PC (i5-14400F · RAM 16GB · AMD RX 560 4GB,
không CUDA, không Python thật) — chạy trong trình duyệt (WASM / WebGL / WebGPU / ONNX) hoặc file chạy đơn (ncnn-vulkan…) — hoặc ghi rõ "chỉ Mac";
(d) để ở `D:\tools` (PC) / ngoài repo; KHÔNG commit model / file nặng. Ghi mỗi công cụ đã kéo vào `KE-HOACH-NANG-CAP.md` (tên, link, giấy phép, chỗ cài).
Thứ không đạt (c) thì vẫn chỉ THAM KHẢO rồi tự dựng lại như cũ.
Kho tiếng Sonniss GDC 2026: anh cho DÙNG THOẢI MÁI (10/11 — anh làm phim, không phát triển AI), giữ toàn bộ kho ở `D:	oolssonniss`. Tên công cụ AI liệt kê hay bị bịa → tra lại trước khi nói với anh.
ĐÃ DỰNG (9/11, repo game, tự dựng lại từ các ý tham khảo — không cài công cụ ngoài):
- `js/cine-cam.js` → `CineKit.cam.*`: góc máy làm sẵn (slideAlong, orbit, wormHold, birdToWorm, pushIn, whip, dollyZoom, chargeFollow, scaleJump, mirror),
  nhịp chuyển động (`ease:'holdSnap'|'overshoot'|'brake'`), hiệu ứng nhịp (negFrames, implode, wipeBlob, wipeLeaves, speedTunnel, restBeat, splitFace). Ver 525.
- `js/vfx-manga.js` → `CineKitFx`: smear thật, swirl, halftone, mangaBW, blast, rimLight (canvas 2D). Ver 526.
- Cách dùng: skill `dung-phim` repo game mục "CineKit.cam" + `playbook/cong-thuc.md`. Số nhịp lấy từ `playbook/nhip.md`.
Còn chờ: lưới biến dạng ảnh 2D THẬT (dẹt khi tiếp đất, thở, nghiêng — WebGL `vfx-gl.js`, phiên game).
ĐÃ KÉO VỀ DÙNG (10/11, Bước 9): TransNetV2 (soCzech, MIT) bản ONNX `elya5/transnetv2` chạy bằng onnxruntime-web 1.20.1 (CDN jsdelivr) — xem "Cắt cảnh" `--tn`.
Đã xem + bỏ: AnimationGPT (khung xương 3D, cần Linux + RTX 4090), GhibliGenerator (đá / cảnh Blender, 2022), Mocap-Anything / Motion2MixamoRig (cần xương 3D).

## Cấu trúc
- `videos/`      VIDEO GỐC — chỉ nằm trên máy đã nạp, gitignore. Mỗi clip ghi máy đang giữ trong `clips/<id>/info.json` (`video_o_may`).
- `clips/<id>/`  `info.json` (nguồn, đoạn, ghi chú của anh, máy giữ video) · `sheet-NN.jpg` (bảng khung) · `shots-NN.jpg` (đầu/giữa/cuối mỗi cảnh)
                 · `audio-01.png` (độ to tiếng) · `data.json` (số liệu) · `phan-tich.md` (Claude viết).
- `playbook/`    SỔ TAY ĐẠO DIỄN gom từ mọi clip (đọc `playbook/README.md`).
- `tools/`       `hoc-clip.js` (lệnh chính) · `cat-canh.html` (trang cắt cảnh) · `cat-quyet.js` (luật cắt) · `tn.js` (TransNetV2) · `serve.js` (máy chủ, có Range + POST lưu)
                 · `_test-video.html` (video thử) · `phan-tich-to-shots.js` (bảng shot trong phan-tich.md → JSON shotlist repo game).

## Cách nạp 1 clip (Claude làm, anh chỉ cần đưa video + nói đoạn nào, học gì)
1. **Lấy video vào `videos/`**
   - Anh gửi FILE: anh bỏ vào `videos/` (hoặc đưa đường dẫn — lệnh tự chép vào `videos/<id>.<đuôi>`).
   - Anh gửi LINK YouTube:
     - **Mac**: `yt-dlp --download-sections "*1:20-1:45" -f "bv*[height<=1080]+ba/b" --merge-output-format mp4 -o videos/<id>.mp4 "<link>"` (Mac có yt-dlp + ffmpeg).
     - **PC Windows** (anh cho cài 9/11): `D:\tools\yt-dlp\yt-dlp.exe` + `deno.exe` (yt-dlp cần để giải mã YouTube). KHÔNG có ffmpeg → dùng thẳng
       `hoc-clip.js --yt "<link>" --id <id> --a 1:47 --b 1:52 …`: tải hình ≤720p + tiếng m4a thành 2 file (1 lần / video), cắt nhiều đoạn dùng lại.
   - ⚠️ PC: ổ C GẦN ĐẦY → video gốc ở `D:\meme-anime-lab-videos\` (serve.js tự chọn), công cụ ở `D:\tools\` (codex-cli, codex-home, yt-dlp).
     Cả thư mục `0.van-phong-ao` chuyển sang `D:\0.van-phong-ao`. Desktop KHÔNG còn bản `0.van-phong-ao` (đã dọn 9/11) → luôn dùng `D:\0.van-phong-ao`.
2. **Cắt cảnh** (đặt `<id>` không dấu, vd `jjk-gojo-vs-sukuna-1`):
   - **Mac**:        `node tools/hoc-clip.js videos/<id>.mp4 --id <id> --a 80 --b 105 --fps 10 --note "..." --url "<link>"`
   - **PC Windows**: `powershell -NoProfile -ExecutionPolicy Bypass -File ../chaos-battle-lab/tools/node.ps1 tools/hoc-clip.js videos/<id>.mp4 --id <id> --a 80 --b 105 --fps 10 --note "..."`
     (PC không có node → `node.ps1` của repo game mượn Node của VS Code.)
   - `--a/--b` = giây đầu/cuối (bỏ trống = cả video) · `--fps` 6 cảnh thường, 10–12 đoạn đánh nhanh (>900 khung thì tự hạ) · chạy lại cùng `--id` = ghi đè ảnh cũ.
   - Mất ~1–3 phút cho 30s ở 10 khung/giây. Cổng: máy chủ 8790, trình duyệt ngầm 9466 (profile riêng `mal-browser-profile` trong thư mục tạm, KHÔNG đụng trình duyệt của phiên khác).
     Phiên khác đang chạy → `--port 8771 --cdp-port 9471` (hồ sơ trình duyệt tự theo cổng: `mal-browser-profile-9471`).
   - **`--tn` (NÊN BẬT, 10/11)**: thêm lượt TransNetV2 → cột `tn` (xác suất cắt) trong `data.json`, luật cắt dùng kèm → bắt thêm chỗ cắt bằng mảnh vụn / nhoè.
     Cần model ngoài repo: PC `D:	ools	ransnetv2	ransnetv2.onnx` · Mac `<repo>/models/transnetv2/transnetv2.onnx` (tải: huggingface.co/elya5/transnetv2,
     31MB, sha256 c4d54a68…a8e0c) + mạng (onnxruntime-web từ CDN). Không có model → tự chạy như cũ. CHẬM: tua 25 khung/giây ~0.2–0.35s/khung → ~9 phút cho 60s.
3. **Claude xem**: Read `shots-NN.jpg` trước (toàn cục), rồi `sheet-NN.jpg` (chi tiết từng khung), `audio-01.png` (tiếng bật khớp khung nào).
   Vạch ĐỎ + `#n` = khung đầu cảnh mới · viền VÀNG `FLASH` = khung loé · viền HỒNG `ÂM BẢN` = khung đảo đen trắng (cả 2 không tính là cắt máy) · cột chữ = giây trong video gốc.
   `audio-01.png`: vạch xanh dài = tiếng bật mạnh (onset) · vạch xanh ngắn = nhịp (tiếng bật trong nhạc to đều) · dải vàng = khoảng lặng.
   ⚠️ Clip AMV / lồng nhạc (nhạc nền ghép đè lên phim) thì KHÔNG học tiếng — chỉ học HÌNH (anh dặn 9/11/2026). Chỉ học tiếng khi clip giữ âm thanh đánh nhau gốc.
   Máy dò chỗ cắt có thể nhầm ở đoạn máy lia cực nhanh / chớp liên tục → Claude soát lại bằng mắt, ghi đính chính trong `phan-tich.md`.
4. **Viết `clips/<id>/phan-tich.md`** theo mẫu `playbook/README.md` (bảng cảnh từng shot + nhịp + mẹo rút ra).
5. **Cập nhật `playbook/`** ngay trong phiên: luật mới / công thức code mới (ghi clip nguồn). Rồi commit + push (repo này) — KHÔNG commit `videos/`.

## Tự kiểm công cụ (bắt buộc lần đầu ở máy mới, hoặc sau khi sửa tools/)
`... tools/hoc-clip.js --test` → tự tạo video 6s biết trước đáp án → `clips/_test/` (gitignore). ĐÚNG khi in:
`OK 3 cảnh · 62 khung · 1 bảng khung · flash 2 · âm bản 0 · onset 3 · nhịp 3 · lặng 0` (cắt 2.0s + 4.0s, loé 3.0–3.1s, tiếng bật ~1.0 / 2.48 / 4.48s).
`--test` luôn chạy 10 khung/giây (bỏ qua `--fps`) để đáp án cố định.
Dò lỗi 1 trang: `... tools/hoc-clip.js --page tools/<trang>.html` (in `window.__done`).

## Bài học khi dựng công cụ (PC 9/11) — đừng làm lại
- Dò chỗ cắt: luật quyết định ở `tools/cat-quyet.js` (dùng chung trang + Node). Chỉnh ngưỡng NGOÀI MÁY không cần chạy lại video:
  `node tools/cat-quyet.js clips/<id>/data.json <giây cắt đúng, phẩy cách> ['{"strAbs":0.15}']` → in đúng / sót / thừa. Ngưỡng hiện tại chỉnh trên
  _test (2/2) · kaiju-b (12 cảnh / 14 đếm tay, 0 thừa) · fight-1 (~57/78, ~10 thừa — trước là 65/82 nhưng 25 thừa + 24 âm bản sai).
  Anime vẽ 2–3 khung 1 hình → trong 1 cảnh độ giống cấu trúc c1 nhảy 1 ↔ 0.2–0.5; cắt thật c1 ≈ 0 và hình mới ổn định ngay 1–2 khung sau.
  Lưới ngưỡng luật cũ (strAbs / strDrop / settle / colK) đã quét 10/11: không bộ nào hơn rõ → luật cũ đã hết đường, muốn hơn phải thêm tín hiệu (TransNetV2).
- TransNetV2 (10/11, đo bằng đáp án đếm tay): kaiju-b 8/13 → **12/13** (thừa 0 → 1) · fight-1 57/82 → **67/82** (thừa 10 → 13). `--test` vẫn đúng đáp án cả khi bật `--tn`.
  · Đưa vào 25 khung/giây (tua riêng). Thử đưa đúng 10 khung/giây của lượt chính (nhanh, 9s): KHÔNG bắt thêm được cảnh nào → bỏ. Model học ở ~25 khung/giây.
  · Model báo ở khung CUỐI cảnh cũ → `tnOff: 1`; hay lệch ±1 khung so với luật cũ → gộp: chỗ cắt chỉ nhờ TN mà khung kề đã cắt thì bỏ (không thì sinh 2 cắt
    liền nhau, luật khung loé ăn mất cả 2). Hình phẳng (video thử) TN ra đúng 0.50–0.51 cả đoạn = "không biết" → ngưỡng `tnHi` 0.55, không phải 0.5.
  · Đầu ra ONNX là logit (tên "534" = single_frame — suy từ đỉnh nhọn ~0.9–1.0, "535" = many_hot) → tn.js tự sigmoid. Đầu vào float32 [1,100,27,48,3] giá trị 0–255.
  · Chuỗi `tn.p` gốc lưu trong data.json → chỉnh tnHi / tnLo / tnC1 / tnOff ngoài máy bằng `cat-quyet.js` như ngưỡng cũ.
  · clips/kaiju-b, fight-1 trong repo vẫn là bản chạy cũ (không tn — chạy lại sẽ đổi số shot so với phan-tich.md). Bản đo nằm ở `clips/_tn-*` (gitignore, chỉ PC).
- Edge chạy ngầm: `MediaRecorder` ghi ra **0 byte** → video thử phải mã hoá bằng **WebCodecs** (VP8 + Opus) rồi tự đóng gói WebM (`_test-video.html`). WebM tự ghép phải có Duration + Cues, không thì không tua được.
- Khung đầu lấy trước sự kiện `loadeddata` ra màn đen → báo nhầm 1 cảnh 0.1s (đã sửa: chờ `loadeddata`).
- Máy chủ phải hỗ trợ Range (video tua) và không sập khi file rỗng; lần chạy lỗi giữa chừng để sót trình duyệt giữ cổng 9466 → `hoc-clip.js` luôn `--stop` trước khi mở.
- Video quá nặng (>450MB) thì bỏ phần tiếng (giải mã cả file sẽ tràn RAM) — cắt đoạn ngắn trước khi nạp.
- Nhạc AMV bị nén to đều (~-10dB liên tục) → luật onset cũ (nhảy 8dB) ra 0 → thêm `nhip` (độ nhảy dải tần cao, ngưỡng tự chỉnh theo ±1s) + `lang` (tụt ≥6dB dưới trung vị, ≥0.1s).
  Đã thử dò phách / BPM rồi BỎ (9/11): clip lồng nhạc không học nhạc.
- Windows có thể giữ file ảnh đang mở xem (EPERM khi xoá) → bước xoá ảnh cũ bỏ qua lỗi, ảnh mới ghi đè.

## Luồng chat Claude
Nên mở 1 phiên Claude Code RIÊNG trong thư mục `meme-anime-lab` để nạp + phân tích clip (phiên đó tự đọc file này).
Phiên game (chaos-battle-lab) chỉ ĐỌC `playbook/` khi dựng phim. Không trộn 2 việc trong 1 phiên dài.
