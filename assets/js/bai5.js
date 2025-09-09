
function initBai5() {
    const btn = document.getElementById("btn-calulation");
    const kq = document.getElementById("ketQua");

    btn.onclick = function() {
        const nhapSo = Number(document.getElementById("nhapSo").value);

        let x = Math.floor(nhapSo / 10);
        let y = nhapSo % 10;
        
        let tong =  x + y;

        kq.innerHTML = "👉  " + tong;
    }

}

initBai5();