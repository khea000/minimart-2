// =========================
// DATA PRODUK DUMMY
// =========================
const products = [
    { id: 1, name: "Sepatu Sneakers", price: 250000, category: "Fashion", image: "https://placehold.co/400x400?text=Sepatu", description: "Sepatu nyaman untuk aktivitas sehari-hari." },
    { id: 2, name: "Tas Ransel", price: 180000, category: "Fashion", image: "https://placehold.co/400x400?text=Tas", description: "Tas ransel kuat dan tahan lama." },
    { id: 3, name: "Jam Tangan", price: 350000, category: "Aksesoris", image: "https://placehold.co/400x400?text=Jam", description: "Jam tangan elegan dan modis." },
    { id: 4, name: "Headphone", price: 500000, category: "Elektronik", image: "https://placehold.co/400x400?text=Headphone", description: "Headphone dengan suara jernih." }
];

const productGrid = document.getElementById("product-grid");
const loader = document.getElementById("loader");
const errorMessage = document.getElementById("error-message");

// =========================
// RENDER PRODUK
// =========================
function renderProducts() {
    productGrid.innerHTML = "";
    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer";
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="w-full h-56 object-cover">
            <div class="p-4">
                <span class="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full">${product.category}</span>
                <h3 class="text-lg font-semibold mt-2 text-gray-800">${product.name}</h3>
                <p class="text-blue-600 text-xl font-bold mt-1">Rp ${product.price.toLocaleString()}</p>
            </div>
        `;
        card.addEventListener("click", () => openProductModal(product));
        productGrid.appendChild(card);
    });

    loader.style.display = "none";
}

// =========================
// MODAL PRODUK
// =========================
const productModal = document.getElementById("productModal");
const modalTitle = document.getElementById("modal-product-name");
const modalImage = document.getElementById("modal-image");
const modalPrice = document.getElementById("modal-price");
const modalDescription = document.getElementById("modal-description");
const modalCategory = document.getElementById("modal-category");
const modalQuantity = document.getElementById("modal-quantity");
let selectedProduct = null;

function openProductModal(product) {
    selectedProduct = product;
    modalTitle.textContent = product.name;
    modalImage.src = product.image;
    modalPrice.textContent = `Rp ${product.price.toLocaleString()}`;
    modalDescription.textContent = product.description;
    modalCategory.textContent = product.category;
    modalQuantity.value = 1;
    productModal.classList.remove("hidden");
}

document.getElementById("closeModalBtn").addEventListener("click", () => {
    productModal.classList.add("hidden");
});

// =========================
// KERANJANG
// =========================
let cart = [];
const cartModal = document.getElementById("cartModal");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const cartCountDesktop = document.getElementById("cart-count-desktop");

function updateCartUI() {
    cartItemsContainer.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        const cartItem = document.createElement("div");
        cartItem.className = "flex justify-between items-center py-3";
        cartItem.innerHTML = `
            <div>
                <h4 class="font-semibold text-gray-800">${item.name}</h4>
                <p class="text-sm text-gray-500">Rp ${item.price.toLocaleString()} x ${item.quantity}</p>
            </div>
            <button class="text-red-600 hover:text-red-800" data-index="${index}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    cartTotalEl.textContent = `Rp ${total.toLocaleString()}`;
    cartCount.textContent = cart.length;
    cartCountDesktop.textContent = cart.length;

    document.querySelectorAll('[data-index]').forEach(btn => {
        btn.addEventListener("click", e => {
            const index = e.currentTarget.getAttribute("data-index");
            cart.splice(index, 1);
            updateCartUI();
        });
    });
}

// tombol tambah ke keranjang
document.getElementById("modal-add-to-cart").addEventListener("click", () => {
    if (selectedProduct) {
        const quantity = parseInt(modalQuantity.value);
        const existing = cart.find(item => item.id === selectedProduct.id);
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ ...selectedProduct, quantity });
        }
        productModal.classList.add("hidden");
        showToast("Produk ditambahkan ke keranjang");
        updateCartUI();
    }
});

// =========================
// MODAL KERANJANG
// =========================
const openCartBtn = document.getElementById("openCartBtn");
const openCartBtnDesktop = document.getElementById("openCartBtnDesktop");
const closeCartBtn = document.getElementById("closeCartBtn");

if (openCartBtn) openCartBtn.addEventListener("click", () => cartModal.classList.remove("hidden"));
if (openCartBtnDesktop) openCartBtnDesktop.addEventListener("click", () => cartModal.classList.remove("hidden"));
if (closeCartBtn) closeCartBtn.addEventListener("click", () => cartModal.classList.add("hidden"));

// =========================
// TOAST
// =========================
function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "bg-green-600 text-white px-4 py-2 rounded-lg shadow mb-2 animate-fade-in";
    toast.textContent = message;
    document.getElementById("toast-container").appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// =========================
// CHECKOUT
// =========================
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutSection = document.getElementById("checkoutSection");
const backToCartBtn = document.getElementById("backToCartBtn");

checkoutBtn.addEventListener("click", () => {
    checkoutSection.classList.add("hidden");
    checkoutForm.classList.remove("hidden");
});

backToCartBtn.addEventListener("click", () => {
    checkoutForm.classList.add("hidden");
    checkoutSection.classList.remove("hidden");
});

checkoutForm.addEventListener("submit", e => {
    e.preventDefault();
    if (cart.length === 0) return alert("Keranjang masih kosong!");

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const address = document.getElementById("customerAddress").value;

    let pesan = `Halo, saya ingin memesan:\n\n`;
    cart.forEach(item => {
        pesan += `- ${item.name} x ${item.quantity} = Rp ${(item.price * item.quantity).toLocaleString()}\n`;
    });

    pesan += `\nTotal: ${cartTotalEl.textContent}`;
    pesan += `\n\nNama: ${name}\nTelepon: ${phone}\nAlamat: ${address}`;

    const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(pesan)}`;
    window.open(waUrl, "_blank");

    cart = [];
    updateCartUI();
    checkoutForm.reset();
    checkoutForm.classList.add("hidden");
    checkoutSection.classList.remove("hidden");
    cartModal.classList.add("hidden");
});

// =========================
// INIT
// =========================
renderProducts();
updateCartUI();
document.getElementById("year").textContent = new Date().getFullYear();
