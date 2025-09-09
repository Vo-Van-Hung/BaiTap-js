

document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll("nav button");
    const content = document.getElementById("content");

    // Hàm load HTML + JS tương ứng
    function loadPage(pageHtml) {
        fetch(`pages/${pageHtml}`)
            .then(response => {
                if (!response.ok) throw new Error("Không thể tải nội dung");
                return response.text();
            })
            .then(html => {
                // 1️⃣ Chèn HTML vào content
                content.innerHTML = html;

                // 2️⃣ Xóa các script động cũ
                document.querySelectorAll("script[data-dynamic]").forEach(s => s.remove());

                // 3️⃣ Tạo và thêm script mới dựa trên page
                const pageJs = pageHtml.replace(".html", ".js"); // bai1.html → bai1.js
                const script = document.createElement("script");
                // trước: script.src = `js/${pageJs}`;
                script.src = `assets/js/${pageJs}`;
                script.dataset.dynamic = true; // đánh dấu script động
                document.body.appendChild(script);
            })
            .catch(error => {
                content.innerHTML = `<p style="color:red;">${error.message}</p>`;
            });
    }

    // Load trang đầu tiên (bai1) khi tải trang
    loadPage("bai1.html");
    buttons[0].classList.add("bg-blue-500", "text-white");


    // Click vào nút để load các page khác
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const pageHtml = button.getAttribute("data-page");

            // ✅ Xóa active ở tất cả nút
            buttons.forEach(btn => btn.classList.remove("bg-blue-500", "text-white"));

            // ✅ Thêm active cho nút được click
            button.classList.add("bg-blue-500", "text-white");

            // Cập nhật hash
            window.location.hash = pageHtml;

            // Load page
            loadPage(pageHtml);
        });
    });
});
