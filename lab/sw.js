// 🎞️ Phát phim ĐÃ TẢI SẴN từ bộ nhớ trình duyệt (anh 01/12 "phim trên lab tải sẵn, xem đỡ lag") — chỉ cho đường /r2/phim/.
//   Trang bấm "tải sẵn" → caches.open('lab-phim').add(url). Video xin từng đoạn (Range) → cắt đúng đoạn từ bản đã lưu, trả 206 → tua mượt, mất mạng vẫn xem.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (u.origin !== location.origin || !u.pathname.startsWith('/r2/phim/')) return;
  e.respondWith((async () => {
    const c = await caches.open('lab-phim'), hit = await c.match(u.pathname); if (!hit) return fetch(e.request);
    const rg = e.request.headers.get('range'); if (!rg) return hit;
    const b = await hit.blob(), m = rg.match(/bytes=(\d*)-(\d*)/), size = b.size;
    let a = m[1] ? +m[1] : size - +m[2], z = m[1] && m[2] ? +m[2] : size - 1; z = Math.min(z, size - 1);
    return new Response(b.slice(a, z + 1), { status: 206, headers: { 'content-type': 'video/mp4', 'content-range': `bytes ${a}-${z}/${size}`, 'content-length': String(z - a + 1), 'accept-ranges': 'bytes' } });
  })());
});
