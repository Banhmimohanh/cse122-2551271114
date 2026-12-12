// Danh sách 6 kỳ quan thiên nhiên Việt Nam
const kyQuan = [
  {
    ten: "Vịnh Hạ Long",
    hinh: "images/1-vinh-ha-long.jpg",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
  },
  {
    ten: "Hang Sơn Đoòng",
    hinh: "images/2-son-doong.jpg",
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
  },
  {
    ten: "Thác Bản Giốc",
    hinh: "images/3-thac-ban-gioc.jpg",
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
  },
  {
    ten: "Fansipan",
    hinh: "images/4-fansipan.jpg",
    moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
  },
  {
    ten: "Đồng bằng sông Cửu Long",
    hinh: "images/5-mekong.jpg",
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
  },
  {
    ten: "Động Phong Nha",
    hinh: "images/6-phong-nha.jpg",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
  }
];

const luoi = document.getElementById("luoi-ky-quan");

// Kết xuất giao diện thẻ từ mảng dữ liệu JavaScript
kyQuan.forEach((item, index) => {
  const the = document.createElement("article");
  the.className = "the";

  const hinh = document.createElement("img");
  hinh.src = item.hinh;
  hinh.alt = item.ten;
  hinh.loading = "lazy";

  const tieuDe = document.createElement("h2");
  tieuDe.textContent = `${index + 1}. ${item.ten}`;

  const moTa = document.createElement("p");
  moTa.textContent = item.moTa;

  the.append(hinh, tieuDe, moTa);
  luoi.appendChild(the);
});
