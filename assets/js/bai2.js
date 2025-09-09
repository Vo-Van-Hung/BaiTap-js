

function initBai2() {

    const btn = document.getElementById("btn-calulation");

    btn.onclick = function () {
        const soThuNhat = Number(document.getElementById("soThuNhat").value);
        const soThuHai = Number(document.getElementById("soThuHai").value);
        const soThuBa = Number(document.getElementById("soThuBa").value);
        const soThuTu = Number(document.getElementById("soThuTu").value);
        const soThuNam = Number(document.getElementById("soThuNam").value);

        const kq = document.getElementById("ketQua");

        let trungBinhNamSo = (soThuNhat + soThuHai + soThuBa + soThuTu + soThuNam) / 5;
        kq.innerHTML = "👉 " + trungBinhNamSo.toFixed(2);

    }
}


initBai2();
