# ex02 – Tour “Hành trình Trung Hoa”

Trang quảng cáo tĩnh cho tour Trung Hoa: ảnh Vạn Lý Trường Thành nổi bên phải, tiêu đề trích dẫn
“Bất đáo Trường Thành phi hảo hán” và ba đoạn giới thiệu điểm đến (Bắc Kinh, Thượng Hải, Hàng Châu).

## Cấu trúc thư mục

```text
ex02/
├── index.html        # Nội dung trang
├── README.md         # Tài liệu bài này
├── css/
│   └── style.css     # Bảng màu, bố cục banner, ảnh nổi và giao diện tối
└── images/
    └── greatwall.jpg # Ảnh Vạn Lý Trường Thành (166 × 219 px)
```

## Cách chạy

1. Tải kho mã nguồn:
   - **ZIP:** **Code → Download ZIP** trên GitHub rồi giải nén.
   - **Git:** `git clone https://github.com/Banhmimohanh/cse122-2551271114.git`
2. Giữ nguyên thư mục `ex02` để trang tìm đúng `css/style.css` và `images/greatwall.jpg`.
3. Mở [`index.html`](./index.html) bằng trình duyệt. Không cần cài thư viện, npm hay máy chủ.

## Ghi chú kỹ thuật

- Toàn bộ màu dùng chung khai báo một lần trong `:root` bằng biến CSS.
- Ảnh có sẵn `width`/`height` gốc để giữ tỉ lệ và hạn chế nhảy bố cục khi tải trang;
  CSS đặt `width: 260px` kèm `height: auto` nên ảnh vẫn co giãn theo khung.
- Dưới 600 px ảnh bỏ nổi và căn giữa; `prefers-color-scheme: dark` chuyển sang nền tối
  cho người dùng đã bật chế độ tối ở hệ điều hành.

## Liên hệ

- Chủ kho mã nguồn: [Banhmimohanh](https://github.com/Banhmimohanh).
- Báo lỗi tại [GitHub Issues](https://github.com/Banhmimohanh/cse122-2551271114/issues),
  ghi rõ bài `ex02` và trình duyệt đang dùng.
