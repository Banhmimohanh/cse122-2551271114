const formCongViec = document.getElementById("formCongViec");
const nhapViecEl = document.getElementById("nhapViec");
const danhSachEl = document.getElementById("danhSachViec");
const chanTrangEl = document.getElementById("chanTrang");

const danhSachViec = [
    { id: 1, ten: "Ôn tập kiến thức HTML5 và CSS3 cơ bản", done: true },
    { id: 2, ten: "Hoàn thành bài tập JavaScript DOM", done: false },
    { id: 3, ten: "Đẩy mã nguồn lên GitHub để nộp bài", done: false }
];

let nextId = 4;

function ketXuat() {
    danhSachEl.innerHTML = "";

    danhSachViec.forEach((viec) => {
        const li = document.createElement("li");
        if (viec.done) {
            li.classList.add("done");
        }
        li.dataset.id = String(viec.id);

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";
        oKiem.setAttribute("role", "checkbox");
        oKiem.setAttribute("aria-checked", String(viec.done));

        const ten = document.createElement("span");
        ten.className = "ten-viec";
        ten.textContent = viec.ten;

        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";

        li.append(oKiem, ten, nutXoa);
        danhSachEl.appendChild(li);
    });

    const chuaXong = danhSachViec.filter((v) => !v.done).length;
    chanTrangEl.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
}

formCongViec.addEventListener("submit", (event) => {
    event.preventDefault();
    const tenMoi = nhapViecEl.value.trim();
    if (!tenMoi) {
        nhapViecEl.focus();
        return;
    }

    danhSachViec.push({ id: nextId++, ten: tenMoi, done: false });
    nhapViecEl.value = "";
    nhapViecEl.focus();
    ketXuat();
});

danhSachEl.addEventListener("click", (event) => {
    const li = event.target.closest("li");
    if (!li) return;

    const id = Number(li.dataset.id);

    if (event.target.closest(".nut-xoa")) {
        const index = danhSachViec.findIndex((v) => v.id === id);
        if (index !== -1) {
            danhSachViec.splice(index, 1);
            ketXuat();
        }
        return;
    }

    const viec = danhSachViec.find((v) => v.id === id);
    if (viec) {
        viec.done = !viec.done;
        ketXuat();
    }
});

ketXuat();
