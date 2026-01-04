/* =========================
   CATEGORY INLINE - FIX
========================= */

function getCategories() {
    let cats = JSON.parse(localStorage.getItem("categoriesData"));

    // 🔥 ÉP TẠO DANH MỤC MẶC ĐỊNH
    if (!Array.isArray(cats) || cats.length === 0) {
        cats = ["LapTop", "PC", "Phụ kiện"];
        localStorage.setItem("categoriesData", JSON.stringify(cats));
    }

    return cats;
}

function renderCategorySelect(selected = "") {
    const select = document.getElementById("new-category");
    if (!select) return;

    const cats = getCategories();
    select.innerHTML = "";

    cats.forEach(c => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        if (c === selected) opt.selected = true;
        select.appendChild(opt);
    });
}




document.addEventListener("DOMContentLoaded", () => {
    /* =========================
   ADD NEW CATEGORY (GLOBAL)
========================= */

const btnAddCategory = document.getElementById("btn-add-category");
const inputNewCategory = document.getElementById("new-category-input");

if (btnAddCategory) {
    btnAddCategory.addEventListener("click", () => {
        const newCat = inputNewCategory.value.trim();

        if (!newCat) {
            alert("Vui lòng nhập tên danh mục!");
            return;
        }

        let cats = getCategories();

        if (cats.some(c => c.toLowerCase() === newCat.toLowerCase())) {
            alert("Danh mục đã tồn tại!");
            return;
        }

        cats.push(newCat);
        localStorage.setItem("categoriesData", JSON.stringify(cats));

        renderCategorySelect(newCat);
        inputNewCategory.value = "";

        alert("Đã thêm danh mục mới!");
    });
}


    /* ============================================================
       0. HÀM TIỆN ÍCH
    ============================================================ */

    const formatVND = (n) => Number(n).toLocaleString("vi-VN") + " đ";
    let currentImageBase64 = "";

    /* ============================================================
       1. LOAD / SAVE LOCALSTORAGE
    ============================================================ */

    let products = JSON.parse(localStorage.getItem("productsData")) || [];

    // Nếu chưa có sản phẩm → tạo sản phẩm mẫu
    if (products.length === 0) {
        products = [
            {
                id: "sp-demo",
                name: "Laptop Dell XPS 13",
                brand: "Dell",
                category: "LapTop",
                specs: "Core i7 – 16GB RAM – 512GB SSD",
                price: 28990000,
                images: "images/laptop-dell.svg",
                sale: true,
                discount: 10,
                stock: 10
            }
        ];
        saveProducts();
    }

    function saveProducts() {
        localStorage.setItem("productsData", JSON.stringify(products));
        showProduct();
        renderOverview();
    }

    function loadUsers() {
    const users = JSON.parse(localStorage.getItem("users_admin") || "[]");
    const table = document.getElementById("show-user");

    table.innerHTML = users.map((u, i) => `
        <tr>
            <td>${i + 1}</td>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>${u.joined}</td>
            <td>${u.status}</td>
        </tr>
    `).join("");
}



    /* ============================================================
       2. XỬ LÝ ẢNH — AUTO RESIZE
    ============================================================ */

    const fileInput = document.getElementById("new-image-file");
    const previewBox = document.getElementById("preview-box");
    const previewImg = document.getElementById("preview-img");

    if (fileInput) {
        fileInput.addEventListener("change", e => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = ev => {
                const img = new Image();
                img.src = ev.target.result;
                img.onload = () => {
                    const canvas = document.createElement("canvas");
                    const ctx = canvas.getContext("2d");

                    const W = 300;
                    const scale = W / img.width;

                    canvas.width = W;
                    canvas.height = img.height * scale;

                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                    currentImageBase64 = canvas.toDataURL("image/jpeg", 0.9);
                    previewImg.src = currentImageBase64;
                    previewBox.style.display = "block";
                };
            };

            reader.readAsDataURL(file);
        });
    }


    /* ============================================================
       3. HIỂN THỊ DANH SÁCH SẢN PHẨM
    ============================================================ */

    function showProduct() {
        const box = document.getElementById("show-product");
        if (!box) return;

        let html = `
        <table class="table table-hover align-middle">
            <thead class="table-light">
                <tr>
                    <th>STT</th>
                    <th>Ảnh</th>
                    <th>Tên</th>
                    <th>Danh mục</th>
                    <th>Giá</th>
                    <th>Tồn Kho</th>
                    <th class="text-end">Hành động</th>
                </tr>
            </thead>
            <tbody>
        `;

        products.forEach((p, i) => {
            html += `
            <tr>
                <td>${i + 1}</td>
                <td><img src="${p.image}" style="width:50px;height:50px;object-fit:cover;border-radius:6px"></td>
                <td>${p.name}</td>
                <td>${p.category}</td>
                <td>${formatVND(p.price)}</td>
                <td>${p.stock > 0 
                ? `<span class="text-success fw-bold">${p.stock}</span>` 
                : `<span class="text-danger fw-bold">Hết hàng</span>`}
                    </td>

                <td class="text-end">
                    <button class="btn btn-sm btn-outline-primary" onclick="editProduct('${p.id}')">Sửa</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteProduct('${p.id}')">Xóa</button>
                </td>
            </tr>
            `;
        });

        html += "</tbody></table>";
        box.innerHTML = html;

        document.getElementById("amount-product").textContent = products.length;
    }


    /* ============================================================
       4. XÓA & SỬA
    ============================================================ */

    window.deleteProduct = (id) => {
        if (confirm("Bạn chắc chắn muốn xóa sản phẩm?")) {
            products = products.filter(p => p.id !== id);
            saveProducts();
        }
    };

    window.editProduct = (id) => {
        const p = products.find(x => x.id === id);
        if (!p) return;

        document.getElementById("edit-product-id").value = p.id;
        document.getElementById("new-featured").checked = p.featured || false;
        document.getElementById("new-name").value = p.name;
        document.getElementById("new-brand").value = p.brand;
        document.getElementById("new-specs").value = p.specs;
        document.getElementById("new-price").value = p.price;
        document.getElementById("new-sale").checked = p.sale || false;
        document.getElementById("new-discount").value = p.discount || 0;

        currentImageBase64 = "";
        previewImg.src = p.image;
        previewBox.style.display = "block";

        document.querySelector(".modal-title").textContent = "Cập nhật sản phẩm";

        new bootstrap.Modal("#addProductModal").show();
    };


    /* ============================================================
       5. BUTTON THÊM & LƯU
    ============================================================ */

    document.getElementById("btn-add-product").addEventListener("click", () => {
        document.getElementById("form-add-product").reset();
        previewBox.style.display = "none";
        currentImageBase64 = "";
        document.getElementById("edit-product-id").value = "";

        renderCategorySelect();
        document.getElementById("new-category-input").value = "";
        document.querySelector(".modal-title").textContent = "Thêm sản phẩm mới";
        new bootstrap.Modal("#addProductModal").show();
    });

    document.getElementById("btn-save-new-product").addEventListener("click", () => {
        const idEdit = document.getElementById("edit-product-id").value;

        const name = document.getElementById("new-name").value.trim();
        const brand = document.getElementById("new-brand").value.trim();

        const categorySelect = document.getElementById("new-category");
        const category = categorySelect ? categorySelect.value : "";

        const specs = document.getElementById("new-specs").value;
        const price = Number(document.getElementById("new-price").value);
        const sale = document.getElementById("new-sale").checked;
        const discount = Number(document.getElementById("new-discount").value);
        const featured = document.getElementById("new-featured").checked;
        const stock = Number(document.getElementById("new-stock").value);




        // Validation đầy đủ
        if (!name) {
            alert("Vui lòng nhập tên sản phẩm!");
            return;
        }
        
        if (!brand) {
            alert("Vui lòng nhập thương hiệu!");
            return;
        }
        
        if (!price || price <= 0) {
            alert("Vui lòng nhập giá hợp lệ (lớn hơn 0)!");
            return;
        }
        if (stock < 0) {
            alert("Số lượng tồn kho không được âm!");
            return;
        }

        
        if (sale && (!discount || discount <= 0 || discount > 100)) {
            alert("Nếu có giảm giá, phần trăm giảm phải từ 1-100!");
            return;
        }
        
        if (!currentImageBase64 && !idEdit) {
            alert("Vui lòng chọn ảnh sản phẩm!");
            return;
        }
        if (!category) {
            alert("Vui lòng chọn danh mục!");
            return;
        }


        // Nếu sửa
        if (idEdit) {
            const p = products.find(x => x.id === idEdit);
            if (p) {
                p.name = name;
                p.brand = brand;
                p.category = category;
                p.specs = specs;
                p.price = price;
                p.sale = sale;
                p.discount = discount;
                p.featured = featured;
                p.stock = stock;
                if (currentImageBase64) p.image = currentImageBase64;
            }
        }
        // Nếu thêm mới
        else {
            products.unshift({
                id: "sp-" + Date.now(),
                name,
                brand,
                category,
                specs,
                price,
                image: currentImageBase64 || "images/no-image.png",
                sale,
                discount,
                featured,
                stock
});

        }

        saveProducts();
        bootstrap.Modal.getInstance(document.getElementById("addProductModal")).hide();
    });


    /* ============================================================
       6. MOCK USER / ORDER
    ============================================================ */

    const MOCK_CUSTOMERS = [
        { name: "Nguyễn Văn A", email: "vana@gmail.com", joined: "2025-01-10", status: "Active" }
    ];

    const MOCK_ORDERS = [
        function loadOrders() {
        return JSON.parse(localStorage.getItem("orders_admin") || "[]");
        }
    ];

    function renderOverview() {

    // khách hàng thật
    const users = JSON.parse(localStorage.getItem("users_admin") || "[]");
    document.getElementById("amount-user").textContent = users.length;

    // sản phẩm
    const products = JSON.parse(localStorage.getItem("productsData") || "[]");
    document.getElementById("amount-product").textContent = products.length;

    // thống kê doanh thu
    const orders = JSON.parse(localStorage.getItem("orders_admin") || "[]");
    const totalRevenue = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);

    document.getElementById("doanh-thu").textContent =
        totalRevenue.toLocaleString("vi-VN") + " đ";

        // ----- trạng thái đơn hàng -----

    const wait = orders.filter(o => o.status === "Chờ xử lý").length;
    const ship = orders.filter(o => o.status === "Đang giao hàng").length;
    const done = orders.filter(o => o.status === "Hoàn tất").length;
    const cancel = orders.filter(o => o.status === "Đã huỷ").length;
  


    document.getElementById("od-wait").textContent = wait;
    document.getElementById("od-ship").textContent = ship;
    document.getElementById("od-done").textContent = done;
    document.getElementById("od-cancel").textContent = cancel;
    }


    renderOverview();
    showProduct();
    showOrders();
    loadOrders();
    loadUsers();    


});
function loadOrders() {
    return JSON.parse(localStorage.getItem("orders_admin") || "[]");
}

function showOrders() {
    const tbody = document.getElementById("showOrder");
    if (!tbody) return;

    const orders = loadOrders();

    let html = "";

    orders.forEach(order => {
        html += `
        <tr>
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.date}</td>
            <td>${order.total.toLocaleString("vi-VN")} đ</td>
            <td>${order.status}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1" onclick="viewOrder('${order.id}')">
                    Xem
                </button>
                ${order.status === "Chờ xử lý" ? `<button class="btn btn-sm btn-success me-1" onclick="confirmOrder('${order.id}')">Xác nhận</button>` : ""}
                ${order.status === "Đã xác nhận" ? `<button class="btn btn-sm btn-warning me-1" onclick="shipOrder('${order.id}')">Giao hàng</button>` : ""}
                ${order.status === "Đang giao hàng" ? `<button class="btn btn-sm btn-info" onclick="completeOrder('${order.id}')">Hoàn tất</button>` : ""}
            </td>
        </tr>`;
    }); 

    tbody.innerHTML = html;

    // Cập nhật thống kê
}


/* =======================
   📌 XEM CHI TIẾT ĐƠN HÀNG
========================== */
function viewOrder(orderId) {

    const orders = JSON.parse(localStorage.getItem("orders_admin") || "[]");
    const order = orders.find(o => o.id == orderId);

    if (!order) {
        alert("Không tìm thấy đơn hàng!");
        return;
    }

    // Gán dữ liệu vào modal
    document.getElementById("od_id").textContent = order.id;
    document.getElementById("od_customer").textContent = order.customer;
    document.getElementById("od_date").textContent = order.date;
    document.getElementById("od_total").textContent =
        Number(order.total).toLocaleString("vi-VN") + " đ";

    // Danh sách sản phẩm
    let html = "";
    order.items.forEach(item => {
        html += `
        <tr>
            <td>${item.name}</td>
            <td>${item.qty}</td>
            <td>${Number(item.price).toLocaleString("vi-VN")} đ</td>
        </tr>`;
    });
    document.getElementById("od_items").innerHTML = html;

    // Trạng thái
    document.getElementById("od_status").value = order.status || "pending";

    // Mở modal
    const modal = new bootstrap.Modal(document.getElementById("orderModal"));
    modal.show();
}


/* ===========================
   📌 LƯU TRẠNG THÁI ĐƠN HÀNG
============================= */
function saveOrderStatus() {

    const id = document.getElementById("od_id").textContent;
    const newStatus = document.getElementById("od_status").value;

    let orders = JSON.parse(localStorage.getItem("orders_admin") || "[]");
    const index = orders.findIndex(o => o.id == id);

    if (index >= 0) {
        orders[index].status = newStatus;

        localStorage.setItem("orders_admin", JSON.stringify(orders));
        alert("Cập nhật thành công!");

        location.reload();
    }
}

function confirmOrder(orderId) {
    if (confirm("Bạn có chắc muốn xác nhận đơn hàng này?")) {
        let orders = JSON.parse(localStorage.getItem("orders_admin") || "[]");
        const index = orders.findIndex(o => o.id == orderId);

        if (index >= 0) {
            orders[index].status = "Đã xác nhận";
            localStorage.setItem("orders_admin", JSON.stringify(orders));
            alert("Đơn hàng đã được xác nhận!");
            showOrders(); // Reload table
        }
    }
}

function shipOrder(orderId) {
    if (confirm("Bạn có chắc muốn chuyển đơn hàng sang trạng thái đang giao hàng?")) {
        let orders = JSON.parse(localStorage.getItem("orders_admin") || "[]");
        const index = orders.findIndex(o => o.id == orderId);

        if (index >= 0) {
            orders[index].status = "Đang giao hàng";
            localStorage.setItem("orders_admin", JSON.stringify(orders));
            alert("Đơn hàng đang được giao!");
            showOrders();
        }
    }
}

function completeOrder(orderId) {
    if (confirm("Bạn có chắc muốn hoàn tất đơn hàng này?")) {
        let orders = JSON.parse(localStorage.getItem("orders_admin") || "[]");
        const index = orders.findIndex(o => o.id == orderId);

        if (index >= 0) {
            orders[index].status = "Hoàn tất";
            localStorage.setItem("orders_admin", JSON.stringify(orders));
            alert("Đơn hàng đã hoàn tất!");
            showOrders();
        }
    }
}

/* ===============================
   📊 Biểu đồ doanh thu
================================= */

function renderRevenueChart() {
    const orders = JSON.parse(localStorage.getItem("orders_admin") || "[]");

    const monthRevenue = Array(12).fill(0);

    orders.forEach(order => {
        const month = new Date(order.date).getMonth();
        monthRevenue[month] += Number(order.total);
    });

    const ctx = document.getElementById("chartRevenue");

    if (!ctx) return;

    new Chart(ctx, {
        type: "line",
        data: {
            labels: ["T1","T2","T3","T4","T5","T6","T7","T8","T9","T10","T11","T12"],
            datasets: [{
                label: "Doanh thu (VNĐ)",
                data: monthRevenue,
                borderWidth: 3,
                borderColor: "#007bff",
                tension: 0.3,
                fill: false,
            }]
        }
    });
}

renderRevenueChart();



// 🔁 TỰ ĐỘNG CẬP NHẬT KHI USER HUỶ ĐƠN
window.addEventListener("storage", (e) => {
    if (e.key === "orders_admin") {
        showOrders();
        renderOverview();
    }
});

// 🔁 TỰ ĐỘNG RELOAD KHI FOCUS VÀO TAB ADMIN
window.addEventListener("focus", () => {
    showOrders();
    renderOverview();
});