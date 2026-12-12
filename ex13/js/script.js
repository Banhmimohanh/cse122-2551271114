/* Bài 13 — Đồng hồ số điện tử thời gian thực (setInterval) */
(function () {
  "use strict";

  var clock = document.getElementById("clock");
  var greeting = document.getElementById("greeting");
  var colons = document.querySelectorAll(".colon");

  var digits = {
    hourTens: document.getElementById("hour-tens"),
    hourOnes: document.getElementById("hour-ones"),
    minuteTens: document.getElementById("minute-tens"),
    minuteOnes: document.getElementById("minute-ones"),
    secondTens: document.getElementById("second-tens"),
    secondOnes: document.getElementById("second-ones")
  };

  var colonVisible = false;

  // Mỗi chữ số dùng một ảnh 00.gif ... 09.gif
  function digitImage(digit) {
    return "images/0" + digit + ".gif";
  }

  function setDigit(element, digit) {
    element.src = digitImage(digit);
  }

  function greetingFor(hour) {
    if (hour < 12) {
      return "Chào buổi sáng";
    }
    if (hour < 18) {
      return "Chào buổi chiều";
    }
    return "Chào buổi tối";
  }

  function capNhat() {
    var now = new Date();
    var hour = now.getHours();
    var minute = now.getMinutes();
    var second = now.getSeconds();

    // Tách hàng chục (Math.floor(n / 10)) và hàng đơn vị (n % 10)
    setDigit(digits.hourTens, Math.floor(hour / 10));
    setDigit(digits.hourOnes, hour % 10);
    setDigit(digits.minuteTens, Math.floor(minute / 10));
    setDigit(digits.minuteOnes, minute % 10);
    setDigit(digits.secondTens, Math.floor(second / 10));
    setDigit(digits.secondOnes, second % 10);

    // Hai dấu hai chấm nhấp nháy mỗi giây
    colonVisible = !colonVisible;
    for (var i = 0; i < colons.length; i++) {
      colons[i].classList.toggle("is-hidden", !colonVisible);
    }

    var hourText = (hour < 10 ? "0" : "") + hour;
    var minuteText = (minute < 10 ? "0" : "") + minute;
    var secondText = (second < 10 ? "0" : "") + second;
    clock.setAttribute(
      "aria-label",
      "Bây giờ là " + hourText + " giờ " + minuteText + " phút " + secondText + " giây"
    );

    greeting.textContent = greetingFor(hour);
  }

  capNhat();
  setInterval(capNhat, 1000);
})();
