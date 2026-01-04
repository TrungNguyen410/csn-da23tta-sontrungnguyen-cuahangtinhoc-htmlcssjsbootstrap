/* =====================================================
   📌 FILE PRODUCTS.JS (MỚI)
   ➤ Tất cả trang web sẽ đọc sản phẩm từ localStorage
   ➤ Nếu chưa có dữ liệu → tạo sản phẩm mẫu
===================================================== */

function getProducts() {
    let data = localStorage.getItem("productsData");

    if (!data) {
        // Nếu chưa có sản phẩm → tạo sản phẩm mẫu
        const defaultProducts = [
            {
                id: "sp-demo",
                name: "Laptop Dell XPS 13",
                brand: "Dell",
                category: "LapTop",
                specs: "Core i7 – 16GB RAM – 512GB SSD",
                price: 28990000,
                image: "images/laptop-dell.svg",
                sale: true,
                discount: 10
            },
            {
                id: "sp-demo-2",
                name: "Chuột Logitech G102",
                brand: "Logitech",
                category: "Chuột",
                specs: "6 nút – DPI 8000 – RGB",
                price: 399000,
                image: "images/mouse-logitech.png",
                sale: false
            },
            {
                id: "sp-demo-3",
                name: "Laptop HP Pavilion",
                brand: "HP",
                category: "LapTop",
                specs: "Core i5 – 8GB RAM – 256GB SSD",
                price: 19990000,
                image: "images/laptop-hp.svg",
                sale: false
            },
            {
                id: "sp-demo-4",
                name: "Chuột Razer DeathAdder",
                brand: "Razer",
                category: "Chuột",
                specs: "5 nút – DPI 16000 – RGB",
                price: 799000,
                image: "images/mouse-razer.png",
                sale: true,
                discount: 5
            },
            {
                id: "sp-demo-5",
                name: "PC Gaming ASUS ROG",
                brand: "ASUS",
                category: "PC",
                specs: "Intel i9 – 32GB RAM – RTX 3080",
                price: 49990000,
                image: "images/pc-asus.svg",
                sale: false
            },
            {
                id: "sp-demo-6",
                name: "Bàn phím Logitech K380",
                brand: "Logitech",
                category: "Bàn phím",
                specs: "Bluetooth – Multi-device – Compact",
                price: 599000,
                image: "images/keyboard-logitech.png",
                sale: false
            },
            {
                id: "sp-demo-7",
                name: "Màn hình Samsung 27\"",
                brand: "Samsung",
                category: "Màn hình",
                specs: "144Hz – 4K – IPS",
                price: 8990000,
                image: "images/monitor-samsung.svg",
                sale: true,
                discount: 15
            },
            {
                id: "sp-demo-8",
                name: "Tai nghe Sony WH-1000XM4",
                brand: "Sony",
                category: "Tai nghe",
                specs: "Noise Cancelling – 30h Battery",
                price: 5990000,
                image: "images/headphone-sony.png",
                sale: false
            }
        ];

        localStorage.setItem("productsData", JSON.stringify(defaultProducts));
        return defaultProducts;
    }

    return JSON.parse(data);
}

function saveProducts(list) {
    localStorage.setItem("productsData", JSON.stringify(list));
}

const PRODUCTS = getProducts();