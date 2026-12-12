var formLich = document.getElementById("form-lich");
var oNgay = document.getElementById("ngay");
var oThang = document.getElementById("thang");
var oNam = document.getElementById("nam");
var thongBao = document.getElementById("thong-bao");

var dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

// In bốn dòng của tờ lịch bloc.
function hienThiLich(ngayChon) {
    var thu = dinhDangThu.format(ngayChon);

    document.getElementById("nam-lich").textContent = ngayChon.getFullYear();
    document.getElementById("thang-lich").textContent = "Tháng " + (ngayChon.getMonth() + 1);
    document.getElementById("ngay-lich").textContent = ngayChon.getDate();
    document.getElementById("thu-lich").textContent = thu.charAt(0).toUpperCase() + thu.slice(1);
}

// Lời chào theo giờ thực tế của máy tính.
function hienThiLoiChao() {
    var gio = new Date().getHours();
    var loiChao;

    if (gio < 12) {
        loiChao = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChao = "Chào buổi chiều!";
    } else {
        loiChao = "Chào buổi tối!";
    }

    document.getElementById("loi-chao").textContent = loiChao;
}

function baoLoi(noiDung) {
    thongBao.textContent = noiDung;
    thongBao.hidden = false;
}

formLich.addEventListener("submit", function (event) {
    event.preventDefault();

    var ngay = Number(oNgay.value);
    var thang = Number(oThang.value);
    var nam = Number(oNam.value);

    if (!Number.isInteger(ngay) || !Number.isInteger(thang) || !Number.isInteger(nam)) {
        baoLoi("Vui lòng nhập đủ Ngày, Tháng, Năm bằng số.");
        return;
    }

    if (ngay < 1 || ngay > 31 || thang < 1 || thang > 12 || nam < 1 || nam > 9999) {
        baoLoi("Ngày phải từ 1 đến 31, tháng từ 1 đến 12, năm từ 1 đến 9999.");
        return;
    }

    var ngayChon = new Date(nam, thang - 1, ngay);

    // new Date tự nhảy sang tháng sau khi ngày vượt quá số ngày của tháng.
    if (ngayChon.getMonth() !== thang - 1) {
        baoLoi("Tháng " + thang + " năm " + nam + " không có ngày " + ngay + ".");
        return;
    }

    thongBao.hidden = true;
    hienThiLich(ngayChon);
});

// Khởi động: lấy ngày hôm nay và lời chào hiện tại.
function khoiDong() {
    var homNay = new Date();

    oNgay.value = homNay.getDate();
    oThang.value = homNay.getMonth() + 1;
    oNam.value = homNay.getFullYear();

    hienThiLich(homNay);
    hienThiLoiChao();
}

khoiDong();
