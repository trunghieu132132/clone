# Thiệp cưới — Bách Hợp & Hải Anh

Bản clone tĩnh (HTML / CSS / JS thuần, không build step, không dependency) của
thiệp cưới tại https://ngaychungdoi.com/w/ybs977svbkp7.

**Live:** https://thiep-cuoi-bach-hop-hai-anh.vlkh00volam100.workers.dev
**Repo:** https://github.com/trunghieu132132/clone

## Chạy project

Cần chạy qua **HTTP server** (không mở trực tiếp file `index.html`), vì ảnh,
font và nhạc được tải bằng đường dẫn tương đối.

```bash
cd clone

# Cách 1 — Python (có sẵn trên macOS/Linux)
python3 -m http.server 8000

# Cách 2 — Node.js
npx serve -l 8000

# Cách 3 — PHP
php -S localhost:8000
```

Mở http://localhost:8000 — dừng server bằng `Ctrl + C`.

## Cấu trúc

```
index.html          markup trang, toolbar, các modal
styles.css          toàn bộ style + @font-face + animation
app.js              render engine + tương tác
assets/
  data.js           dữ liệu layout 90 node (toạ độ, font, màu, hiệu ứng)
  img/              ảnh cưới, mask, texture giấy, QR ngân hàng
  fonts/            7 font gốc (Clodia, SVN Gilroy, Helvetica Now, ...)
  audio/bgm.mp3     nhạc nền
```

`window.CARD` trong `assets/data.js` là cây node gốc của canvas (giải nén từ
payload công khai của trang). `app.js` đọc dữ liệu này và render bằng DOM
thường, scale theo bề rộng màn hình — toạ độ/cỡ chữ giữ nguyên như bản gốc
(canvas 430px).

## Nội dung cần sửa

| Muốn đổi | Sửa ở |
|---|---|
| Tên cô dâu/chú rể, ngày, giờ | `assets/data.js` (chuỗi text trong `nodes`) |
| Lời chúc mẫu | `FAKE_COMMENTS` trong `app.js` |
| Ảnh QR chuyển khoản | thay `assets/img/bank-qr.jpg` (giữ nguyên tên file) |
| Nhạc nền | thay `assets/audio/bgm.mp3` (giữ nguyên tên file) |

## Tính năng

- **Mở thiệp**: cửa trượt 2 cánh + con dấu sáp tự mở sau khi vào trang
  (`openOnTap: false` như bản gốc). Nhạc tự phát; nếu trình duyệt chặn
  autoplay thì phát ở lần chạm đầu tiên.
- **Auto scroll**: mặc định đứng yên. Bấm nút ▶ (góc trên trái) mới cuộn
  60px/s. Cuộn chuột / vuốt / phím mũi tên sẽ hủy cuộn tự động và trả lại nút ▶.
- **Lời chúc trôi**: bong bóng trôi từ dưới lên, mờ dần ở đỉnh rồi tái sinh.
  Dữ liệu mẫu, chưa lưu DB.
- **Hộp quà**: ảnh QR HDBank (Vũ Ngọc Thảo — 0345528686) + nút sao chép STK.
- **RSVP / lưu bút**: modal có validate, chỉ hiện toast (chưa lưu DB).
- **Desktop**: widget QR góc phải dưới, tự ẩn dưới 1000px.
- Không có watermark "Made with Ngày Chung Đôi".

## Ghi chú

Layout lấy từ payload canvas công khai của trang (`payload.canvasData.pageData`,
giải nén LZ-UTF8), sau đó render lại bằng DOM thường thay vì React.

## Deploy

Đang chạy trên Cloudflare Workers (static assets, cấu hình ở `wrangler.jsonc`):

```bash
npx wrangler deploy
```
