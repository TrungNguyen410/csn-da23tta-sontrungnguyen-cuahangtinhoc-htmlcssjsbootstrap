// ============================
// 1. Format VNĐ
// ============================
function formatVND(n) {
    return Number(n).toLocaleString('vi-VN');
}


// ============================
// 2. DOM READY
// ============================
document.addEventListener('DOMContentLoaded', () => {
    handleAuthNavbar();
    handleSearch();
    updateCartCount();
    setTimeout(createSearchSuggestions, 50);
});


// ============================
// 3. XỬ LÝ NAVBAR LOGIN / USER
// ============================
function handleAuthNavbar() {
    const authSection = document.getElementById('authSection');
    const currentUser = localStorage.getItem('it_current');

    if (!authSection) return;

    // ---- ĐÃ ĐĂNG NHẬP ----
    if (currentUser) {
        const users = JSON.parse(localStorage.getItem("it_users") || "{}");
        const user = users[currentUser];

        const displayName = user?.name || currentUser.split("@")[0];
        const avatarSrc = user?.avatar || "https://via.placeholder.com/32x32?text=A";

        authSection.innerHTML = `
            <a href="user.html" class="d-flex align-items-center text-decoration-none">
                <img src="${avatarSrc}" alt="Avatar" class="rounded-circle me-2" style="width: 32px; height: 32px; object-fit: cover;">
                <span class="fw-bold text-primary">${displayName}</span>
            </a>
        `;
    }
    // ---- CHƯA ĐĂNG NHẬP ----
    else {
        authSection.innerHTML = `
            <a href="login.html" class="btn btn-outline-primary">Đăng nhập</a>
        `;
    }
}


// ============================
// 4. SEARCH
// ============================
function handleSearch() {
    const navSearch = document.getElementById('navSearch');
    if (!navSearch) return;

    const lastSearch = localStorage.getItem('search_query');
    if (lastSearch) {
        navSearch.value = lastSearch;
        localStorage.removeItem('search_query');
    }

    navSearch.addEventListener('keydown', e => {
        if (e.key === "Enter") {
            localStorage.setItem("search_query", navSearch.value);
            location.href = "products.html";
        }
    });
}


// ============================
// 5. GỢI Ý TÌM KIẾM
// ============================
function createSearchSuggestions() {
    const input = document.getElementById("navSearch");
    if (!input || typeof PRODUCTS === 'undefined') return;

    let box = document.getElementById("search-suggestions-box");

    if (!box) {
        box = document.createElement("div");
        box.id = "search-suggestions-box";

        Object.assign(box.style, {
            position: "absolute",
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "6px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
            zIndex: 9999,
            maxHeight: "220px",
            overflowY: "auto",
            display: "none"
        });

        document.body.appendChild(box);
    }

    function positionBox() {
        const r = input.getBoundingClientRect();
        box.style.left = (r.left + window.scrollX) + "px";
        box.style.top = (r.bottom + window.scrollY) + "px";
        box.style.width = r.width + "px";
    }

    window.addEventListener("resize", positionBox);

    input.addEventListener("input", () => {
        const keyword = input.value.toLowerCase().trim();
        if (!keyword) return (box.style.display = "none");

        const list = PRODUCTS
            .filter(p => p.name.toLowerCase().includes(keyword))
            .slice(0, 5);

        if (!list.length) return (box.style.display = "none");

        box.innerHTML = "";

        list.forEach(p => {
            const item = document.createElement("div");
            item.className = "p-2";
            item.style.cursor = "pointer";
            item.textContent = p.name;

            item.onclick = () => {
                location.href = "product-detail.html?id=" + p.id;
            };

            box.appendChild(item);
        });

        positionBox();
        box.style.display = "block";
    });

    document.addEventListener("click", e => {
        if (e.target !== input && !box.contains(e.target)) {
            box.style.display = "none";
        }
    });
}


// ============================
// 6. CẬP NHẬT GIỎ HÀNG
// ============================
function getCartKey() {
    const user = localStorage.getItem('it_current');
    return user ? 'cart_' + user : 'cart_guest';
}

function updateCartCount() {
    const cartKey = getCartKey();
    const cart = JSON.parse(localStorage.getItem(cartKey) || "{}");
    const total = Object.values(cart).reduce((s, it) => s + (it.qty || 0), 0);

    const el = document.getElementById("cartCount");
    if (el) el.textContent = total;
}
