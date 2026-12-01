# Thêm bài mới cho VietChannel

Bài viết nằm trong file **`articles.js`**. Chỉ sửa file này + thêm ảnh vào
thư mục `images/`, rồi chạy script sinh trang bài (bước 3). **Không sửa
`index.html` và `render.js`.**

## Thêm 1 bài (3 bước)

**1. Bỏ ảnh vào `images/`**
Đặt tên file không dấu, không khoảng trắng, ví dụ `da-nang-moi.webp`.
Ảnh nên dưới 200KB để trang tải nhanh.

**2. Mở `articles.js`, copy 1 khối `{ ... }` rồi dán xuống cuối danh sách,
đổi các trường theo mẫu:**

```js
{
  "id": "da-nang-moi",            // duy nhất, không dấu, không khoảng trắng
  "slug": "bai-da-nang-moi",      // "bai-" + id, đường dẫn của bài
  "title": "Tiêu đề bài viết",
  "category": "Văn hóa - Đời sống", // tên chuyên mục hiển thị
  "topic": "van-hoa-doi-song",     // mã chuyên mục (xem dưới)
  "region": "pho-ven-song",       // mã vùng (xem dưới)
  "regionLabel": "Phố ven sông",
  "place": "Đà Nẵng",             // địa danh hiển thị
  "date": "2026-12-01",           // năm-tháng-ngày
  "dateDisplay": "01/12/2026",    // ngày/tháng/năm
  "excerpt": "1-2 câu tóm tắt, hiện ở trang chủ.",
  "image": "images/da-nang-moi.webp",
  "caption": "Chú thích ảnh gốc, copy nguyên văn từ bài gốc (kèm '(Ảnh: ...)' nếu có).",
  "featured": false,              // true = bài nổi bật ở đầu trang (chỉ 1 bài)
  "body": [
    "Đoạn 1.",
    "Đoạn 2."
  ],
  "fieldNote": null,              // ghi chép hiện trường, không có thì để null
  "follow": null,                 // bài bối cảnh liên quan, không có thì để null
  // Mục "Bài viết cùng chuyên mục" ở cuối mỗi bài được tạo TỰ ĐỘNG:
  // cùng mã topic, trừ bài đang đọc, mới nhất trước, tối đa 4 bài.
  // Không cần điền "related" nữa (trường cũ, hiện không dùng).
  "sources": [
    { "name": "Tên báo", "url": "https://link-bai-goc" }
  ]
}
```

Mã `topic`: `nong-nghiep-moi-truong` (Nông nghiệp - Môi trường),
`khoa-hoc-cong-nghe` (Khoa học công nghệ), `giao-thong-ha-tang`
(Giao thông - Hạ tầng), `van-hoa-doi-song` (Văn hóa - Đời sống),
`kinh-te-xa-hoi` (Kinh tế - Xã hội), `doanh-nghiep-doanh-nhan`
(Doanh nghiệp, Doanh nhân), `goc-nhin` (Góc nhìn).

Mã `region`: `pho-ven-song` (Phố ven sông), `mien-nui` (Qua miền núi),
`mien-bien` (Ra phía biển).

Muốn có ghi chép hiện trường thì thay `fieldNote: null` bằng:

```js
"fieldNote": {
  "title": "Ghi chép từ hiện trường",
  "place": "Địa điểm",
  "body": ["Đoạn ghi chép."],
  "creditName": "Tên tác giả bài gốc",
  "creditUrl": "https://link-bai-goc"
}
```

**3. Sinh trang riêng cho bài + cập nhật sitemap:** mỗi bài có đường dẫn
riêng dạng `vietchannel.vn/bai/<id>.html` để Google lập chỉ mục. Chạy
script (cần Python 3, chạy trong thư mục chứa `articles.js`):

```
python3 generate-article-pages.py
```

Script sẽ tạo/cập nhật `bai/<id>.html` cho bài mới, `chuyen-muc/<topic>/index.html`
cho chuyên mục của bài (trang chuyên mục riêng, tự động liệt kê đúng các bài
thuộc mục), `article.css` (nếu chưa có) và `sitemap.xml`.

**4. Đưa lên GitHub:** gửi `articles.js` + ảnh mới + `bai/<id>.html` mới
+ `chuyen-muc/<topic>/index.html` mới + `sitemap.xml` cho Muse, hoặc commit
các file đó lên repo VietChannel, nhánh `main`. Trang tự cập nhật, không cần
sửa gì thêm. Mục "Bài viết cùng chuyên mục" ở cuối mỗi bài và danh sách trang
chuyên mục được sinh tự động từ cùng `topic`, không cần điền tay.

## Sửa / xóa bài

- **Sửa:** đổi thẳng các trường trong khối của bài đó.
- **Xóa:** xóa cả khối `{ ... }` của bài đó (nhớ xóa dấu `,` thừa).
- Sau khi sửa, mở lại trang kiểm tra: bài hiện ở trang chủ, bấm vào đọc
được, ảnh hiện đủ. Lỗi thường gặp: sai dấu `,` hoặc `"` trong file —
dán file vào trang kiểm tra JSON/JS là thấy ngay.
