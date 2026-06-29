# Đồng Hành Cùng Trẻ

Mỗi **câu hỏi = một độ tuổi** của trẻ, tăng dần: câu 1 → 5 tuổi, câu 2 → 6 tuổi, ... Mỗi tuổi **bốc ngẫu nhiên 1/10** tình huống. Hết 15 câu → xem điểm **Tình cảm** & **Lý trí**.

## Luồng chơi

| Câu | Tuổi | Tình huống |
|-----|------|------------|
| 1 | 5 tuổi | Ngẫu nhiên 1/10 |
| 2 | 6 tuổi | Ngẫu nhiên 1/10 |
| ... | +1/câu | ... |
| 15 | 19 tuổi | Ngẫu nhiên 1/10 |

> Muốn câu 15 là **20 tuổi**? Vào Admin → Cài đặt → đổi **Số câu mỗi lượt** thành **16**.

## Chạy local

```bash
npm install --strict-ssl=false
npm run dev
```

- Chơi: `/play`
- Admin: `/admin/login` (mật khẩu `admin123`)

## Admin

- Soạn **10 tình huống** cho mỗi tuổi (5–20)
- Mỗi lựa chọn: ± điểm Tình cảm & Lý trí

## Deploy GitHub Pages

### Vì sao màn hình trắng?

GitHub Pages **không chạy** file `.tsx` trực tiếp. Phải deploy **bản build** (folder `docs/` hoặc `dist/`), không phải `index.html` gốc có dòng `/src/main.tsx`.

### Cách 1 — Up thủ công (dễ nhất)

```bash
# Đổi Tam_ly_test1 thành đúng tên repo GitHub của bạn
npm run build:pages -- Tam_ly_test1
```

1. Up folder **`docs/`** lên repo (gồm `index.html`, `assets/`, `404.html`, `.nojekyll`)
2. **Settings → Pages → Source:** Deploy from a branch
3. **Branch:** `main` — **Folder:** `/docs` (không chọn `/root`!)
4. Đợi 1–2 phút, mở `https://TEN-GITHUB.github.io/TEN-REPO/`

### Cách 2 — GitHub Actions (tự động)

1. Up cả folder **`.github/workflows/`** lên repo
2. **Settings → Pages → Source:** **GitHub Actions**
3. Push code → tab **Actions** đợi ✓ xanh

Không cần up `docs/` hay `dist/` khi dùng Actions.

## Dữ liệu tình huống (JSON)

Dữ liệu nhập qua **Admin → Import JSON** chỉ lưu trong **localStorage trình duyệt** — không tự lên GitHub.

Để mọi người vào web đều thấy dữ liệu của bạn:

1. Đặt file JSON vào `public/data/dong-hanh-cung-tre.json`
2. Build lại: `npm run build:pages -- Tam_ly_test1`
3. Up folder `docs/` (hoặc push code) lên GitHub

Lần đầu vào web (chưa có localStorage), app tự tải file JSON trong `public/data/`.