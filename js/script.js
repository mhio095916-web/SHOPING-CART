const products = [
    {
        id: 1,
        title: "Oppo Reno 7 Gold",
        desc: "Ultra-slim smartphone with 64MP camera and 90Hz AMOLED.",
        color: "gold, copper, black",
        imageUrl: "img/oppo_reno7.jpg",
        price: 349
    },
    {
        id: 2,
        title: "iPhone 15 Pro Max Gold",
        desc: "Titanium flagship with A17 Pro and gold accents.",
        color: "gold, copper, natural titanium",
        imageUrl: "img/iphone15_pro.jpg",
        price: 1199
    },
    {
        id: 3,
        title: "Apple Watch Ultra Gold",
        desc: "Rugged 49mm titanium smartwatch with custom gold detailing.",
        color: "gold, copper, titanium",
        imageUrl: "img/apple_watch_ultra.jpg",
        price: 899
    },
    {
        id: 4,
        title: "MacBook Pro 16 M3 Max",
        desc: "Pro laptop with M3 Max and XDR display.",
        color: "gold, copper, space black",
        imageUrl: "img/macbook_pro.jpg",
        price: 3499
    },
    {
        id: 5,
        title: "AirPods Max Copper Gold",
        desc: "Noise-canceling over-ear headphones with copper-gold earcups.",
        color: "copper, gold, space grey",
        imageUrl: "img/airpods_max.jpg",
        price: 549
    },
    {
        id: 6,
        title: "Samsung Galaxy S24 Ultra",
        desc: "Galaxy AI smartphone with S Pen and 200MP.",
        color: "gold, copper, titanium black",
        imageUrl: "img/s24_ultra.jpg",
        price: 1299
    },
    {
        id: 7,
        title: "PlayStation 5 Gold Edition",
        desc: "Custom gold-plated console with ultra-fast SSD and 4K.",
        color: "gold, copper, obsidian black",
        imageUrl: "img/ps5_gold.jpg",
        price: 799
    },
    {
        id: 8,
        title: "Sony WH-1000XM5 Gold",
        desc: "Wireless noise-canceling headphones with 30-hour battery life.",
        color: "gold, copper, matte black",
        imageUrl: "img/sony_xm5.jpg",
        price: 399
    },
    {
        id: 9,
        title: "iPad Pro 12.9 M2 Gold",
        desc: "M2 tablet with XDR display and gold finish.",
        color: "gold, copper, space grey",
        imageUrl: "img/ipad_pro.jpg",
        price: 1099
    },
    {
        id: 10,
        title: "ASUS ROG Zephyrus Gold",
        desc: "Ultra-thin RTX gaming laptop with gold-copper cooling vents.",
        color: "gold, copper, eclipse grey",
        imageUrl: "img/asus_rog.jpg",
        price: 2499
    },
    {
        id: 11,
        title: "Huawei Watch Ultimate Gold",
        desc: "Luxury liquid-metal smartwatch with 18K gold bezel.",
        color: "gold, copper, titanium",
        imageUrl: "img/Huawei_Watch.jpg",
        price: 799
    },
    {
        id: 12,
        title: "iPad Pro M4 Copper Gold",
        desc: "Ultra-thin M4 tablet with Tandem OLED XDR display.",
        color: "copper, gold, space grey",
        imageUrl: "img/iPad_Copper.jpg",
        price: 1299
    }
];

const fallbackSvg = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
        <rect width="400" height="300" fill="#141414"/>
        <rect x="14" y="14" width="372" height="272" rx="14" fill="none" stroke="#B87333" stroke-width="2"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#FFD700" font-family="sans-serif" font-size="22" font-weight="bold">LUXURY ITEM</text>
    </svg>
`);

let cartItems = [];
try {
    const saved = localStorage.getItem("LuxuryCartItems");
    cartItems = saved ? JSON.parse(saved) : [];
} catch {
    cartItems = [];
}

const gridContainer = document.querySelector(".grid-container");
const searchInput = document.querySelector(".input_search");
const filterSelect = document.getElementById("filterSelect");
const badgeEl = document.getElementById("badge");
const miniCartDropdown = document.getElementById("miniCartDropdown");
const viewProductEl = document.getElementById("view_product");
const miniCartTotalEl = document.getElementById("miniCartTotal");
const fullCartListEl = document.getElementById("fullCartList");
const cartTotalDisplayEl = document.getElementById("cartTotalDisplay");
const userInfoEl = document.getElementById("user_info");
const userNameEl = document.getElementById("user");
const linksEl = document.getElementById("links");
const loginModalEl = document.getElementById("loginModal");
const loginInputEl = document.getElementById("loginUsernameInput");

function showToast(message) {
    const toast = document.getElementById("toastBox");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2400);
}

function syncUserHeader() {
    const username = localStorage.getItem("username");
    if (username && username.trim() !== "") {
        if (linksEl) linksEl.style.display = "none";
        if (userInfoEl) userInfoEl.style.display = "flex";
        if (userNameEl) userNameEl.textContent = "Hello, " + username.trim();
    } else {
        if (linksEl) linksEl.style.display = "flex";
        if (userInfoEl) userInfoEl.style.display = "none";
    }
}

function openLoginModal() {
    window.location = ""
}

function closeLoginModal() {
    if (loginModalEl) loginModalEl.style.display = "none";
}

function saveQuickLogin() {
    const nameVal = loginInputEl ? loginInputEl.value.trim() : "";
    if (!nameVal) {
        showToast("Please enter your name first.");
        return;
    }
    localStorage.setItem("username", nameVal);
    syncUserHeader();
    closeLoginModal();
    showToast("Welcome, " + nameVal + "!");
}




function Logout() {
    localStorage.clear()
    setTimeout(() => {
        window.location = "signup.html"
    }, 1000);
}

function saveCart() {
    localStorage.setItem("LuxuryCartItems", JSON.stringify(cartItems));
}

function getTotalCount() {
    return cartItems.reduce((acc, item) => acc + Number(item.qty || 1), 0);
}

function getTotalPrice() {
    return cartItems.reduce((acc, item) => acc + Number(item.price) * Number(item.qty || 1), 0);
}

function renderProducts(list = products) {
    if (!gridContainer) return;

    if (!list.length) {
        gridContainer.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:36px;color:#FFD700;font-size:22px;">
                No products match your search or filter.
            </div>
        `;
        return;
    }

    gridContainer.innerHTML = list.map((item) => `
        <div class="grid-item">
            <div class="product_item">
                <img class="product_item_img" src="${item.imageUrl}" alt="${item.title}" onerror="this.src='${fallbackSvg}'">
                <div class="contaner_product_item">
                    <div class="product_item_desc">
                        <h2>${item.title}</h2>
                        <p>${item.desc}</p>
                        <span>Colors: ${item.color}</span>
                    </div>
                    <div class="product_item_action">
                        <button type="button" class="add_to_cart" onclick="addtocart(${item.id})">Add To Cart</button>
                        <div class="price">
                            <span class="pric-btn">Price</span>
                            <span class="price_cout">${item.price}$</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

function renderCartUI() {
    const totalCount = getTotalCount();
    const totalPrice = getTotalPrice();

    if (badgeEl) {
        if (totalCount > 0) {
            badgeEl.style.display = "flex";
            badgeEl.textContent = totalCount;
        } else {
            badgeEl.style.display = "none";
            badgeEl.textContent = "";
        }
    }

    if (miniCartTotalEl) {
        miniCartTotalEl.textContent = totalPrice + "$";
    }

    if (viewProductEl) {
        if (!cartItems.length) {
            viewProductEl.innerHTML = `<p style="color:#D48355;font-size:15px;padding:6px 0;">Your cart is empty.</p>`;
        } else {
            viewProductEl.innerHTML = cartItems.map((item) => `
                <div class="mini_cart_row">
                    <span>${item.title} × ${item.qty}</span>
                    <strong>${item.price * item.qty}$</strong>
                </div>
            `).join("");
        }
    }

    if (cartTotalDisplayEl) {
        cartTotalDisplayEl.textContent = `Total Price: ${totalPrice}$ (${totalCount} Products)`;
    }

    if (fullCartListEl) {
        if (!cartItems.length) {
            fullCartListEl.innerHTML = `<p style="text-align:center;color:#D48355;font-size:20px;padding:24px;">No items in your cart yet. Click "Add To Cart" on any product above.</p>`;
        } else {
            fullCartListEl.innerHTML = cartItems.map((item) => `
                <div class="cart_row_item">
                    <div class="cart_row_info">
                        <img src="${item.imageUrl}" alt="${item.title}" onerror="this.src='${fallbackSvg}'">
                        <div>
                            <div class="cart_row_title">${item.title}</div>
                            <div class="cart_row_meta">Unit: ${item.price}$ | Subtotal: ${item.price * item.qty}$</div>
                        </div>
                    </div>
                    <div class="cart_row_controls">
                        <button type="button" class="qty_btn" onclick="changeQty(${item.id}, -1)">-</button>
                        <span class="qty_value">${item.qty}</span>
                        <button type="button" class="qty_btn" onclick="changeQty(${item.id}, 1)">+</button>
                        <button type="button" class="remove_item_btn" onclick="removeItem(${item.id})">Remove</button>
                    </div>
                </div>
            `).join("");
        }
    }
}

function addtocart(id) {
    const username = localStorage.getItem("username");
    if (!username || username.trim() === "") {
        setTimeout(() => {
            window.location = "signup.html"
        }, 100);
    } else {
        const chosen = products.find((p) => p.id === id);
        if (!chosen) return;

        const existing = cartItems.find((item) => item.id === id);
        if (existing) {
            existing.qty += 1;
        } else {
            cartItems.push({ ...chosen, qty: 1 });
        }
        saveCart();
        renderCartUI();
        showToast(`Added "${chosen.title}" to cart.`);
    }
}

function changeQty(id, delta) {
    const target = cartItems.find((item) => item.id === id);
    if (!target) return;
    target.qty += delta;
    if (target.qty <= 0) {
        cartItems = cartItems.filter((item) => item.id !== id);
    }
    saveCart();
    renderCartUI();
}

function removeItem(id) {
    cartItems = cartItems.filter((item) => item.id !== id);
    saveCart();
    renderCartUI();
    showToast("Item removed from cart.");
}

function clearAllCart() {
    cartItems = [];
    saveCart();
    renderCartUI();
    showToast("Cart cleared.");
}

function toggleMiniCart() {
    if (!miniCartDropdown) return;
    const isShown = miniCartDropdown.style.display === "block";
    miniCartDropdown.style.display = isShown ? "none" : "block";
}

function scrollToCart() {
    if (miniCartDropdown) miniCartDropdown.style.display = "none";
    const section = document.getElementById("cart-section");
    if (section) section.scrollIntoView({ behavior: "smooth" });
}

function printInvoice() {
    if (!cartItems.length) {
        showToast("Your cart is empty.");
        return;
    }
    window.print();
}

function applySearchAndFilter() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const mode = filterSelect ? filterSelect.value : "all";

    let filtered = products.filter((item) =>
        item.title.toLowerCase().includes(query) ||
        item.color.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query)
    );

    if (mode === "price-asc") {
        filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (mode === "price-desc") {
        filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (mode === "name") {
        filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }

    renderProducts(filtered);
}

function searchproduct() {
    applySearchAndFilter();
}

function filterproduct() {
    applySearchAndFilter();
}

function handleContactSubmit(event) {
    event.preventDefault();
    showToast("Thank you! Your message has been sent.");
    event.target.reset();
}

syncUserHeader();
renderProducts(products);
renderCartUI();