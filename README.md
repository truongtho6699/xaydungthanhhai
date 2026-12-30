# Xây dựng Thanh Hải

Trang giới thiệu Khu dân cư Thanh Hải, chạy trên Cloudflare Workers.

- `public/index.html`: nội dung trang. `public/trang.js`: thông số ba vị trí và phiếu đăng ký.
- `src/worker.js`: nhận phiếu tại `/api/dang-ky`, lưu vào KV `KHACH`.
- `google-sheets.gs`: tùy chọn, nhận thêm phiếu vào Google Sheets và gửi email. Triển khai thành web app rồi đặt biến `SHEET_URL` cho Worker.

Đẩy mã lên nhánh `main` thì Cloudflare tự chạy `npx wrangler deploy`. Chạy thử trên máy: `npx wrangler dev`.

## Ảnh đầu trang

- `dau-trang-pho.webp`: Bernd Dittrich, Unsplash (unsplash.com/photos/rHRXcdWuEi4), chụp tại Hà Nội.
- `dau-trang-ninh-binh.webp`: Jacob Pretorius, Unsplash (unsplash.com/photos/MHg5jvDg8C0).
- Hiệu ứng nằm trong `public/hieu-ung.js`.
