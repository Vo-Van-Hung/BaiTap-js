

function initBai1() {
    const btn = document.getElementById("btn-calulation");


    btn.onclick = function () {
        const luongMotNgay = document.getElementById("luongMotNgay").value;
        const soNgayLam = document.getElementById("soNgayLam").value;
        const kq = document.getElementById("ketQua");
        let luong = luongMotNgay * soNgayLam;
        kq.innerHTML = "👉 " + luong.toLocaleString('vi-VN') + " VND";
    }
}

initBai1();

