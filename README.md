# SafePing

SafePing là một PWA nhỏ dành cho người sống một mình. Chủ sở hữu check-in bằng PIN; bạn bè và người thân xem trạng thái qua một đường link công khai.

## 1. Cài đặt

```bash
npm install
```

Tạo file `.env` ở thư mục gốc:

```env
VITE_SAFEPING_API_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
VITE_OWNER_NAME=Yin Yin
VITE_SAFE_DAYS=3
VITE_GRACE_DAYS=1
```

Project tải về đã có URL API hiện tại làm giá trị dự phòng trong `src/services/api.js`, nhưng vẫn nên dùng `.env`.

## 2. Google Apps Script

1. Mở Google Sheet.
2. Chọn **Extensions → Apps Script**.
3. Thay nội dung `Code.gs` bằng file `apps-script/Code.gs`.
4. Đổi `const PIN = "1234"` thành PIN riêng.
5. Chọn **Deploy → Manage deployments**.
6. Sửa deployment hiện tại, chọn phiên bản mới và nhấn **Deploy**.
7. Quyền truy cập: **Anyone**.

Kiểm tra:

```text
.../exec?action=status
```

## 3. Chạy local

```bash
npm run dev
```

Mở URL Vite hiển thị.

- Trang chủ: `/#/`
- Trang người thân: `/#/family`

## 4. Build

```bash
npm run build
npm run preview
```

## 5. GitHub Pages

1. Tạo repository GitHub.
2. Push source lên repository.
3. Chạy `npm run build`.
4. Có thể deploy thư mục `dist` bằng GitHub Actions hoặc dịch vụ như Netlify/Vercel.

`vite.config.js` đã đặt `base: "./"` và ứng dụng dùng `HashRouter`, phù hợp cho GitHub Pages.

## 6. Cài trên điện thoại

Sau khi deploy bằng HTTPS:

- Android/Chrome: menu ⋮ → **Add to Home screen** hoặc **Install app**.
- iPhone/Safari: Share → **Add to Home Screen**.

## Quy tắc trạng thái mặc định

- Xanh: dưới 3 ngày.
- Vàng: từ 3 đến dưới 4 ngày.
- Đỏ: từ 4 ngày trở lên.

Thay đổi bằng `VITE_SAFE_DAYS` và `VITE_GRACE_DAYS`.

## Lưu ý an toàn

- Đừng dùng PIN ngân hàng hoặc mật khẩu quan trọng.
- Link trang người thân là công khai đối với người có link.
- Đây là công cụ hỗ trợ liên lạc, không phải dịch vụ cứu hộ hay hệ thống khẩn cấp.
