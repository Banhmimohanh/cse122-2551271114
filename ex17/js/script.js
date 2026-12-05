/* ===== Bài 17: Kiểm tra dữ liệu biểu mẫu (Form Validation) ===== */

// Lấy các phần tử cần dùng trên trang
var form = document.getElementById("formDangKy");

var hoTen = document.getElementById("hoTen");
var email = document.getElementById("email");
var matKhau = document.getElementById("matKhau");
var xacNhan = document.getElementById("xacNhan");

var thongBaoHoTen = document.getElementById("thongBaoHoTen");
var thongBaoEmail = document.getElementById("thongBaoEmail");
var thongBaoMatKhau = document.getElementById("thongBaoMatKhau");
var thongBaoXacNhan = document.getElementById("thongBaoXacNhan");
var thongBaoChung = document.getElementById("thongBaoChung");

// Hàm dùng chung: đổi màu ô nhập và ghi thông báo dưới ô nhập
// hopLe = true  -> viền xanh, chữ "Hợp lệ."
// hopLe = false -> viền đỏ, chữ "Lý do cụ thể"
function hienThiKetQua(oNhap, oThongBao, hopLe, lyDo) {
    if (hopLe === true) {
        oNhap.className = "ok";
        oThongBao.className = "thong-bao ok";
        oThongBao.innerHTML = "&#10003; Hợp lệ.";
    } else {
        oNhap.className = "loi";
        oThongBao.className = "thong-bao loi";
        oThongBao.innerHTML = "&#10007; " + lyDo;
    }
}

// 1. Kiểm tra Họ và tên: không được trống, ít nhất 2 ký tự
function kiemTraHoTen() {
    var giaTri = hoTen.value.trim();

    if (giaTri === "") {
        hienThiKetQua(hoTen, thongBaoHoTen, false, "Họ và tên không được để trống.");
        return false;
    }

    if (giaTri.length < 2) {
        hienThiKetQua(hoTen, thongBaoHoTen, false, "Họ và tên phải có ít nhất 2 ký tự.");
        return false;
    }

    hienThiKetQua(hoTen, thongBaoHoTen, true, "");
    return true;
}

// 2. Kiểm tra Email: có đúng một dấu @, có tên đăng nhập và tên miền có dấu chấm
function kiemTraEmail() {
    var giaTri = email.value.trim();

    if (giaTri === "") {
        hienThiKetQua(email, thongBaoEmail, false, "Email không được để trống.");
        return false;
    }

    if (giaTri.indexOf(" ") !== -1) {
        hienThiKetQua(email, thongBaoEmail, false, "Email không được chứa dấu cách.");
        return false;
    }

    var viTriA = giaTri.indexOf("@");
    if (viTriA === -1) {
        hienThiKetQua(email, thongBaoEmail, false, "Email không hợp lệ (thiếu dấu @).");
        return false;
    }

    if (giaTri.indexOf("@", viTriA + 1) !== -1) {
        hienThiKetQua(email, thongBaoEmail, false, "Email không hợp lệ (có nhiều hơn một dấu @).");
        return false;
    }

    var tenDangNhap = giaTri.substring(0, viTriA);
    var tenMien = giaTri.substring(viTriA + 1);

    if (tenDangNhap === "") {
        hienThiKetQua(email, thongBaoEmail, false, "Email không hợp lệ (thiếu tên đăng nhập).");
        return false;
    }

    // Ví dụ "an.v@" thì tenMien rỗng, hoặc không có dấu chấm nào
    if (tenMien === "" || tenMien.indexOf(".") === -1) {
        hienThiKetQua(email, thongBaoEmail, false, "Email không hợp lệ (thiếu tên miền).");
        return false;
    }

    // Tên miền không được bắt đầu hoặc kết thúc bằng dấu chấm
    if (tenMien.indexOf(".") === 0 || tenMien.lastIndexOf(".") === tenMien.length - 1) {
        hienThiKetQua(email, thongBaoEmail, false, "Email không hợp lệ (tên miền sai).");
        return false;
    }

    hienThiKetQua(email, thongBaoEmail, true, "");
    return true;
}

// 3. Kiểm tra Mật khẩu: không được trống, ít nhất 6 ký tự
function kiemTraMatKhau() {
    var giaTri = matKhau.value;

    if (giaTri === "") {
        hienThiKetQua(matKhau, thongBaoMatKhau, false, "Mật khẩu không được để trống.");
        return false;
    }

    if (giaTri.length < 6) {
        hienThiKetQua(matKhau, thongBaoMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự.");
        return false;
    }

    hienThiKetQua(matKhau, thongBaoMatKhau, true, "");
    return true;
}

// 4. Kiểm tra Xác nhận mật khẩu: không được trống và phải khớp mật khẩu
function kiemTraXacNhan() {
    var giaTri = xacNhan.value;

    if (giaTri === "") {
        hienThiKetQua(xacNhan, thongBaoXacNhan, false, "Vui lòng nhập lại mật khẩu.");
        return false;
    }

    if (giaTri !== matKhau.value) {
        hienThiKetQua(xacNhan, thongBaoXacNhan, false, "Mật khẩu nhập lại không khớp.");
        return false;
    }

    hienThiKetQua(xacNhan, thongBaoXacNhan, true, "");
    return true;
}

// Xoá thông báo chung khi người dùng sửa dữ liệu
function xoaThongBaoChung() {
    thongBaoChung.innerHTML = "";
    thongBaoChung.className = "thong-bao-chung";
}

// Khi bấm nút Đăng ký: kiểm tra cả 4 ô, chỉ gửi khi tất cả hợp lệ
form.addEventListener("submit", function (event) {
    event.preventDefault(); // chặn gửi biểu mẫu để kiểm tra trước

    var okHoTen = kiemTraHoTen();
    var okEmail = kiemTraEmail();
    var okMatKhau = kiemTraMatKhau();
    var okXacNhan = kiemTraXacNhan();

    if (okHoTen && okEmail && okMatKhau && okXacNhan) {
        thongBaoChung.className = "thong-bao-chung ok";
        thongBaoChung.innerHTML = "&#10003; Đăng ký thành công!";
    } else {
        thongBaoChung.className = "thong-bao-chung loi";
        thongBaoChung.innerHTML = "&#10007; Vui lòng sửa các ô báo lỗi ở trên.";
    }
});

// Kiểm tra lại ngay khi người dùng gõ vào ô nhập (sự kiện input)
hoTen.addEventListener("input", function () {
    xoaThongBaoChung();
    kiemTraHoTen();
});

email.addEventListener("input", function () {
    xoaThongBaoChung();
    kiemTraEmail();
});

matKhau.addEventListener("input", function () {
    xoaThongBaoChung();
    kiemTraMatKhau();

    // Nếu ô xác nhận đã có dữ liệu thì kiểm tra lại luôn
    if (xacNhan.value !== "") {
        kiemTraXacNhan();
    }
});

xacNhan.addEventListener("input", function () {
    xoaThongBaoChung();
    kiemTraXacNhan();
});
