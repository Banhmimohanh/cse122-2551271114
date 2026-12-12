const phepTinhEl = document.getElementById("phepTinh");
const ketQuaEl = document.getElementById("ketQua");
const banPhimEl = document.getElementById("banPhim");

const TOAN_TU = ["+", "−", "×", "÷", "%"];
let bieuThuc = "";
let vuaTinh = false;

function capNhatManHinh(giaTriKetQua) {
    phepTinhEl.textContent = bieuThuc || "0";
    if (giaTriKetQua !== undefined) {
        ketQuaEl.textContent = giaTriKetQua;
    }
}

function tachToken(chuoi) {
    const tokens = [];
    let i = 0;

    while (i < chuoi.length) {
        const ch = chuoi[i];
        if (ch === " ") {
            i++;
            continue;
        }
        if ((ch >= "0" && ch <= "9") || ch === ".") {
            let so = "";
            let daCoCham = false;
            while (i < chuoi.length && ((chuoi[i] >= "0" && chuoi[i] <= "9") || chuoi[i] === ".")) {
                if (chuoi[i] === ".") {
                    if (daCoCham) {
                        throw new Error("Số không hợp lệ");
                    }
                    daCoCham = true;
                }
                so += chuoi[i];
                i++;
            }
            if (so === ".") {
                throw new Error("Số không hợp lệ");
            }
            tokens.push({ type: "number", value: Number(so) });
            continue;
        }
        if (ch === "+" || ch === "−" || ch === "-" || ch === "×" || ch === "*" || ch === "÷" || ch === "/" || ch === "%") {
            const normalized = ch === "−" ? "-" : ch === "×" ? "*" : ch === "÷" ? "/" : ch;
            tokens.push({ type: "op", value: normalized });
            i++;
            continue;
        }
        if (ch === "(" || ch === ")") {
            tokens.push({ type: "paren", value: ch });
            i++;
            continue;
        }
        throw new Error("Ký tự không hợp lệ");
    }

    return tokens;
}

// Bộ phân tích biểu thức an toàn (không dùng eval)
function tinhBieuThuc(chuoi) {
    const tokens = tachToken(chuoi);
    if (tokens.length === 0) {
        return 0;
    }

    let pos = 0;

    function parseExpression() {
        let left = parseTerm();
        while (pos < tokens.length && tokens[pos].type === "op" && (tokens[pos].value === "+" || tokens[pos].value === "-")) {
            const op = tokens[pos++].value;
            const right = parseTerm();
            left = op === "+" ? left + right : left - right;
        }
        return left;
    }

    function parseTerm() {
        let left = parseFactor();
        while (pos < tokens.length && tokens[pos].type === "op" && (tokens[pos].value === "*" || tokens[pos].value === "/" || tokens[pos].value === "%")) {
            const op = tokens[pos++].value;
            const right = parseFactor();
            if (op === "*") {
                left = left * right;
            } else if (op === "/") {
                if (right === 0) {
                    throw new Error("Chia cho 0");
                }
                left = left / right;
            } else {
                if (right === 0) {
                    throw new Error("Chia cho 0");
                }
                left = left % right;
            }
        }
        return left;
    }

    function parseFactor() {
        if (pos >= tokens.length) {
            throw new Error("Thiếu toán hạng");
        }
        const token = tokens[pos];
        if (token.type === "op" && (token.value === "+" || token.value === "-")) {
            pos++;
            const val = parseFactor();
            return token.value === "-" ? -val : val;
        }
        if (token.type === "paren" && token.value === "(") {
            pos++;
            const val = parseExpression();
            if (pos >= tokens.length || tokens[pos].type !== "paren" || tokens[pos].value !== ")") {
                throw new Error("Thiếu dấu đóng ngoặc");
            }
            pos++;
            return val;
        }
        if (token.type === "number") {
            pos++;
            return token.value;
        }
        throw new Error("Biểu thức không hợp lệ");
    }

    const result = parseExpression();
    if (pos < tokens.length || !Number.isFinite(result)) {
        throw new Error("Biểu thức không hợp lệ");
    }

    return Math.round(result * 1e10) / 1e10;
}

function xuLyDauNgoac() {
    let mo = 0;
    let dong = 0;
    for (const ch of bieuThuc) {
        if (ch === "(") mo++;
        if (ch === ")") dong++;
    }
    const kyTuCuoi = bieuThuc.slice(-1);
    const coTheDong = mo > dong && kyTuCuoi !== "" && !TOAN_TU.includes(kyTuCuoi) && kyTuCuoi !== "(";

    if (coTheDong) {
        bieuThuc += ")";
    } else {
        if (kyTuCuoi !== "" && !TOAN_TU.includes(kyTuCuoi) && kyTuCuoi !== "(") {
            bieuThuc += "×";
        }
        bieuThuc += "(";
    }
    vuaTinh = false;
    capNhatManHinh();
}

function chenGiaTri(giaTri) {
    if (vuaTinh) {
        if (TOAN_TU.includes(giaTri)) {
            vuaTinh = false;
        } else {
            bieuThuc = "";
            vuaTinh = false;
        }
    }

    const kyTuCuoi = bieuThuc.slice(-1);

    if (TOAN_TU.includes(giaTri)) {
        if (bieuThuc === "") {
            if (giaTri === "−") {
                bieuThuc = "−";
            }
        } else if (TOAN_TU.includes(kyTuCuoi)) {
            bieuThuc = bieuThuc.slice(0, -1) + giaTri;
        } else if (kyTuCuoi !== "(") {
            bieuThuc += giaTri;
        }
        capNhatManHinh();
        return;
    }

    if (giaTri === ".") {
        const phanCuoi = bieuThuc.split(/[+−×÷%()]/).pop();
        if (phanCuoi.includes(".")) {
            return;
        }
        if (phanCuoi === "") {
            bieuThuc += kyTuCuoi === ")" ? "×0." : "0.";
        } else {
            bieuThuc += ".";
        }
        capNhatManHinh();
        return;
    }

    if (kyTuCuoi === ")") {
        bieuThuc += "×" + giaTri;
    } else {
        bieuThuc += giaTri;
    }
    capNhatManHinh();
}

function xoaManHinh() {
    bieuThuc = "";
    vuaTinh = false;
    capNhatManHinh("0");
}

function thucHienTinh() {
    if (!bieuThuc) {
        capNhatManHinh("0");
        return;
    }
    try {
        const ketQua = tinhBieuThuc(bieuThuc);
        phepTinhEl.textContent = bieuThuc;
        ketQuaEl.textContent = String(ketQua);
        bieuThuc = String(ketQua);
        vuaTinh = true;
    } catch (err) {
        phepTinhEl.textContent = bieuThuc;
        ketQuaEl.textContent = "Lỗi";
        vuaTinh = true;
    }
}

banPhimEl.addEventListener("click", (event) => {
    const nut = event.target.closest("button");
    if (!nut) return;

    const action = nut.dataset.action;
    if (action === "clear") {
        xoaManHinh();
    } else if (action === "paren") {
        xuLyDauNgoac();
    } else if (action === "equal") {
        thucHienTinh();
    } else if (nut.dataset.value !== undefined) {
        chenGiaTri(nut.dataset.value);
    }
});

document.addEventListener("keydown", (event) => {
    const key = event.key;
    if ((key >= "0" && key <= "9") || key === ".") {
        chenGiaTri(key);
    } else if (key === "+") {
        chenGiaTri("+");
    } else if (key === "-") {
        chenGiaTri("−");
    } else if (key === "*") {
        chenGiaTri("×");
    } else if (key === "/") {
        event.preventDefault();
        chenGiaTri("÷");
    } else if (key === "%") {
        chenGiaTri("%");
    } else if (key === "(" || key === ")") {
        if (vuaTinh) {
            bieuThuc = "";
            vuaTinh = false;
        }
        bieuThuc += key;
        capNhatManHinh();
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        thucHienTinh();
    } else if (key === "Backspace") {
        if (vuaTinh) {
            xoaManHinh();
        } else {
            bieuThuc = bieuThuc.slice(0, -1);
            capNhatManHinh();
        }
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        xoaManHinh();
    }
});
