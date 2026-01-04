// ======================
// Xử lý form đăng ký
// ======================
function handleRegisterForm(e) {
    e.preventDefault();

    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPass').value.trim();
    const avatarInput = document.getElementById('regAvatar');
    const avatarFile = avatarInput ? avatarInput.files[0] : null;


    if (!email || !password) {
        alert('Vui lòng nhập đủ thông tin');
        return;
    }

    // Kiểm tra đúng định dạng gmail
    if(!email.endsWith("@gmail.com")){
        alert("Email phải có dạng @gmail.com");
        return;
    }

    // Lấy danh sách tài khoản cũ
    const users = JSON.parse(localStorage.getItem('it_users') || '{}');

    if (users[email]) {
        alert('Email đã tồn tại');
        return;
    }

    // Xử lý avatar
    if (avatarFile) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const avatarData = e.target.result;
            // Lưu user mới
            users[email] = {
                password: password,
                name: email.split("@")[0],
                phone: "",
                address: "",
                avatar: avatarData
            };
            localStorage.setItem('it_users', JSON.stringify(users));

            // ==============================
            // LƯU KHÁCH HÀNG VÀO ADMIN
            // ==============================
            let users_admin = JSON.parse(localStorage.getItem("users_admin") || "[]");

            // Không để trùng email
            if (!users_admin.some(u => u.email === email)) {
                users_admin.push({
                    name: email,                      // nếu bạn sau này có input name thì đổi sau
                    email: email,
                    joined: new Date().toLocaleDateString("vi-VN"),
                    status: "Hoạt động"
                });
            }

            localStorage.setItem("users_admin", JSON.stringify(users_admin));
            // ==============================

            alert('Đăng ký thành công.Hãy đăng nhập');
            location.href = 'login.html';
        };
        reader.readAsDataURL(avatarFile);
    } else {
        // Lưu user mới
        users[email] = {
            password: password,
            name: email.split("@")[0],
            phone: "",
            address: "",
            avatar: ""
        };
        localStorage.setItem('it_users', JSON.stringify(users));

        // ==============================
        // LƯU KHÁCH HÀNG VÀO ADMIN
        // ==============================
        let users_admin = JSON.parse(localStorage.getItem("users_admin") || "[]");

        // Không để trùng email
        if (!users_admin.some(u => u.email === email)) {
            users_admin.push({
                name: email,                      // nếu bạn sau này có input name thì đổi sau
                email: email,
                joined: new Date().toLocaleDateString("vi-VN"),
                status: "Hoạt động"
            });
        }

        localStorage.setItem("users_admin", JSON.stringify(users_admin));
        // ==============================

        alert('Đăng ký thành công.Hãy đăng nhập');
        location.href = 'login.html';
    }
}



// ======================
// Xử lý form đăng nhập
// ======================
function handleLoginForm(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPass').value.trim();

    const users = JSON.parse(localStorage.getItem('it_users') || '{}');

    // Kiểm tra thông tin đăng nhập
    if (users[email] && users[email].password === password) {
        localStorage.setItem('it_current', email);
        alert('Đăng nhập thành công');
        location.href = 'index.html';
    } else {
        alert('Thông tin không chính xác');
    }
}
