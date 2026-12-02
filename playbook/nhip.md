# ⚡ ĐỌC TRƯỚC NỮA (02/12/2026): SHORT CỦA KÊNH ≠ ANIME TV
Số nhịp anime TV bên dưới (shot TB 1.3–1.8s, giữ hậu quả 2.5–4s, lặng 0.3–0.7s, nhạc epic dài) chỉ còn cho phim DÀI 16:9.
Short / cutscene trong trận: trống sự kiện ≤ 2s, bỏ lấy đà (mỗi cảnh 1–1.5s), THANH MÁU không biến mất, tiếng meme đúng điểm chạm
→ chaos-battle-lab `docs/notes/nhip-don-dap-kenh.md`.

# ⚠️ ĐỌC TRƯỚC (12/11/2026): TRẬN ĐÁNH THẬT ≠ AMV
Số "shot đánh nhau 0.2–0.9s" bên dưới học từ fight-1 = AMV fan ghép (cắt theo nhạc) → dùng cho trận phụ Final 1 thì anh chê
"rush, quá nhanh liên tục, đau mắt, không rõ cách đánh nhau; sound không có lực, lộn xộn". Đo lại bằng 4 trận GỐC còn tiếng gốc (máy cắt cảnh hoc-clip, 6 khung/giây):

| clip (bản gốc) | shot TB | trung vị | % thời gian ở shot <0.3 / 0.3–0.6 / 0.6–1 / 1–2 / >2s | lặng / 10s | tiếng bật mạnh / 10s |
|---|---|---|---|---|---|
| jjk-todo-hanami (JJK S1 ep20) | 1.34s | 0.84s | 3 / 4 / 10 / 29 / **55** | 2.3 | 2.0 |
| jjk-gojo-toji (JJK S2 ep3) | 1.83s | 1.50s | 1 / 2 / 6 / 19 / **72** | 2.5 | 1.2 |
| ds-rengoku-akaza (Mugen Train) | 1.58s | 1.00s | 2 / 2 / 8 / 22 / **66** | 4.1 | 2.8 |
| (để so) fight-1 AMV | 0.70s | 0.60s | 5 / 9 / 23 / 49 / 14 | 0.2 | — |
| (để so) fin1f3 cũ của mình | 0.52s | 0.40s | 9 / 38 / 15 / 29 / 9 | — | ~17 tiếng / 10s |

→ Trận đánh thật: shot TB 1.3–1.8s, ≥ 55% thời gian ở shot > 2s, shot < 0.6s chỉ 3–7% (điểm nhấn). Đòn vẫn NHANH (vung 1–3 khung) nhưng 1 shot chứa trọn
1 pha: lấy đà → ra đòn → khựng → phản ứng → giãn ra. Máy BÁM THEO người trong shot (jjk-todo-hanami #18 5.5s, #52 6.2s, #86 6.5s bám Todo chạy / leo rễ cây).
Sau phá huỷ: giữ yên nhìn hậu quả 2.5–4s, có thoại (gojo-toji #25–#30). Tiếng: nền nhạc liền, ~1–3 tiếng bật mạnh / 10s, khoảng LẶNG 0.3–0.7s ngay trước cú quyết định.
Luật soát tự động: chaos-battle-lab tools/x/film-lint.js (nhịp) + sfx-lint.js (🎚️ ≤ 9 tiếng / 10s, lớp '+').

# Số liệu nhịp (đếm bằng mắt từ bảng khung — máy dò chỗ cắt còn sai nhiều, xem đính chính trong từng phan-tich.md)

| loại cảnh | độ dài shot | nguồn |
|-----------|-------------|-------|
| cực cận lướt thân quái (lộ diện) | 2.5–2.9s | kaiju-a #1, kaiju-b #2 |
| toàn cảnh đọc tỉ lệ (đứng yên) | 2.0–2.9s | kaiju-a #2, kaiju-b #2 |
| cận mặt phản ứng | 0.25–0.5s | kaiju-a #3, kaiju-b #7 |
| người chạy tiền cảnh | 0.3s | kaiju-b #3 |
| tĩnh trước phá | 0.4s | kaiju-b #9 |
| khoảnh khắc phá | 1.0–1.9s | kaiju-b #8, #10 |
| hậu quả | 2.8s | kaiju-b #14 |
| shot đánh nhau | 0.2–0.9s (TB ~0.6s) | fight-1 A, C, G |
| combo xoay quanh | 0.1–0.2s / góc | fight-1 G |
| gồng chiêu | 1.9s | fight-1 A4 |
| kết ấn (mỗi bên) | 0.7s | fight-1 F2, F4 |
| đối mặt | 1.0–1.6s | fight-1 B |
| khoảng thở sau nổ lớn | 1.4–1.6s | fight-1 B1, D8 |
| đường hầm tốc độ | 0.8s | fight-1 C9 |
| nổ: góc chim → góc giun | 0.9–1.0s mỗi shot | fight-1 A24–A25 |
| COMBO đổi góc (dồn đòn) | 0.15–0.4s / góc, nối bằng 1 khung nhoè | fight-1 1:36.0–1:37.8 |
| khựng NHIỀU GÓC lúc va mạnh | 1–2 khung / góc trong hit-stop | fight-1 1:26.4–1:26.5, G |
| khung nhoè nối cảnh | 1 khung (~0.1s) | fight-1 1:22.4, 1:36.5, 1:36.9 |
| kính / mảnh vỡ che khung | 0.4–0.5s | fight-1 1:28.2–1:28.6 |
| trắng xoá nối cảnh | loé 0.1–0.2s + hiện dần 0.4s | fight-1 1:29.5–1:30.0 |

Khung đơn:
- Âm bản (impact): 1 khung (≈1/12s ở 12 hình/giây). fight-1: ~12 cái / 60s, gần nhau nhất 0.5s.
- Nền đen + chấm co lại trước nổ: 3 khung (0.3s). fight-1 A23.
- Trắng xoá sau tia lớn: 2–3 khung. fight-1 A20.
- Wipe màu / bóng lá: 0.2s. fight-1 A6, F1, F3.

Tổng: fight-1 ~100 shot / 60s · kaiju-b 14 shot / 17s · kaiju-a 3 shot / 5s.
