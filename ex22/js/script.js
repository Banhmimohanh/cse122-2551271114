/* ===== Bài 22: Chuyển đổi giao diện Sáng / Tối ===== */

// Lấy nút gạt và dòng ghi chú trên trang
var nutGat = document.getElementById("congGat");
var ghiChu = document.getElementById("ghiChu");

// Cập nhật dòng ghi chú và trạng thái nút theo chế độ đang dùng
function capNhatGiaoDien() {
    if (document.body.classList.contains("toi")) {
        ghiChu.innerHTML = "Đây là giao diện minh hoạ cho chế độ Tối (đang bật).";
        nutGat.setAttribute("aria-pressed", "true");
    } else {
        ghiChu.innerHTML = "Đây là giao diện minh hoạ cho chế độ Sáng (đang bật).";
        nutGat.setAttribute("aria-pressed", "false");
    }
}

// Khi bấm nút gạt: thêm hoặc bớt class "toi" trên <body>
nutGat.addEventListener("click", function () {
    document.body.classList.toggle("toi");
    capNhatGiaoDien();
});

// Chạy một lần khi mở trang để ghi chú đúng với chế độ ban đầu (Sáng)
capNhatGiaoDien();
