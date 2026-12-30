// Phục vụ trang tĩnh trong public/ và nhận phiếu đăng ký tại /api/dang-ky.
// Mỗi phiếu lưu thành một mục trong KV (tên mục đọc được ngay trên bảng điều khiển Cloudflare).
// Nếu đặt biến SHEET_URL (địa chỉ web app Google Apps Script), phiếu được chuyển thêm sang Google Sheets.
const json = (o, status = 200) => Response.json(o, { status, headers: { 'Cache-Control': 'no-store' } });
const sach = (v, n) => String(v ?? '').replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, n);

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname !== '/api/dang-ky') return env.ASSETS.fetch(req);
    if (req.method !== 'POST') return json({ ok: false }, 405);
    const origin = req.headers.get('Origin');
    if (origin && origin !== url.origin) return json({ ok: false }, 403);
    if (Number(req.headers.get('Content-Length') || 0) > 4000) return json({ ok: false }, 413);

    let d;
    try { d = await req.json(); } catch { return json({ ok: false }, 400); }
    if (!d || typeof d !== 'object') return json({ ok: false }, 400);
    if (d.website) return json({ ok: true }); // máy gửi rác điền vào ô ẩn

    const phieu = { ten: sach(d.ten, 80), sdt: sach(d.sdt, 12), nhuCau: sach(d.nhuCau, 60) };
    if (!phieu.ten || !/^0[0-9]{9,10}$/.test(phieu.sdt)) return json({ ok: false }, 400);

    if (env.GIOI_HAN) {
      const { success } = await env.GIOI_HAN.limit({ key: req.headers.get('CF-Connecting-IP') || 'khong-ro' });
      if (!success) return json({ ok: false }, 429);
    }

    const gio = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 19).replace('T', ' ');
    try {
      await env.KHACH.put(`${gio} | ${phieu.sdt} | ${phieu.ten} | ${crypto.randomUUID().slice(0, 4)}`, JSON.stringify({ thoiGian: gio, ...phieu }));
    } catch (e) {
      console.error('Lưu phiếu lỗi', e);
      return json({ ok: false }, 500);
    }
    if (env.SHEET_URL) {
      ctx.waitUntil(fetch(env.SHEET_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(phieu) })
        .then(async r => { const t = await r.text(); if (!r.ok || !t.includes('"ok":true')) console.error('Google Sheets từ chối', r.status); })
        .catch(e => console.error('Chuyển Google Sheets lỗi', e)));
    }
    return json({ ok: true });
  },
};
