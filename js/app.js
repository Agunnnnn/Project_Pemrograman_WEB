// Data Dummy Produk (Bisa kamu tambah atau ubah sesuai kebutuhan)
const products = [
    {
        id: 1,
        name: "Beras Premium Pandan Wangi",
        category: "Bahan Pokok",
        price: 74500,
        sizes: ["5 kg", "10 kg", "25 kg"],
        image: "img/beras-premium.jpg",
        description: "Beras pulen berkualitas tinggi dengan aroma pandan alami, bersih tanpa pemutih dan cocok untuk hidangan keluarga."
    },
    {
        id: 2,
        name: "Minyak Goreng Sawit Kemasan",
        category: "Bahan Pokok",
        price: 36000,
        sizes: ["1 Liter", "2 Liter", "5 Liter"],
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=700&q=80",
        description: "Minyak goreng jernih hasil penyaringan ganda, kaya vitamin E dan tahan panas untuk menggoreng lebih renyah."
    },
    {
        id: 3,
        name: "Gula Pasir Putih Kristal",
        category: "Bahan Pokok",
        price: 17500,
        sizes: ["500 g", "1 kg", "2 kg"],
        image: "img/gula-pasir.jpg",
        description: "Gula tebu murni berbutir halus dan manis alami, pas untuk minuman hangat maupun bahan membuat kue."
    },
    {
        id: 4,
        name: "Telur Ayam Negeri Segar",
        category: "Bahan Pokok",
        price: 29000,
        sizes: ["500 g", "1 kg", "1 Tray"],
        image: "img/telur-ayam.jpg",
        description: "Telur ayam negeri pilihan langsung dari peternakan setiap pagi, cangkang bersih dan kuning telur pekat."
    },
    {
        id: 5,
        name: "Tepung Terigu Serbaguna",
        category: "Bumbu & Dapur",
        price: 13500,
        sizes: ["500 g", "1 kg"],
        image: "img/tepung-terigu.jpg",
        description: "Tepung terigu protein sedang yang serbaguna untuk gorengan renyah, kue basah, roti, dan mie rumahan."
    },
    {
        id: 6,
        name: "Garam Halus Beryodium",
        category: "Bumbu & Dapur",
        price: 5500,
        sizes: ["250 g", "500 g"],
        image: "img/garam-halus.jpg",
        description: "Garam dapur halus putih bersih yang diperkaya yodium untuk menyempurnakan cita rasa masakan sehari-hari."
    },
    {
        id: 7,
        name: "Kecap Manis Kedelai Hitam",
        category: "Bumbu & Dapur",
        price: 21500,
        sizes: ["275 ml", "520 ml", "700 ml"],
        image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=700&q=80",
        description: "Kecap manis kental dari fermentasi kedelai hitam pilihan dan gula kelapa murni untuk tumisan dan bakaran."
    },
    {
        id: 8,
        name: "Kopi Bubuk Robusta Nusantara",
        category: "Minuman & Kopi",
        price: 26000,
        sizes: ["165 g", "350 g"],
        image: "img/kopi-bubuk.jpg",
        description: "Kopi bubuk hitam murni dari biji robusta sangrai medium-dark dengan aroma kuat dan rasa mantap."
    },
    {
        id: 9,
        name: "Teh Celup Melati Wangi",
        category: "Minuman & Kopi",
        price: 12000,
        sizes: ["25 Kantong", "50 Kantong"],
        image: "img/teh-celup.jpg",
        description: "Perpaduan daun teh hijau pilihan dan bunga melati segar yang menghasilkan seduhan harum dan menenangkan."
    },
    {
        id: 10,
        name: "Susu Kental Manis Putih",
        category: "Minuman & Kopi",
        price: 14500,
        sizes: ["370 g", "490 g"],
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=700&q=80",
        description: "Krimer kental manis gurih yang cocok untuk campuran kopi, teh tarik, es buah, maupun topping roti."
    },
    {
        id: 11,
        name: "Mie Instan Goreng Spesial",
        category: "Rumah Tangga",
        price: 15500,
        sizes: ["1 Bungkus", "5 Bungkus", "1 Dus"],
        image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=700&q=80",
        description: "Mie instan kenyal lengkap dengan bumbu gurih, kecap manis, minyak bawang, dan bawang goreng renyah."
    },
    {
        id: 12,
        name: "Sabun Cuci Piring Ekstrak Jeruk",
        category: "Rumah Tangga",
        price: 16500,
        sizes: ["400 ml", "780 ml"],
        image: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=700&q=80",
        description: "Cairan pencuci piring konsentrat dengan ekstrak jeruk nipis yang ampuh mengangkat lemak membandel."
    }
];

// State Keranjang (menggunakan localStorage agar data tidak hilang saat di-refresh)
let cart = JSON.parse(localStorage.getItem("tokosembakobima_cart")) || [];

// Format Rupiah
function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(number);
}

// Render Katalog Produk
function renderProducts(filterCategory = "all", searchQuery = "") {
    const productListEl = document.getElementById("product-list");
    productListEl.innerHTML = "";

    const filtered = products.filter(product => {
        const matchCategory = filterCategory === "all" || product.category === filterCategory;
        const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
        productListEl.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="bi bi-search fs-1 text-muted"></i>
                <h5 class="mt-3 text-muted">Produk tidak ditemukan</h5>
            </div>
        `;
        return;
    }

    filtered.forEach(product => {
        const sizeRange = `${product.sizes[0]} - ${product.sizes[product.sizes.length - 1]}`;
        const col = document.createElement("div");
        col.className = "col-sm-6 col-lg-4";
        col.innerHTML = `
            <div class="card h-100 product-card" onclick="showProductDetail(${product.id})">
                <div class="product-img-wrapper position-relative">
                    <span class="product-category-pill position-absolute top-0 start-0 m-3">${product.category}</span>
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="card-body p-4 d-flex flex-column">
                    <h5 class="card-title fw-bold mb-1">${product.name}</h5>
                    <p class="product-price mb-1">${formatRupiah(product.price)}</p>
                    <p class="text-secondary small mb-2"><i class="bi bi-rulers me-1"></i>Ukuran: ${sizeRange}</p>
                    <p class="card-text text-secondary small flex-grow-1">${product.description}</p>
                    <div class="d-flex gap-2 mt-3">
                        <button type="button" class="btn btn-card-detail btn-sm py-2 flex-grow-1" onclick="event.stopPropagation(); showProductDetail(${product.id})">
                            Detail
                        </button>
                        <button type="button" class="btn btn-card-cart btn-sm py-2 flex-grow-1" onclick="event.stopPropagation(); addToCart(${product.id})">
                            <i class="bi bi-bag-plus me-1"></i> Keranjang
                        </button>
                    </div>
                </div>
            </div>
        `;
        productListEl.appendChild(col);
    });
}

// Tampilkan Modal Detail Produk
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let selectedSize = product.sizes[0];

    document.getElementById("modal-product-img").src = product.image;
    document.getElementById("modal-product-category").textContent = product.category;
    document.getElementById("modal-product-name").textContent = product.name;
    document.getElementById("modal-product-price").textContent = formatRupiah(product.price);
    document.getElementById("modal-product-desc").textContent = product.description;

    const sizesContainer = document.getElementById("modal-product-sizes");
    sizesContainer.innerHTML = product.sizes.map((size, index) => `
        <button type="button" class="btn size-option-btn ${index === 0 ? "active" : ""}" data-size="${size}">
            ${size}
        </button>
    `).join("");

    sizesContainer.querySelectorAll(".size-option-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            sizesContainer.querySelectorAll(".size-option-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedSize = btn.dataset.size;
        });
    });

    const addBtn = document.getElementById("modal-add-cart-btn");
    addBtn.onclick = () => {
        addToCart(product.id, selectedSize);
        const modalEl = document.getElementById("productDetailModal");
        bootstrap.Modal.getInstance(modalEl).hide();
    };

    const modal = new bootstrap.Modal(document.getElementById("productDetailModal"));
    modal.show();
}

// Tambah ke Keranjang
function addToCart(productId, selectedSize = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const size = selectedSize || product.sizes[0];
    const existingItem = cart.find(item => item.id === productId && (item.size || product.sizes[0]) === size);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, size, qty: 1 });
    }

    saveAndRenderCart();
    showToast(`"${product.name}" (Ukuran ${size}) ditambahkan ke keranjang!`);
}

// Ubah Jumlah Item di Keranjang
function updateQty(productId, size, change) {
    const itemIndex = cart.findIndex(item => item.id === productId && (item.size || "-") === size);
    if (itemIndex === -1) return;

    cart[itemIndex].qty += change;
    if (cart[itemIndex].qty <= 0) {
        cart.splice(itemIndex, 1);
    }

    saveAndRenderCart();
}

// Hapus Item dari Keranjang
function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && (item.size || "-") === size));
    saveAndRenderCart();
}

// Simpan ke LocalStorage dan Render Ulang Keranjang
function saveAndRenderCart() {
    localStorage.setItem("tokosembakobima_cart", JSON.stringify(cart));
    renderCart();
}

// Render Tampilan Offcanvas Keranjang
function renderCart() {
    const container = document.getElementById("cart-items-container");
    const badge = document.getElementById("cart-badge");
    const totalEl = document.getElementById("cart-total-price");
    const checkoutBtn = document.getElementById("checkout-btn");

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    badge.textContent = totalItems;
    const mobileBadge = document.getElementById("cart-badge-mobile");
    const railBadge = document.getElementById("rail-cart-badge");
    if (mobileBadge) mobileBadge.textContent = totalItems;
    if (railBadge) railBadge.textContent = totalItems;
    totalEl.textContent = formatRupiah(totalPrice);
    checkoutBtn.disabled = cart.length === 0;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5 text-muted">
                <i class="bi bi-cart-x fs-1"></i>
                <p class="mt-2 mb-0">Keranjang belanja masih kosong.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cart.map(item => {
        const itemSize = item.size || "-";
        return `
        <div class="d-flex align-items-center gap-3 border-bottom py-3">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="flex-grow-1">
                <h6 class="mb-0 fw-bold small">${item.name}</h6>
                <div class="text-secondary small">Ukuran: <strong>${itemSize}</strong></div>
                <span class="text-accent small fw-semibold">${formatRupiah(item.price)}</span>
                <div class="d-flex align-items-center gap-2 mt-1">
                    <button class="btn btn-outline-secondary btn-sm py-0 px-2" onclick="updateQty(${item.id}, '${itemSize}', -1)">-</button>
                    <span class="small fw-bold">${item.qty}</span>
                    <button class="btn btn-outline-secondary btn-sm py-0 px-2" onclick="updateQty(${item.id}, '${itemSize}', 1)">+</button>
                </div>
            </div>
            <button class="btn btn-sm text-danger" onclick="removeFromCart(${item.id}, '${itemSize}')" title="Hapus">
                <i class="bi bi-trash"></i>
            </button>
        </div>
    `;
    }).join("");
}

// Tampilkan Notifikasi Toast
function showToast(message) {
    const toastEl = document.getElementById("liveToast");
    document.getElementById("toast-message").textContent = message;
    const toast = new bootstrap.Toast(toastEl, { delay: 2000 });
    toast.show();
}

// Event Listeners
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    renderCart();

    const searchInput = document.getElementById("search-input");
    const categoryFilter = document.getElementById("category-filter");
    const pillButtons = document.querySelectorAll(".pill-filter[data-category]");

    function syncCategorySelection(category) {
        categoryFilter.value = category;
        pillButtons.forEach(btn => {
            btn.classList.toggle("active", btn.dataset.category === category);
        });
        renderProducts(category, searchInput.value);
    }

    searchInput.addEventListener("input", () => {
        renderProducts(categoryFilter.value, searchInput.value);
    });

    categoryFilter.addEventListener("change", () => {
        syncCategorySelection(categoryFilter.value);
    });

    pillButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            syncCategorySelection(btn.dataset.category);
        });
    });

    document.querySelectorAll("[data-footer-category]").forEach(link => {
        link.addEventListener("click", () => {
            syncCategorySelection(link.dataset.footerCategory);
        });
    });

    const newsletterForm = document.getElementById("newsletter-form");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            e.target.reset();
            showToast("Terima kasih! Kamu sudah terdaftar di newsletter Toko Sembako Bima.");
        });
    }

    // Buka Modal Checkout
    document.getElementById("checkout-btn").addEventListener("click", () => {
        const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        document.getElementById("checkout-summary-total").textContent = formatRupiah(totalPrice);

        const offcanvasEl = document.getElementById("cartOffcanvas");
        bootstrap.Offcanvas.getInstance(offcanvasEl).hide();

        const checkoutModal = new bootstrap.Modal(document.getElementById("checkoutModal"));
        checkoutModal.show();
    });

    // Proses Submit Checkout (dengan simulasi loading pembayaran)
    document.getElementById("checkout-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const buyerName = document.getElementById("buyer-name").value;
        const paymentMethod = document.getElementById("payment-method").value;
        const totalPaid = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

        const confirmBtn = document.getElementById("confirm-order-btn");
        const cancelBtn = document.getElementById("cancel-order-btn");
        const originalBtnHTML = confirmBtn.innerHTML;

        confirmBtn.disabled = true;
        cancelBtn.disabled = true;
        confirmBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Memproses Pembayaran...`;

        setTimeout(() => {
            cart = [];
            saveAndRenderCart();

            const checkoutModalEl = document.getElementById("checkoutModal");
            bootstrap.Modal.getInstance(checkoutModalEl).hide();
            e.target.reset();

            confirmBtn.disabled = false;
            cancelBtn.disabled = false;
            confirmBtn.innerHTML = originalBtnHTML;

            document.getElementById("success-buyer-name").textContent = buyerName;
            document.getElementById("success-payment-method").textContent = paymentMethod;
            document.getElementById("success-total-paid").textContent = formatRupiah(totalPaid);

            const successModal = new bootstrap.Modal(document.getElementById("paymentSuccessModal"));
            successModal.show();
            showToast("Pembayaran berhasil! Pesananmu sedang diproses.");
        }, 1500);
    });

    // Mobile Liquid Rail Side Navigation
    const liquidRail = document.getElementById("mobileLiquidRail");
    const railToggleBtn = document.getElementById("rail-toggle-btn");
    const railIndicator = document.querySelector(".liquid-rail-indicator");
    const railItems = document.querySelectorAll(".liquid-rail-item[data-rail-target]");

    function moveRailIndicator(activeItem) {
        if (!railIndicator || !activeItem) return;
        railIndicator.style.transform = `translateY(${activeItem.offsetTop}px)`;
        railIndicator.style.height = `${activeItem.offsetHeight}px`;
    }

    function setActiveRailSection(targetId) {
        railItems.forEach(item => {
            const isMatch = item.dataset.railTarget === targetId;
            item.classList.toggle("active", isMatch);
            if (isMatch) moveRailIndicator(item);
        });
        document.querySelectorAll("#navbarNav .nav-link").forEach(link => {
            const href = link.getAttribute("href");
            link.classList.toggle("active", href === `#${targetId}`);
        });
    }

    if (liquidRail && railItems.length > 0) {
        const initialActive = document.querySelector(".liquid-rail-item.active[data-rail-target]") || railItems[0];
        moveRailIndicator(initialActive);

        function collapseMobileRail() {
            if (!liquidRail.classList.contains("expanded")) return;
            liquidRail.classList.remove("expanded");
            if (railToggleBtn) railToggleBtn.setAttribute("aria-expanded", "false");
            const activeItem = document.querySelector(".liquid-rail-item.active[data-rail-target]");
            setTimeout(() => moveRailIndicator(activeItem), 50);
        }

        railItems.forEach(item => {
            item.addEventListener("click", (e) => {
                if (item.id === "rail-katalog-btn") {
                    e.preventDefault();
                }
                setActiveRailSection(item.dataset.railTarget);
                collapseMobileRail();
            });
        });

        liquidRail.querySelectorAll(".liquid-rail-cart, .liquid-rail-theme").forEach(btn => {
            btn.addEventListener("click", collapseMobileRail);
        });

        document.addEventListener("click", (e) => {
            if (!liquidRail.contains(e.target)) {
                collapseMobileRail();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                collapseMobileRail();
            }
        });

        // Mobile Katalog Bottom Sheet
        const sheetListEl = document.getElementById("sheet-product-list");
        const sheetSearchInput = document.getElementById("sheet-search-input");
        const sheetPillButtons = document.querySelectorAll(".sheet-pill-filter");
        let activeSheetCategory = "all";

        function renderSheetProducts(filterCategory = "all", searchQuery = "") {
            if (!sheetListEl) return;
            const filtered = products.filter(product => {
                const matchCategory = filterCategory === "all" || product.category === filterCategory;
                const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
                return matchCategory && matchSearch;
            });

            if (filtered.length === 0) {
                sheetListEl.innerHTML = `
                    <div class="text-center py-4 text-secondary">
                        <i class="bi bi-search fs-2"></i>
                        <p class="mt-2 mb-0 small">Produk tidak ditemukan</p>
                    </div>
                `;
                return;
            }

            sheetListEl.innerHTML = filtered.map(product => `
                <div class="sheet-product-item d-flex align-items-center gap-3" data-sheet-product-id="${product.id}">
                    <img src="${product.image}" alt="${product.name}" class="sheet-product-img">
                    <div class="flex-grow-1 min-width-0">
                        <span class="badge editorial-badge mb-1">${product.category}</span>
                        <h6 class="fw-bold mb-0 text-truncate">${product.name}</h6>
                        <div class="text-accent fw-bold small">${formatRupiah(product.price)}</div>
                    </div>
                    <button type="button" class="btn btn-card-cart btn-sm px-3 py-2 flex-shrink-0" data-sheet-add-id="${product.id}" aria-label="Tambah ${product.name} ke keranjang">
                        <i class="bi bi-bag-plus"></i>
                    </button>
                </div>
            `).join("");

            sheetListEl.querySelectorAll("[data-sheet-product-id]").forEach(card => {
                card.addEventListener("click", () => {
                    const productId = Number(card.dataset.sheetProductId);
                    const sheetEl = document.getElementById("mobileCatalogSheet");
                    const sheetInstance = bootstrap.Offcanvas.getInstance(sheetEl);
                    if (sheetInstance) sheetInstance.hide();
                    showProductDetail(productId);
                });
            });

            sheetListEl.querySelectorAll("[data-sheet-add-id]").forEach(btn => {
                btn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    addToCart(Number(btn.dataset.sheetAddId));
                });
            });
        }

        if (sheetListEl) {
            renderSheetProducts();

            if (sheetSearchInput) {
                sheetSearchInput.addEventListener("input", () => {
                    renderSheetProducts(activeSheetCategory, sheetSearchInput.value);
                });
            }

            sheetPillButtons.forEach(btn => {
                btn.addEventListener("click", () => {
                    activeSheetCategory = btn.dataset.sheetCategory;
                    sheetPillButtons.forEach(b => b.classList.toggle("active", b === btn));
                    renderSheetProducts(activeSheetCategory, sheetSearchInput ? sheetSearchInput.value : "");
                });
            });
        }

        if (railToggleBtn) {
            railToggleBtn.addEventListener("click", () => {
                const isExpanded = liquidRail.classList.toggle("expanded");
                railToggleBtn.setAttribute("aria-expanded", String(isExpanded));
                const activeItem = document.querySelector(".liquid-rail-item.active[data-rail-target]");
                setTimeout(() => moveRailIndicator(activeItem), 50);
            });
        }

        const sectionIds = ["hero", "katalog", "daftar-harga", "media-toko", "panduan-belanja", "formulir-member", "footer-kontak"];
        const sections = sectionIds
            .map(id => document.getElementById(id))
            .filter(Boolean);

        function updateActiveRailOnScroll() {
            const scrollBottom = window.innerHeight + window.scrollY;
            const docHeight = document.documentElement.scrollHeight;
            if (scrollBottom >= docHeight - 24) {
                setActiveRailSection("footer-kontak");
                return;
            }

            const focalPoint = window.scrollY + window.innerHeight * 0.35;
            let currentId = sections[0]?.id || "hero";

            for (const section of sections) {
                if (section.offsetTop <= focalPoint) {
                    currentId = section.id;
                }
            }

            setActiveRailSection(currentId);
        }

        let scrollTicking = false;
        window.addEventListener("scroll", () => {
            if (!scrollTicking) {
                window.requestAnimationFrame(() => {
                    updateActiveRailOnScroll();
                    scrollTicking = false;
                });
                scrollTicking = true;
            }
        }, { passive: true });

        updateActiveRailOnScroll();

        window.addEventListener("resize", () => {
            const activeItem = document.querySelector(".liquid-rail-item.active[data-rail-target]");
            moveRailIndicator(activeItem);
        });
    }

    // Light / Dark Mode Toggle (mengikuti preferensi sistem + override tersimpan)
    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    const themeToggleBtns = document.querySelectorAll("[data-theme-toggle]");
    const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    function getSystemScheme() {
        return darkMediaQuery.matches ? "dark" : "light";
    }

    function getRenderedScheme() {
        try {
            const stored = localStorage.getItem("color-scheme");
            if (stored === "light" || stored === "dark") return stored;
        } catch (e) {}
        return getSystemScheme();
    }

    function applyColorScheme() {
        let stored = null;
        try {
            stored = localStorage.getItem("color-scheme");
        } catch (e) {}

        const resolved = (stored === "light" || stored === "dark") ? stored : getSystemScheme();
        if (colorSchemeMeta) {
            colorSchemeMeta.content = (stored === "light" || stored === "dark") ? stored : "light dark";
        }
        document.documentElement.setAttribute("data-bs-theme", resolved);

        themeToggleBtns.forEach(btn => {
            btn.setAttribute("aria-pressed", String(resolved === "dark"));
            btn.setAttribute(
                "aria-label",
                resolved === "dark" ? "Beralih ke mode terang" : "Beralih ke mode gelap"
            );
        });
    }

    themeToggleBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const targetScheme = getRenderedScheme() === "dark" ? "light" : "dark";
            try {
                if (targetScheme === getSystemScheme()) {
                    localStorage.removeItem("color-scheme");
                } else {
                    localStorage.setItem("color-scheme", targetScheme);
                }
            } catch (e) {}
            applyColorScheme();
        });
    });

    darkMediaQuery.addEventListener("change", applyColorScheme);
    window.addEventListener("storage", (e) => {
        if (e.key === "color-scheme") applyColorScheme();
    });

    applyColorScheme();
});


// ==========================================================================
// Pertemuan VIII, XV, XVIII: Form Member, Dialog Box, Function & Array
// ==========================================================================

/**
 * Pertemuan XVIII: Function dengan parameter dan return value
 * Menghitung subtotal, diskon grosir (5% jika qty >= 5), dan total akhir.
 */
function hitungDiskonGrosir(hargaSatuan, qty) {
    const subtotal = hargaSatuan * qty;
    const diskonPersen = qty >= 5 ? 5 : 0;
    const potongan = subtotal * (diskonPersen / 100);
    return {
        subtotal,
        diskonPersen,
        totalAkhir: subtotal - potongan
    };
}

/**
 * Pertemuan XVIII: Fungsi String (substring) untuk membuat kode promo
 */
function buatKodePromo(namaToko) {
    return `${namaToko.substring(0, 4).toUpperCase()}-HEMAT5`;
}

// Pertemuan XVIII: Array daftar paket favorit
const daftarPaketFavorit = [
    "Paket Hemat Keluarga (Beras 5kg + Minyak 2L)",
    "Paket Sarapan (Kopi Robusta + Gula 1kg + Telur)",
    "Paket Kue Lebaran (Tepung Terigu + Gula + Susu)"
];

function renderArrayPaket() {
    const listEl = document.getElementById("array-paket-list");
    if (!listEl) return;
    listEl.innerHTML = "";
    daftarPaketFavorit.forEach((item, index) => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center px-0 bg-transparent";
        const span = document.createElement("span");
        span.textContent = `${index + 1}. ${item}`;
        li.appendChild(span);
        listEl.appendChild(li);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderArrayPaket();

    // Pertemuan VIII: Form Pendaftaran Member
    const memberForm = document.getElementById("member-form");
    const memberOutput = document.getElementById("member-form-output");
    if (memberForm && memberOutput) {
        memberForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const nama = document.getElementById("member-nama").value.trim();
            const hp = document.getElementById("member-hp").value.trim();
            const gender = memberForm.querySelector('input[name="gender"]:checked')?.value || "-";
            const cabang = document.getElementById("member-cabang").value;
            const minatList = Array.from(memberForm.querySelectorAll('input[name="minat"]:checked')).map(cb => cb.value);

            memberOutput.className = "mt-3 alert alert-success small mb-0";
            memberOutput.textContent = `Pendaftaran berhasil! Halo ${nama} (${gender}), cabang pilihan: ${cabang}, No. HP: ${hp}, minat: ${minatList.join(", ") || "Semua Kategori"}.`;
        });

        memberForm.addEventListener("reset", () => {
            memberOutput.className = "mt-3 small text-secondary";
            memberOutput.textContent = "Formulir telah di-reset.";
        });
    }

    // Pertemuan XV: Dialog Box (alert, prompt, confirm) & Event onclick Tanggal
    const dialogOutput = document.getElementById("js-dialog-output");
    const btnPrompt = document.getElementById("btn-js-prompt");
    const btnConfirm = document.getElementById("btn-js-confirm");
    const btnDate = document.getElementById("btn-js-date");

    if (btnPrompt && dialogOutput) {
        btnPrompt.addEventListener("click", () => {
            const namaPengunjung = prompt("Masukkan nama Anda:", "Pelanggan Bima");
            if (namaPengunjung && namaPengunjung.trim() !== "") {
                alert(`Halo, ${namaPengunjung.trim()}! Selamat berbelanja di Toko Sembako Bima.`);
                dialogOutput.textContent = `Sapaan dikirim ke: ${namaPengunjung.trim()}`;
            } else {
                dialogOutput.textContent = "Input nama dibatalkan.";
            }
        });
    }

    if (btnConfirm && dialogOutput) {
        btnConfirm.addEventListener("click", () => {
            const yakin = confirm("Apakah Anda yakin ingin mengaktifkan notifikasi promo harian?");
            dialogOutput.textContent = yakin
                ? "Status: Anda memilih OK (Promo harian diaktifkan)."
                : "Status: Anda memilih Cancel (Dibatalkan).";
        });
    }

    if (btnDate && dialogOutput) {
        btnDate.addEventListener("click", () => {
            const sekarang = new Date();
            dialogOutput.textContent = `Tanggal & Waktu Sekarang: ${sekarang.toLocaleString("id-ID")}`;
        });
    }

    // Pertemuan XVIII: Kalkulator Function & Tambah Array
    const btnHitung = document.getElementById("btn-hitung-grosir");
    const calcOutput = document.getElementById("calc-output");
    if (btnHitung && calcOutput) {
        btnHitung.addEventListener("click", () => {
            const harga = Number(document.getElementById("calc-harga").value) || 0;
            const qty = Number(document.getElementById("calc-qty").value) || 0;
            const hasil = hitungDiskonGrosir(harga, qty);
            const kode = buatKodePromo("BimaSembako");
            calcOutput.textContent = `Total: ${formatRupiah(hasil.totalAkhir)} (Diskon ${hasil.diskonPersen}% | Kode: ${kode})`;
        });
    }

    const btnArrayAdd = document.getElementById("btn-array-add");
    const arrayInput = document.getElementById("array-item-input");
    if (btnArrayAdd && arrayInput) {
        btnArrayAdd.addEventListener("click", () => {
            const val = arrayInput.value.trim();
            if (!val) return;
            daftarPaketFavorit.push(val);
            arrayInput.value = "";
            renderArrayPaket();
        });
    }

    // Desktop Navbar shadow saat di-scroll
    const editorialNavbar = document.querySelector(".editorial-navbar");
    if (editorialNavbar) {
        const syncNavbarScroll = () => {
            editorialNavbar.classList.toggle("is-scrolled", window.scrollY > 12);
        };
        syncNavbarScroll();
        window.addEventListener("scroll", syncNavbarScroll, { passive: true });
    }

    // Pertemuan IX: Tab aktif untuk navigasi iframe pada Panduan
    const frameTabButtons = document.querySelectorAll(".frame-tab-btn");
    frameTabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            frameTabButtons.forEach(b => b.classList.toggle("active", b === btn));
        });
    });

    // Fallback Lazy Media untuk browser yang belum mendukung loading="lazy" pada <video>/<audio>
    if (!Object.hasOwn(HTMLMediaElement.prototype, "loading")) {
        const lazyMedia = document.querySelectorAll('video[loading="lazy"], audio[loading="lazy"][controls]');
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.preload = "metadata";
                obs.unobserve(entry.target);
            });
        }, { rootMargin: "200px 0px" });
        lazyMedia.forEach((el) => observer.observe(el));
    }
});
