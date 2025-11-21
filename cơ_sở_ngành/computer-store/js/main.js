// Chuyển số sang định dạng VNĐ
function formatVND(n) {
    return n.toLocaleString('vi-VN');
}

// Cập nhật trạng thái đăng nhập và giỏ hàng
document.addEventListener('DOMContentLoaded', () => {
    const btnAuth = document.getElementById('btnAuth');
    const currentUser = localStorage.getItem('it_current');

    // Cập nhật nút đăng nhập/đăng xuất
    if (btnAuth) {
        if (currentUser) {
            btnAuth.textContent = currentUser.split('@')[0] + ' (Đăng xuất)';
            btnAuth.onclick = handleLogout;
        } else {
            btnAuth.textContent = 'Đăng nhập';
            btnAuth.onclick = () => { location.href = 'login.html'; };
        }
    }

    // Cập nhật thanh tìm kiếm
    const navSearch = document.getElementById('navSearch');
    if (navSearch) {
        const savedQuery = localStorage.getItem('search_query');
        if (savedQuery) {
            navSearch.value = savedQuery;
            localStorage.removeItem('search_query');
        }

        navSearch.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                localStorage.setItem('search_query', navSearch.value);
                location.href = 'products.html';
            }
        });
    }

    // Cập nhật số lượng giỏ hàng
    updateCartCount();
});

// Tạo gợi ý tìm kiếm tự động
function createSearchSuggestions() {
    const input = document.getElementById('navSearch');
    if (!input || typeof PRODUCTS === 'undefined') return;

    // Tạo hộp gợi ý nếu chưa có
    let box = document.getElementById('search-suggestions-box');
    if (!box) {
        box = document.createElement('div');
        box.id = 'search-suggestions-box';
        Object.assign(box.style, {
            position: 'absolute',
            background: '#fff',
            border: '1px solid #ddd',
            borderRadius: '6px',
            boxShadow: '0 6px 18px rgba(0,0,0,0.06)',
            zIndex: 9999,
            maxHeight: '220px',
            overflowY: 'auto',
            display: 'none',
            minWidth: '200px'
        });
        document.body.appendChild(box);
    }

    // Hàm định vị hộp gợi ý theo input
    function positionBox() {
        const rect = input.getBoundingClientRect();
        box.style.left = (rect.left + window.pageXOffset) + 'px';
        box.style.top = (rect.bottom + window.pageYOffset) + 'px';
        box.style.width = rect.width + 'px';
    }

    window.addEventListener('resize', positionBox);
    window.addEventListener('scroll', positionBox, true);

    // Xử lý gợi ý khi nhập
    input.addEventListener('input', () => {
        const query = input.value.trim().toLowerCase();
        if (!query) {
            box.style.display = 'none';
            return;
        }

        const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(query)).slice(0, 5);
        if (!matches.length) {
            box.style.display = 'none';
            return;
        }

        box.innerHTML = '';
        matches.forEach(m => {
            const item = document.createElement('div');
            item.className = 'p-2 suggestion-item';
            item.style.cursor = 'pointer';
            item.style.borderBottom = '1px solid #f1f1f1';
            item.textContent = m.name;

            item.addEventListener('click', () => {
                window.location.href = 'product-detail.html?id=' + encodeURIComponent(m.id);
            });

            box.appendChild(item);
        });

        positionBox();
        box.style.display = 'block';
    });

    // Ẩn gợi ý khi click ra ngoài
    document.addEventListener('click', (e) => {
        if (e.target !== input && !input.contains(e.target) && !box.contains(e.target)) {
            box.style.display = 'none';
        }
    });

    // Ẩn gợi ý khi nhấn Escape
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') box.style.display = 'none';
    });
}

// Khởi tạo gợi ý sau khi DOM load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(createSearchSuggestions, 50);
});

// Xử lý đăng xuất
function handleLogout() {
    if (!confirm('Bạn có muốn đăng xuất không?')) return;
    localStorage.removeItem('it_current');
    location.reload();
}

// Cập nhật số lượng giỏ hàng hiển thị trên navbar
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart_itstore') || '{}');
    const count = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
    const el = document.getElementById('cartCount');
    if (el) el.textContent = count;
}
