
function initBai4() {
    const btn = document.getElementById("btn-calulation");
    const kq = document.getElementById("ketQua");

    btn.onclick = function() {
        const chieuDai = Number(document.getElementById("chieuDai").value);
        const chieuRong = Number(document.getElementById("chieuRong").value);

        let chuVi = (chieuDai + chieuRong)*2;
        let dienTich = chieuDai * chieuRong;

        kq.innerHTML = "👉 " + "Chu vi: " + chuVi + " Diện tích: " + dienTich;
    }
}

initBai4()