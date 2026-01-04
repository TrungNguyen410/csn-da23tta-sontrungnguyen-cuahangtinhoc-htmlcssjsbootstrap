// Thêm sản phẩm vào giỏ hàng
function getCartKey() {
    const user = localStorage.getItem('it_current');
    return user ? 'cart_' + user : 'cart_guest';
}

window.addToCart = function(id, qty) 
 {
    const product = PRODUCTS.find(p => p.id == id);
    if (!product) {
        alert('Sản phẩm không tồn tại');
        return;
    }

    const cartKey = getCartKey();
    const cart = JSON.parse(localStorage.getItem(cartKey) || '{}');

    // Nếu sản phẩm chưa có trong giỏ, thêm mới
    if (!cart[id]) {
        cart[id] = { ...product, qty: 0 };
    }

    cart[id].qty = (cart[id].qty || 0) + Number(qty);

    localStorage.setItem(cartKey, JSON.stringify(cart));
    updateCartCount();
    alert('Đã thêm vào giỏ hàng');
}

// Lấy danh sách sản phẩm trong giỏ hàng
function getCartItems() {
    const cartKey = getCartKey();
    return Object.values(JSON.parse(localStorage.getItem(cartKey) || '{}'));
}

// Xóa toàn bộ giỏ hàng
function clearCart() {
    const cartKey = getCartKey();
    localStorage.setItem(cartKey, JSON.stringify({})); // dùng {} để tránh lỗi
    updateCartCount();
}


// Thanh toán (giả lập)
function checkoutSimulate(formData) {
    const items = getCartItems();
    if (items.length === 0) {
        alert('Giỏ hàng trống');
        return false;
    }

    // Xóa giỏ hàng đúng cách
    const cartKey = getCartKey();
    localStorage.setItem(cartKey, JSON.stringify({}));

    updateCartCount();

    alert(`Thanh toán thành công! Cảm ơn ${formData.name}`);
    return true;
}


// Thay đổi số lượng sản phẩm trong giỏ
function changeQty(id, value) {
    const cartKey = getCartKey();
    const cart = JSON.parse(localStorage.getItem(cartKey) || '{}');
    if (!cart[id]) return;

    const newQty = Math.max(1, Number(value)); // Giữ tối thiểu 1, không xóa item
    cart[id].qty = newQty;
    localStorage.setItem(cartKey, JSON.stringify(cart));
    updateCartCount();
}

// Xóa sản phẩm khỏi giỏ
function removeItem(id) {
    const cartKey = getCartKey();
    const cart = JSON.parse(localStorage.getItem(cartKey) || '{}');
    if (!cart[id]) return;

    delete cart[id];
    localStorage.setItem(cartKey, JSON.stringify(cart));
    updateCartCount();
}
// Chạy 1 lần khi trang load
document.addEventListener('DOMContentLoaded', () => {
    if (typeof updateCartCount === 'function') updateCartCount();
});
