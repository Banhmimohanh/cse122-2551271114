var anhMau = document.getElementById("anh-mau");
var cacNut = document.querySelectorAll(".nut-hieu-ung");

var TIEN_TO = "hieu-ung-";

cacNut.forEach(function (nut) {
    nut.addEventListener("click", function () {
        var hieuUng = nut.dataset.hieuUng;

        // Xóa hiệu ứng cũ, gắn hiệu ứng mới cho ảnh.
        Array.prototype.slice.call(anhMau.classList).forEach(function (ten) {
            if (ten.indexOf(TIEN_TO) === 0) {
                anhMau.classList.remove(ten);
            }
        });
        anhMau.classList.add(TIEN_TO + hieuUng);

        // Chỉ nút đang chọn sáng màu xanh.
        cacNut.forEach(function (khac) {
            khac.classList.remove("active");
        });
        nut.classList.add("active");
    });
});
