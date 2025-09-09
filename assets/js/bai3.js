

function initBai3() {
    const btn = document.getElementById("btn-calulation");
    const kq = document.getElementById("ketQua");

    btn.onclick = function () {
        const USD_VND = 23500;
        const soTienUSD = Number(document.getElementById("soTienUSD").value);
        let quyDoiTien = soTienUSD * USD_VND;
        const formatter = new Intl.NumberFormat('en-US', {
            // minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        kq.innerHTML = "👉 " + formatter.format(quyDoiTien) + " VND";
    }


}

initBai3();