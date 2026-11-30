const defaultProducts = [
    {
        id: 1,
        name: "Laptop văn phòng",
        category: "Laptop",
        price: 12500000,
        image: "https://images.pexels.com/photos/3747070/pexels-photo-3747070.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Hiệu năng ổn định cho học tập."
    },
    {
        id: 2,
        name: "Laptop gaming",
        category: "Laptop",
        price: 22500000,
        image: "https://images.pexels.com/photos/15393003/pexels-photo-15393003.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Phù hợp chơi game và đồ họa."
    },
    {
        id: 3,
        name: "Samsung Galaxy S25",
        category: "Android",
        price: 21990000,
        image: "https://image-us.samsung.com/us/smartphones/galaxy-s25/images/galaxy-s25-features-kv.jpg?imbypass=true",
        description: "Thiết kế gọn nhẹ, hiệu năng mạnh mẽ."
    },
    {
        id: 13,
        name: "Samsung Galaxy S25 Ultra",
        category: "Android",
        price: 33990000,
        image: "https://image-us.samsung.com/us/smartphones/galaxy-s25-ultra/images/galaxy-s25-ultra-features-kv.jpg?imbypass=true",
        description: "Màn hình lớn, camera độ phân giải cao."
    },
    {
        id: 14,
        name: "Xiaomi 15",
        category: "Android",
        price: 19990000,
        image: "https://i02.appmifile.com/mi-com-product/fly-birds/xiaomi-15/pc/2fb551f068f8de5461069dab5cf84556.jpg?f=webp",
        description: "Thiết kế hiện đại, hiệu năng mạnh mẽ."
    },
    {
        id: 15,
        name: "Samsung Galaxy Z Fold7",
        category: "Android",
        price: 49990000,
        image: "https://image-us.samsung.com/us/smartphones/galaxy-z-fold7/images/galaxy-z-fold7-features-kv.jpg?imbypass=true&nocache=true",
        description: "Điện thoại màn hình gập, không gian hiển thị rộng."
    },
    {
        id: 4,
        name: "Tai nghe Bluetooth",
        category: "Phụ kiện",
        subcategory: "Tai nghe",
        price: 650000,
        image: "https://images.pexels.com/photos/7772548/pexels-photo-7772548.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Âm thanh rõ, kết nối không dây."
    },
    {
        id: 5,
        name: "Bàn phím cơ",
        category: "Phụ kiện",
        subcategory: "Chuột bàn phím",
        price: 890000,
        image: "https://images.pexels.com/photos/9020272/pexels-photo-9020272.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Gõ phím thoải mái, bền bỉ."
    },
    {
        id: 6,
        name: "Chuột không dây",
        category: "Phụ kiện",
        subcategory: "Chuột bàn phím",
        price: 350000,
        image: "https://images.pexels.com/photos/7172697/pexels-photo-7172697.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Nhỏ gọn, tiện lợi khi di chuyển."
    },
    {
        id: 7,
        name: "iPhone 14",
        category: "iPhone",
        price: 18990000,
        image: "https://images.pexels.com/photos/21299877/pexels-photo-21299877.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Màn hình đẹp, hiệu năng mạnh."
    },
    {
        id: 9,
        name: "iPhone 15",
        category: "iPhone",
        price: 21990000,
        image: "https://images.pexels.com/photos/29020349/pexels-photo-29020349.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Màn hình đẹp, hiệu năng mạnh."
    },
    {
        id: 10,
        name: "iPhone 16",
        category: "iPhone",
        price: 24990000,
        image: "https://www.apple.com/v/iphone/home/cl/images/overview/select/iphone_16__feoq604c6fe6_large.jpg",
        description: "Màn hình đẹp, hiệu năng mạnh."
    },
    {
        id: 11,
        name: "iPhone 17",
        category: "iPhone",
        price: 27990000,
        image: "https://www.apple.com/v/iphone/home/cl/images/overview/select/iphone_17__cuyljf3ic8k2_large.jpg",
        description: "Màn hình đẹp, hiệu năng mạnh."
    },
    {
        id: 12,
        name: "iPhone 18",
        category: "iPhone",
        price: 30990000,
        image: "https://www.apple.com/v/iphone/home/cl/images/overview/select/iphone_18_pro__feg8kpsix2ie_large.jpg",
        description: "Màn hình đẹp, hiệu năng mạnh."
    },
    {
        id: 8,
        name: "Màn hình máy tính",
        category: "Phụ kiện",
        subcategory: "Laptop",
        price: 3290000,
        image: "https://images.pexels.com/photos/326512/pexels-photo-326512.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Màn hình rộng cho góc làm việc."
    },
    {
        id: 16,
        name: "Cáp sạc USB-C",
        category: "Phụ kiện",
        subcategory: "Cáp sạc",
        price: 180000,
        image: "https://images.pexels.com/photos/3921711/pexels-photo-3921711.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Cáp sạc nhanh, truyền dữ liệu ổn định."
    },
    {
        id: 17,
        name: "Sạc nhanh 20W",
        category: "Phụ kiện",
        subcategory: "Cáp sạc",
        price: 390000,
        image: "https://images.pexels.com/photos/36012993/pexels-photo-36012993.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Sạc an toàn cho điện thoại và thiết bị di động."
    },
    {
        id: 18,
        name: "Pin sạc dự phòng 10.000mAh",
        category: "Phụ kiện",
        subcategory: "Pin sạc",
        price: 590000,
        image: "https://images.pexels.com/photos/14706040/pexels-photo-14706040.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Dung lượng lớn, dễ mang theo."
    },
    {
        id: 19,
        name: "Ốp lưng silicon",
        category: "Phụ kiện",
        subcategory: "Ốp lưng",
        price: 220000,
        image: "https://images.pexels.com/photos/18403793/pexels-photo-18403793.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Chống trơn trượt, bảo vệ máy."
    },
    {
        id: 20,
        name: "Dán màn hình cường lực",
        category: "Phụ kiện",
        subcategory: "Dán màn hình",
        price: 150000,
        image: "https://images.pexels.com/photos/7742506/pexels-photo-7742506.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Chống trầy xước và vân tay."
    },
    {
        id: 22,
        name: "Máy ảnh mirrorless",
        category: "Phụ kiện",
        subcategory: "Máy ảnh",
        price: 18990000,
        image: "https://images.pexels.com/photos/19969445/pexels-photo-19969445.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Ảnh sắc nét, phù hợp quay vlog."
    },
    {
        id: 23,
        name: "Bộ phụ kiện Apple",
        category: "Phụ kiện",
        subcategory: "Tai nghe",
        price: 790000,
        image: "https://images.pexels.com/photos/13387311/pexels-photo-13387311.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Phụ kiện tiện ích cho hệ sinh thái Apple."
    },
    {
        id: 24,
        name: "Túi đựng phụ kiện điện thoại",
        category: "Phụ kiện",
        subcategory: "Phụ kiện điện thoại",
        price: 260000,
        image: "https://images.pexels.com/photos/10104605/pexels-photo-10104605.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Ngăn nắp, bảo quản cáp và phụ kiện."
    },
    {
        id: 25,
        name: "Đế tản nhiệt laptop",
        category: "Phụ kiện",
        subcategory: "Laptop",
        price: 450000,
        image: "https://images.pexels.com/photos/4792712/pexels-photo-4792712.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Giảm nhiệt, hỗ trợ góc đặt thoải mái."
    },
    {
        id: 27,
        name: "Tai nghe True Wireless",
        category: "Phụ kiện",
        subcategory: "Tai nghe",
        price: 1290000,
        image: "https://images.pexels.com/photos/8858287/pexels-photo-8858287.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Kết nối nhanh, âm bass mạnh và chống ồn."
    },
    {
        id: 28,
        name: "Cáp Lightning to USB",
        category: "Phụ kiện",
        subcategory: "Cáp sạc",
        price: 160000,
        image: "https://images.pexels.com/photos/12671356/pexels-photo-12671356.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Cáp truyền dữ liệu và sạc cho thiết bị Apple."
    },
    {
        id: 29,
        name: "Cáp sạc 2 đầu USB-C",
        category: "Phụ kiện",
        subcategory: "Cáp sạc",
        price: 210000,
        image: "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=700&q=80",
        description: "Cáp bện chắc, hỗ trợ sạc nhanh 2 đầu USB-C."
    },
    {
        id: 30,
        name: "Pin sạc dự phòng 20.000mAh",
        category: "Phụ kiện",
        subcategory: "Pin sạc",
        price: 790000,
        image: "https://images.pexels.com/photos/6296911/pexels-photo-6296911.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Dung lượng lớn, sạc được nhiều lần cho điện thoại."
    },
    {
        id: 31,
        name: "Pin sạc mini 5.000mAh",
        category: "Phụ kiện",
        subcategory: "Pin sạc",
        price: 390000,
        image: "https://images.pexels.com/photos/38354901/pexels-photo-38354901.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Nhỏ gọn, dễ mang theo khi ra ngoài."
    },
    {
        id: 32,
        name: "Ốp lưng trong suốt",
        category: "Phụ kiện",
        subcategory: "Ốp lưng",
        price: 190000,
        image: "https://images.pexels.com/photos/12359130/pexels-photo-12359130.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Giữ nguyên vẻ đẹp của máy, chống ố vàng."
    },
    {
        id: 33,
        name: "Ốp lưng chống sốc",
        category: "Phụ kiện",
        subcategory: "Ốp lưng",
        price: 280000,
        image: "https://images.pexels.com/photos/19784109/pexels-photo-19784109.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Viền bọc chắc chắn, bảo vệ máy khỏi va đập."
    },
    {
        id: 34,
        name: "Kính cường lực chống nhìn trộm",
        category: "Phụ kiện",
        subcategory: "Dán màn hình",
        price: 220000,
        image: "https://images.pexels.com/photos/7742507/pexels-photo-7742507.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Bảo vệ màn hình và giữ riêng tư khi sử dụng."
    },
    {
        id: 35,
        name: "Dán màn hình kính nano",
        category: "Phụ kiện",
        subcategory: "Dán màn hình",
        price: 180000,
        image: "https://images.pexels.com/photos/7742506/pexels-photo-7742506.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Bề mặt mượt, độ trong cao và chống trầy tốt."
    },
    {
        id: 36,
        name: "Bộ kit chân máy vlog",
        category: "Phụ kiện",
        subcategory: "Máy ảnh",
        price: 690000,
        image: "https://images.pexels.com/photos/15062358/pexels-photo-15062358.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Chân máy kèm remote tiện dụng để quay vlog."
    },
    {
        id: 37,
        name: "Túi đựng máy ảnh",
        category: "Phụ kiện",
        subcategory: "Máy ảnh",
        price: 480000,
        image: "https://images.pexels.com/photos/13071302/pexels-photo-13071302.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Túi đệm mềm, bảo vệ máy ảnh và lens."
    },
    {
        id: 38,
        name: "Lót chuột kích thước lớn",
        category: "Phụ kiện",
        subcategory: "Chuột bàn phím",
        price: 190000,
        image: "https://images.pexels.com/photos/27559487/pexels-photo-27559487.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Bề mặt di chuột mượt, nền chống trượt."
    },
    {
        id: 39,
        name: "Bàn phím không dây mini",
        category: "Phụ kiện",
        subcategory: "Chuột bàn phím",
        price: 490000,
        image: "https://images.pexels.com/photos/17198943/pexels-photo-17198943.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Thiết kế gọn nhẹ, kết nối không dây ổn định."
    },
    {
        id: 40,
        name: "Giá đỡ điện thoại đa năng",
        category: "Phụ kiện",
        subcategory: "Phụ kiện điện thoại",
        price: 170000,
        image: "https://images.pexels.com/photos/4065883/pexels-photo-4065883.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Dùng trên bàn làm việc để xem video và họp."
    },
    {
        id: 41,
        name: "PopSocket đeo điện thoại",
        category: "Phụ kiện",
        subcategory: "Phụ kiện điện thoại",
        price: 120000,
        image: "https://images.pexels.com/photos/5719971/pexels-photo-5719971.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Giúp cầm máy chắc tay và làm giá đỡ."
    },
    {
        id: 42,
        name: "Túi chống sốc laptop",
        category: "Phụ kiện",
        subcategory: "Laptop",
        price: 590000,
        image: "https://images.pexels.com/photos/28028270/pexels-photo-28028270.jpeg?auto=compress&cs=tinysrgb&w=700",
        description: "Lớp đệm dày, bảo vệ laptop khi di chuyển."
    },
    {
        id: 43,
        name: "Hub USB-C 7 trong 1",
        category: "Phụ kiện",
        subcategory: "Laptop",
        price: 790000,
        image: "https://images.pexels.com/photos/4195408/pexels-photo-4195408.jpeg?cs=tinysrgb&dpr=1&w=700",
        description: "Mở rộng cổng USB, HDMI, thẻ nhớ và sạc."
    }
];

const cartStorageKey = "techstore-cart";
const lastOrderStorageKey = "techstore-last-order";
const iphoneStorageOptions = ["128GB", "256GB", "512GB"];
const iphoneStorageSurcharges = {
    "128GB": 0,
    "256GB": 500000,
    "512GB": 1000000
};
let products = [...defaultProducts];
let cart = loadCart();
let selectedCategory = "Tất cả";
let toastTimer = null;
let lastFocusedElement = null;
let lastProductDetailElement = null;

const fallbackProductImage =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">' +
        '<rect width="300" height="200" fill="#eef3ff"/>' +
        '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" ' +
        'fill="#3157d5" font-family="Arial,sans-serif" font-size="16" font-weight="bold">TechStore</text>' +
        "</svg>"
    );

function normalizeText(text) {
    return String(text || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .trim();
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

const money = value =>
    value.toLocaleString("vi-VN") + " ₫";

function getProductPrice(product, storage) {
    return product.price +
        (product.category === "iPhone"
            ? iphoneStorageSurcharges[storage]
            : 0);
}

function loadCart() {
    const savedCart = localStorage.getItem(cartStorageKey);
    if (!savedCart) return [];

    try {
        const parsedCart = JSON.parse(savedCart);
        if (!Array.isArray(parsedCart)) {
            throw new TypeError("Dữ liệu giỏ hàng không hợp lệ.");
        }

        return parsedCart.reduce((items, savedItem) => {
            const product = products.find(item => item.id === savedItem.id) ||
                (savedItem.name
                    ? products.find(item => item.name === savedItem.name)
                    : undefined);
            const quantity = Number(savedItem.quantity);

            const storage = savedItem.storage ||
                (product && product.category === "iPhone" ? "128GB" : null);
            const validStorage = product &&
                (product.category === "iPhone"
                    ? iphoneStorageOptions.includes(storage)
                    : storage === null);

            if (product && validStorage &&
                Number.isInteger(quantity) && quantity > 0) {
                items.push({
                    ...product,
                    price: getProductPrice(product, storage),
                    storage,
                    quantity,
                    selected: savedItem.selected !== false
                });
            }

            return items;
        }, []);
    } catch (error) {
        console.error("Không thể đọc dữ liệu giỏ hàng đã lưu:", error);
        return [];
    }
}

function saveCart() {
    localStorage.setItem(
        cartStorageKey,
        JSON.stringify(cart.map(({ id, name, storage, quantity, selected }) => ({
            id,
            name,
            storage,
            quantity,
            selected
        })))
    );
}

function renderProducts() {
    const productList = document.getElementById("product-list");
    if (!productList) return;

    const keyword = normalizeText(
        document.getElementById("search").value
    );

    const sortSelect = document.getElementById("sort-price");
    const sortBy = sortSelect ? sortSelect.value : "default";

    const filtered = products
        .filter(product => {
            const searchableText = normalizeText(
                `${product.name} ${product.description} ${product.subcategory || ""}`
            );
            const matchKeyword = !keyword || searchableText.includes(keyword);

            const matchCategory =
                selectedCategory === "Tất cả" ||
                product.category === selectedCategory;

            return matchKeyword && matchCategory;
        })
        .sort((a, b) => {
            if (sortBy === "price-asc") return a.price - b.price;
            if (sortBy === "price-desc") return b.price - a.price;
            return 0;
        });

    productList.innerHTML =
        filtered.map(product => `
            <article class="product-card" data-product-detail="${product.id}">
                <div class="product-image">
                    <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">
                </div>
                <h3>${escapeHtml(product.name)}</h3>
                <p class="description">${escapeHtml(product.description)}</p>
                ${product.category === "iPhone" ? `
                    <label class="storage-label" for="storage-${product.id}">
                        Dung lượng
                    </label>
                    <select class="storage-select" id="storage-${product.id}"
                        data-storage="${product.id}">
                        ${iphoneStorageOptions.map(storage => `
                            <option value="${storage}">${storage}</option>
                        `).join("")}
                    </select>
                ` : ""}
                <p class="price">${money(getProductPrice(
                    product,
                    product.category === "iPhone" ? "128GB" : null
                ))}</p>
                <button class="add-button"
                    data-add="${product.id}">
                    + Thêm vào giỏ
                </button>
            </article>
        `).join("");

    document.getElementById("empty-message").hidden =
        filtered.length > 0;
}

function addToCart(id, storage = null) {
    const product = products.find(item => item.id === id);
    if (!product) return;

    if (product.category === "iPhone") {
        if (!iphoneStorageOptions.includes(storage)) return;
    } else {
        storage = null;
    }

    const item = cart.find(item =>
        item.id === id && item.storage === storage
    );

    if (item) {
        item.quantity++;
        item.selected = true;
    } else {
        cart.push({
            ...product,
            price: getProductPrice(product, storage),
            storage,
            quantity: 1,
            selected: true
        });
    }

    saveCart();
    renderCart();
    showToast("Đã thêm sản phẩm vào giỏ hàng!");
}

function changeQuantity(id, storage, amount) {
    const item = cart.find(item =>
        item.id === id && item.storage === storage
    );
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item =>
            item.id !== id || item.storage !== storage
        );
    }

    saveCart();
    renderCart();
}

function removeFromCart(id, storage) {
    cart = cart.filter(item =>
        item.id !== id || item.storage !== storage
    );
    saveCart();
    renderCart();
}

function renderCart() {
    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const selectedItems = cart.filter(item => item.selected);
    const total = selectedItems.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");
    const cartItems = document.getElementById("cart-items");
    const checkoutButton = document.querySelector(
        "#checkout-form button[type='submit']"
    );

    if (cartCount) cartCount.textContent = count;
    if (cartTotal) cartTotal.textContent = money(total);
    if (checkoutButton) checkoutButton.disabled = selectedItems.length === 0;
    if (!cartItems) return;

    const allSelected = cart.length > 0 && selectedItems.length === cart.length;

    cartItems.innerHTML =
        cart.length === 0
            ? `<div class="empty-cart">
                   <p>Giỏ hàng đang trống.</p>
                   <a href="index.html" class="primary-button">
                       Khám phá sản phẩm
                   </a>
               </div>`
            : `
                <div class="cart-toolbar">
                    <label class="cart-select-all">
                        <input type="checkbox" id="select-all-cart" ${allSelected ? "checked" : ""}>
                        <span>Chọn tất cả (${cart.length} sản phẩm)</span>
                    </label>
                    <button type="button" class="clear-selected-button" id="remove-selected-cart"
                        ${selectedItems.length === 0 ? "disabled" : ""}>
                        Xóa đã chọn (${selectedItems.length})
                    </button>
                </div>
                ${cart.map(item => `
                <div class="cart-item">
                    <input class="cart-select" type="checkbox"
                        data-select="${item.id}"
                        data-storage="${escapeHtml(item.storage || "")}"
                        aria-label="Chọn ${escapeHtml(item.name)} để đặt hàng"
                        ${item.selected ? "checked" : ""}>
                    <div class="cart-product">
                        <div class="cart-product-image">
                            <img src="${escapeHtml(item.image)}" alt="" loading="lazy">
                        </div>
                        <div>
                        <strong>${escapeHtml(item.name)}</strong>
                            ${item.storage ? `<p>${escapeHtml(item.storage)}</p>` : ""}
                            <p>${money(item.price)} / sản phẩm</p>
                            <strong class="cart-line-total">
                                ${money(item.price * item.quantity)}
                            </strong>
                        </div>
                    </div>
                    <div class="quantity">
                        <button data-minus="${item.id}"
                            data-storage="${escapeHtml(item.storage || "")}"
                            aria-label="Giảm số lượng ${escapeHtml(item.name)}">−</button>
                        <span aria-label="Số lượng">${item.quantity}</span>
                        <button data-plus="${item.id}"
                            data-storage="${escapeHtml(item.storage || "")}"
                            aria-label="Tăng số lượng ${escapeHtml(item.name)}">+</button>
                        <button class="remove-button"
                            data-remove="${item.id}"
                            data-storage="${escapeHtml(item.storage || "")}"
                            aria-label="Xóa ${escapeHtml(item.name)}">Xóa</button>
                    </div>
                </div>
            `).join("")}
            `;
}

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.style.display = "block";

    toastTimer = setTimeout(() => {
        toast.style.display = "none";
    }, 2000);
}

function openAccessoryModal(subcategory = null) {
    const modal = document.getElementById("accessory-modal");
    const title = document.getElementById("accessory-modal-title");
    const productList = document.getElementById("accessory-modal-products");
    if (!modal || !title || !productList) return;

    lastFocusedElement = document.activeElement;

    const accessoryProducts = products.filter(product =>
        product.category === "Phụ kiện"
    );
    const filteredProducts = subcategory
        ? accessoryProducts.filter(product =>
            product.subcategory === subcategory)
        : accessoryProducts;

    title.textContent = subcategory || "Tất cả phụ kiện";
    productList.innerHTML = filteredProducts.map(product => `
        <article class="accessory-modal-card" data-product-detail="${product.id}">
            <div class="product-image">
                <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">
            </div>
            <h3>${escapeHtml(product.name)}</h3>
            <p class="description">${escapeHtml(product.description)}</p>
            <p class="price">${money(product.price)}</p>
            <button class="add-button" data-add="${product.id}">
                + Thêm vào giỏ
            </button>
        </article>
    `).join("");

    modal.hidden = false;
    document.body.classList.add("modal-open");

    const closeBtn = modal.querySelector(".accessory-modal-close");
    if (closeBtn) closeBtn.focus();
}

function closeAccessoryModal() {
    const modal = document.getElementById("accessory-modal");
    if (!modal || modal.hidden) return;

    modal.hidden = true;
    document.body.classList.remove("modal-open");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
    }
    lastFocusedElement = null;
}

async function openProductDetail(id) {
    const modal = document.getElementById("product-detail-modal");
    const content = document.getElementById("product-detail-content");
    if (!modal || !content) return;

    const localProduct = products.find(product => product.id === id);
    if (!localProduct) return;

    let product = localProduct;
    try {
        const response = await fetch(`/api/products/${id}`);
        if (response.ok) {
            const result = await response.json();
            if (result.success && result.data) product = result.data;
        }
    } catch (error) {
        console.warn("Không thể tải mô tả chi tiết mới nhất:", error.message);
    }

    lastProductDetailElement = document.activeElement;
    const description = product.description ||
        "Chưa có mô tả chi tiết cho sản phẩm này.";
    const detailCategory = product.subcategory || product.category;

    content.innerHTML = `
        <div class="product-detail-grid">
            <div class="product-detail-image">
                <img src="${escapeHtml(product.image || fallbackProductImage)}"
                    alt="${escapeHtml(product.name)}">
            </div>
            <div class="product-detail-info">
                <p class="product-detail-meta">${escapeHtml(detailCategory)}</p>
                <h2 id="product-detail-name">${escapeHtml(product.name)}</h2>
                <p class="product-detail-description">${escapeHtml(description)}</p>
                ${product.category === "iPhone" ? `
                    <label class="storage-label" for="detail-storage-${product.id}">
                        Dung lượng
                    </label>
                    <select class="storage-select" id="detail-storage-${product.id}"
                        data-storage="${product.id}">
                        ${iphoneStorageOptions.map(storage =>
                            `<option value="${storage}">${storage}</option>`
                        ).join("")}
                    </select>
                ` : ""}
                <p class="price">${money(getProductPrice(
                    product,
                    product.category === "iPhone" ? "128GB" : null
                ))}</p>
                <button class="add-button" data-add-detail="${product.id}">
                    + Thêm vào giỏ
                </button>
            </div>
        </div>
    `;

    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".product-detail-close").focus();
}

function closeProductDetail() {
    const modal = document.getElementById("product-detail-modal");
    if (!modal || modal.hidden) return;

    modal.hidden = true;
    document.body.classList.remove("modal-open");

    if (lastProductDetailElement &&
        typeof lastProductDetailElement.focus === "function") {
        lastProductDetailElement.focus();
    }
    lastProductDetailElement = null;
}

// Xử lý các nút bằng event delegation
document.addEventListener("click", event => {
    if (event.target.closest("[data-close-product-detail]")) {
        closeProductDetail();
        return;
    }

    if (event.target.closest("[data-close-accessories]")) {
        closeAccessoryModal();
        return;
    }

    const button = event.target.closest("button");
    if (!button) return;

    if (button.matches("[data-show-accessories]")) {
        openAccessoryModal();
        return;
    }

    if (button.matches("[data-accessory]")) {
        openAccessoryModal(button.dataset.accessory);
        return;
    }

    if (button.dataset.addDetail) {
        const id = Number(button.dataset.addDetail);
        const storageSelect = button.closest(".product-detail-info")
            ?.querySelector(".storage-select");
        addToCart(id, storageSelect ? storageSelect.value : null);
        closeProductDetail();
        return;
    }

    if (button.dataset.add) {
        const id = Number(button.dataset.add);
        const productCard = button.closest(".product-card");
        const storageSelect = productCard
            ? productCard.querySelector(".storage-select")
            : null;
        addToCart(id, storageSelect ? storageSelect.value : null);
        return;
    }

    if (button.dataset.minus) {
        changeQuantity(
            Number(button.dataset.minus),
            button.dataset.storage || null,
            -1
        );
    }

    if (button.dataset.plus) {
        changeQuantity(
            Number(button.dataset.plus),
            button.dataset.storage || null,
            1
        );
    }

    if (button.id === "remove-selected-cart") {
        const beforeCount = cart.length;
        cart = cart.filter(item => !item.selected);
        if (cart.length !== beforeCount) {
            saveCart();
            renderCart();
            showToast("Đã xóa các sản phẩm đã chọn.");
        }
        return;
    }

    if (button.dataset.remove) {
        removeFromCart(
            Number(button.dataset.remove),
            button.dataset.storage || null
        );
    }

    if (button.classList.contains("category")) {
        selectedCategory = button.dataset.category;

        document.querySelectorAll(".category").forEach(btn => {
            btn.classList.toggle("active", btn === button);
        });

        renderProducts();
    }
});

document.addEventListener("click", event => {
    if (event.target.closest("[data-add], [data-add-detail], select, button")) return;

    const detailCard = event.target.closest("[data-product-detail]");
    if (detailCard) {
        openProductDetail(Number(detailCard.dataset.productDetail));
    }
});

const searchInput = document.getElementById("search");
if (searchInput) {
    searchInput.addEventListener("input", renderProducts);
}

const sortPriceSelect = document.getElementById("sort-price");
if (sortPriceSelect) {
    sortPriceSelect.addEventListener("change", renderProducts);
}

document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    closeProductDetail();
    closeAccessoryModal();
});

document.addEventListener("change", event => {
    if (event.target.id === "select-all-cart") {
        const checked = event.target.checked;
        cart.forEach(item => {
            item.selected = checked;
        });
        saveCart();
        renderCart();
        return;
    }

    if (event.target.matches(".cart-select")) {
        const id = Number(event.target.dataset.select);
        const storage = event.target.dataset.storage || null;
        const item = cart.find(cartItem =>
            cartItem.id === id && cartItem.storage === storage
        );

        if (item) {
            item.selected = event.target.checked;
            saveCart();
            renderCart();
        }
        return;
    }

    if (!event.target.matches(".storage-select")) return;

    const productId = Number(event.target.dataset.storage);
    const product = products.find(item => item.id === productId);
    const card = event.target.closest(".product-card");
    const detail = event.target.closest(".product-detail-info");
    const price = card
        ? card.querySelector(".price")
        : detail?.querySelector(".price");

    if (product && price) {
        price.textContent = money(getProductPrice(product, event.target.value));
    }
});

async function loadProductsFromApi() {
    if (!window.location || !String(window.location.protocol || "").startsWith("http")) {
        return;
    }

    try {
        const response = await fetch("/api/products");
        if (!response.ok) return;

        const result = await response.json();
        if (!result || !result.success || !Array.isArray(result.data) || result.data.length === 0) {
            return;
        }

        products = result.data.map(item => ({
            id: Number(item.id),
            name: item.name,
            category: item.category || "Phụ kiện",
            subcategory: item.subcategory || null,
            price: Number(item.price),
            image: item.image || fallbackProductImage,
            description: item.description || ""
        }));

        cart = loadCart();
        saveCart();
        renderProducts();
        renderCart();
    } catch (error) {
        console.warn("Không thể tải sản phẩm từ API, đang dùng danh mục mặc định:", error.message);
    }
}

function buildLocalOrder(form, selectedItems) {
    return {
        code: "TS" + String(Date.now()).slice(-6),
        createdAt: new Date().toISOString(),
        status: "Chờ xác nhận (Demo)",
        customer: form.customer.value.trim(),
        phone: form.phone.value.trim(),
        address: form.address ? form.address.value.trim() : "",
        payment: form.payment ? form.payment.value : "Thanh toán khi nhận hàng (COD)",
        note: form.note ? form.note.value.trim() : "",
        items: selectedItems.map(({ name, storage, price, quantity }) => ({
            name,
            storage,
            price,
            quantity
        })),
        total: selectedItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        ),
        savedToServer: false
    };
}

// Gửi đơn hàng lên SQL Server qua POST /api/orders, tự động fallback cục bộ nếu backend offline
const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) {
    checkoutForm.addEventListener("submit", async event => {
        event.preventDefault();

        const selectedItems = cart.filter(item => item.selected);
        if (selectedItems.length === 0) {
            showToast("Vui lòng chọn sản phẩm muốn đặt hàng!");
            return;
        }

        const form = event.currentTarget;
        if (!form.reportValidity()) return;

        const submitButton = form.querySelector("button[type='submit']");
        const originalButtonText = submitButton ? submitButton.textContent : "";
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Đang gửi đơn hàng...";
        }

        const payload = {
            customer: form.customer.value.trim(),
            phone: form.phone.value.trim(),
            address: form.address ? form.address.value.trim() : "",
            payment: form.payment ? form.payment.value : "Thanh toán khi nhận hàng (COD)",
            note: form.note ? form.note.value.trim() : "",
            items: selectedItems.map(({ id, storage, quantity }) => ({
                id,
                storage,
                quantity
            }))
        };

        let savedOrder = null;

        try {
            if (window.location && String(window.location.protocol || "").startsWith("http")) {
                const response = await fetch("/api/orders", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload)
                });
                const result = await response.json().catch(() => null);

                if (response.ok && result && result.success && result.data) {
                    savedOrder = { ...result.data, savedToServer: true };
                } else if (response.status >= 400 && response.status < 500) {
                    showToast((result && result.message) || "Thông tin đơn hàng chưa hợp lệ.");
                    if (submitButton) {
                        submitButton.disabled = false;
                        submitButton.textContent = originalButtonText;
                    }
                    return;
                }
            }
        } catch (error) {
            console.warn("Không thể gửi đơn hàng lên backend, chuyển sang chế độ cục bộ:", error.message);
        }

        if (!savedOrder) {
            savedOrder = buildLocalOrder(form, selectedItems);
        }

        localStorage.setItem(lastOrderStorageKey, JSON.stringify(savedOrder));
        cart = cart.filter(item => !item.selected);
        saveCart();
        renderCart();

        const targetUrl = savedOrder.savedToServer
            ? `thank-you.html?code=${encodeURIComponent(savedOrder.code)}`
            : "thank-you.html";
        window.location.href = targetUrl;
    });
}

async function renderLastOrder() {
    const container = document.getElementById("order-summary");
    if (!container) return;

    let order = null;
    const orderCode = window.location && window.location.search
        ? new URLSearchParams(window.location.search).get("code")
        : null;

    if (orderCode && window.location && String(window.location.protocol || "").startsWith("http")) {
        try {
            const response = await fetch(`/api/orders/${encodeURIComponent(orderCode)}`);
            if (response.ok) {
                const result = await response.json();
                if (result && result.success && result.data) {
                    order = { ...result.data, savedToServer: true };
                    localStorage.setItem(lastOrderStorageKey, JSON.stringify(order));
                }
            }
        } catch (error) {
            console.warn("Không thể tải đơn hàng từ server, dùng bản lưu cục bộ:", error.message);
        }
    }

    if (!order) {
        const savedOrder = localStorage.getItem(lastOrderStorageKey);
        if (!savedOrder) return;

        try {
            order = JSON.parse(savedOrder);
        } catch (error) {
            console.error("Không thể đọc thông tin đơn hàng gần nhất:", error);
            return;
        }
    }

    if (!order || !Array.isArray(order.items) || order.items.length === 0) {
        return;
    }

    const formattedTime = order.createdAt
        ? new Date(order.createdAt).toLocaleString("vi-VN")
        : "";
    const badgeClass = order.savedToServer ? "server" : "demo";
    const badgeLabel = order.savedToServer
        ? "Đã lưu SQL Server"
        : "Lưu cục bộ (Demo)";

    const noteEl = document.getElementById("thank-you-note");
    if (noteEl && order.savedToServer) {
        noteEl.textContent = "Đơn hàng của bạn đã được ghi nhận vào cơ sở dữ liệu SQL Server.";
    }

    container.innerHTML = `
        <div class="order-summary-header">
            <strong>Mã đơn: <span class="order-code">#${escapeHtml(order.code)}</span></strong>
            <span class="order-source-badge ${badgeClass}">${badgeLabel}</span>
            <span>${escapeHtml(formattedTime)}</span>
        </div>
        <div class="order-meta">
            <div><span>Khách hàng:</span> ${escapeHtml(order.customer)}</div>
            <div><span>Số điện thoại:</span> ${escapeHtml(order.phone)}</div>
            ${order.address ? `<div><span>Địa chỉ:</span> ${escapeHtml(order.address)}</div>` : ""}
            ${order.payment ? `<div><span>Thanh toán:</span> ${escapeHtml(order.payment)}</div>` : ""}
            ${order.note ? `<div><span>Ghi chú:</span> ${escapeHtml(order.note)}</div>` : ""}
        </div>
        <ul class="order-items-list">
            ${order.items.map(item => `
                <li>
                    <span>
                        ${escapeHtml(item.name)}${item.storage ? ` (${escapeHtml(item.storage)})` : ""} × ${Number(item.quantity)}
                    </span>
                    <strong>${money(Number(item.price) * Number(item.quantity))}</strong>
                </li>
            `).join("")}
        </ul>
        <div class="order-summary-total">
            <span>Tổng thanh toán</span>
            <strong>${money(Number(order.total))}</strong>
        </div>
    `;
    container.hidden = false;
}

document.addEventListener("error", event => {
    const target = event.target;
    if (target instanceof HTMLImageElement && !target.dataset.fallbackApplied) {
        target.dataset.fallbackApplied = "true";
        target.src = fallbackProductImage;
    }
}, true);

renderProducts();
renderCart();
renderLastOrder();
loadProductsFromApi();
