/* ===== Bài 26: Kiểm tra và xác nhận form đăng ký CLB ===== */

// Lấy các phần tử cần dùng trên trang
var form = document.getElementById("formDangKy");
var hoTen = document.getElementById("hoTen");
var maSinhVien = document.getElementById("maSinhVien");
var email = document.getElementById("email");
var lop = document.getElementById("lop");
var camKet = document.getElementById("camKet");
var thongBao = document.getElementById("thongBao");

// Lấy kỹ năng đang được chọn trong nhóm nút chọn đơn
function layKyNang() {
    var danhSach = document.getElementsByName("kyNang");
    var i;

    for (i = 0; i < danhSach.length; i++) {
        if (danhSach[i].checked === true) {
            return danhSach[i].value;
        }
    }

    return "";
}

// Xoá thông báo cũ và dấu báo lỗi trên tất cả các ô
function xoaTrangThai() {
    thongBao.innerHTML = "";

    hoTen.className = "form-control";
    maSinhVien.className = "form-control";
    email.className = "form-control";
    lop.className = "form-select";
}

// Đánh dấu ô bị thiếu hoặc sai dữ liệu (viền đỏ của Bootstrap)
function danhDauLoi(oNhap) {
    if (oNhap === lop) {
        oNhap.className = "form-select is-invalid";
    } else {
        oNhap.className = "form-control is-invalid";
    }
}

// Kiểm tra email có dấu @ và có tên miền sau dấu chấm
function emailHopLe(giaTri) {
    var viTriA = giaTri.indexOf("@");

    if (viTriA === -1) {
        return false;
    }

    var tenMien = giaTri.substring(viTriA + 1);

    if (tenMien === "" || tenMien.indexOf(".") === -1) {
        return false;
    }

    return true;
}

// Kiểm tra toàn bộ biểu mẫu, trả về true nếu hợp lệ
function kiemTraForm() {
    var hopLe = true;

    xoaTrangThai();

    // 1. Họ và tên không được để trống
    if (hoTen.value.trim() === "") {
        danhDauLoi(hoTen);
        hopLe = false;
    }

    // 2. Mã sinh viên không được để trống
    if (maSinhVien.value.trim() === "") {
        danhDauLoi(maSinhVien);
        hopLe = false;
    }

    // 3. Email không được để trống và phải đúng dạng
    if (email.value.trim() === "" || emailHopLe(email.value.trim()) === false) {
        danhDauLoi(email);
        hopLe = false;
    }

    // 4. Phải chọn lớp
    if (lop.value === "") {
        danhDauLoi(lop);
        hopLe = false;
    }

    return hopLe;
}

// Khi bấm "Đăng ký ngay"
form.addEventListener("submit", function (event) {
    event.preventDefault(); // chặn gửi biểu mẫu để kiểm tra trước

    if (kiemTraForm() === false) {
        // Có ô sai: không hiển thị thông báo thành công
        return;
    }

    var noiDung = "";

    noiDung += "<strong>Đăng ký thành công!</strong><br>";
    noiDung += "Họ và tên: " + hoTen.value.trim() + "<br>";
    noiDung += "Mã sinh viên: " + maSinhVien.value.trim() + "<br>";
    noiDung += "Email: " + email.value.trim() + "<br>";
    noiDung += "Lớp: " + lop.value + "<br>";
    noiDung += "Kỹ năng yêu thích: " + layKyNang() + "<br>";

    if (camKet.checked === true) {
        noiDung += "Cam kết: Đã đồng ý tham gia đầy đủ các buổi sinh hoạt CLB.";
    } else {
        noiDung += "Cam kết: Chưa đánh dấu ô cam kết.";
    }

    thongBao.innerHTML = '<div class="alert alert-success mb-0">' + noiDung + "</div>";
});

// Khi bấm "Nhập lại": xoá luôn thông báo và dấu báo lỗi
form.addEventListener("reset", function () {
    xoaTrangThai();
});
