// Thêm sản phẩm vào giỏ hàng
function addToCart(id, qty = 1) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) {
        alert('Sản phẩm không tồn tại');
        return;
    }

    const cart = JSON.parse(localStorage.getItem('cart_itstore') || '{}');

    // Nếu sản phẩm chưa có trong giỏ, thêm mới
    if (!cart[id]) {
        cart[id] = { ...product, qty: 0 };
    }

    cart[id].qty = (cart[id].qty || 0) + Number(qty);

    localStorage.setItem('cart_itstore', JSON.stringify(cart));
    updateCartCount();
    alert('Đã thêm vào giỏ hàng');
}

// Lấy danh sách sản phẩm trong giỏ hàng
function getCartItems() {
    return Object.values(JSON.parse(localStorage.getItem('cart_itstore') || '{}'));
}

// Xóa toàn bộ giỏ hàng
function clearCart() {
    localStorage.removeItem('cart_itstore');
    updateCartCount();
}

// Thanh toán (giả lập)
function checkoutSimulate(formData) {
    const items = getCartItems();
    if (items.length === 0) {
        alert('Giỏ hàng trống');
        return false;
    }

    clearCart();
    alert(`Thanh toán thành công! Cảm ơn ${formData.name}`);
    return true;
}

// Thay đổi số lượng sản phẩm trong giỏ
function changeQty(id, value) {
    const cart = JSON.parse(localStorage.getItem('cart_itstore') || '{}');
    if (!cart[id]) return;

    cart[id].qty = Math.max(1, Number(value)); // Đảm bảo qty >= 1
    localStorage.setItem('cart_itstore', JSON.stringify(cart));
    updateCartCount();
}

// Xóa sản phẩm khỏi giỏ
function removeItem(id) {
    const cart = JSON.parse(localStorage.getItem('cart_itstore') || '{}');
    if (!cart[id]) return;

    delete cart[id];
    localStorage.setItem('cart_itstore', JSON.stringify(cart));
    updateCartCount();
}
