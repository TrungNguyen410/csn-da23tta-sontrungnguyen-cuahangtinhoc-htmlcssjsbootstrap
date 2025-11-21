// Xử lý form đăng ký
function handleRegisterForm(e) {
    e.preventDefault();

    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPass').value.trim();

    if (!email || !password) {
        alert('Vui lòng nhập đủ thông tin');
        return;
    }

    // Lấy danh sách người dùng từ localStorage, nếu chưa có thì tạo mới
    const users = JSON.parse(localStorage.getItem('it_users') || '{}');

    // Kiểm tra email đã tồn tại chưa
    if (users[email]) {
        alert('Tài khoản đã tồn tại');
        return;
    }

    // Lưu người dùng mới vào localStorage
    users[email] = password;
    localStorage.setItem('it_users', JSON.stringify(users));

    alert('Đăng ký thành công. Mời đăng nhập.');
    location.href = 'login.html';
}

// Xử lý form đăng nhập
function handleLoginForm(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPass').value.trim();

    const users = JSON.parse(localStorage.getItem('it_users') || '{}');

    // Kiểm tra thông tin đăng nhập
    if (users[email] && users[email] === password) {
        localStorage.setItem('it_current', email);
        alert('Đăng nhập thành công');
        location.href = 'index.html';
    } else {
        alert('Thông tin không chính xác');
    }
}
