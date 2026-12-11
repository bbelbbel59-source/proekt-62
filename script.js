const FALLBACK_IMG = "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=85";

const phoneCatalog = [
    { id: 1, name: "iPhone 17 Pro Max", brand: "apple", brandName: "Apple", price: 1399, tag: "FLAGMAN", chip: "A19 Pro", cam: "48MP Pro", bat: "4850 mAh", img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=85" },
    { id: 2, name: "Galaxy S25 Ultra", brand: "samsung", brandName: "Samsung", price: 1299, tag: "ULTRA AI", chip: "Snapdragon 8 Elite", cam: "200MP Zoom", bat: "5000 mAh", img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=85" },
    { id: 3, name: "Google Pixel 10 Pro", brand: "android", brandName: "Google", price: 1099, tag: "PIXEL AI", chip: "Tensor G5", cam: "50MP Pro", bat: "5050 mAh", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85" },
    { id: 4, name: "iPhone 16 Pro", brand: "apple", brandName: "Apple", price: 1149, tag: "TITANIUM", chip: "A18 Pro", cam: "48MP Fusion", bat: "4685 mAh", img: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=85" },
    { id: 5, name: "Galaxy Z Fold 6", brand: "samsung", brandName: "Samsung", price: 1799, tag: "FOLDABLE", chip: "Snapdragon 8 Gen 3", cam: "50MP Dual", bat: "4400 mAh", img: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=900&q=85" },
    { id: 6, name: "Xiaomi 15 Ultra", brand: "android", brandName: "Xiaomi", price: 1199, tag: "LEICA", chip: "Snapdragon 8 Elite", cam: "50MP 1-inch", bat: "5400 mAh", img: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&w=900&q=85" },
    { id: 7, name: "ASUS ROG Phone 9 Pro", brand: "gaming", brandName: "ASUS ROG", price: 1249, tag: "185HZ GAMER", chip: "Snapdragon 8 Elite", cam: "50MP Gimbal", bat: "5800 mAh", img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=900&q=85" },
    { id: 8, name: "Nothing Phone (3)", brand: "android", brandName: "Nothing", price: 799, tag: "GLYPH LED", chip: "Snapdragon 8s Gen 3", cam: "50MP TrueLens", bat: "5000 mAh", img: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=900&q=85" },
    { id: 9, name: "RedMagic 10 Pro", brand: "gaming", brandName: "Nubia", price: 949, tag: "TURBO FAN", chip: "Snapdragon 8 Elite", cam: "50MP Triple", bat: "6500 mAh", img: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=900&q=85" },
    { id: 10, name: "iPhone 17 Air", brand: "apple", brandName: "Apple", price: 999, tag: "ULTRA SLIM", chip: "A19 Chip", cam: "48MP Main", bat: "4100 mAh", img: "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=900&q=85" },
    { id: 11, name: "Galaxy S25 Edge", brand: "samsung", brandName: "Samsung", price: 1049, tag: "SLIM PRO", chip: "Snapdragon 8 Elite", cam: "200MP Main", bat: "4300 mAh", img: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=900&q=85" },
    { id: 12, name: "OnePlus 13", brand: "android", brandName: "OnePlus", price: 899, tag: "100W CHARGE", chip: "Snapdragon 8 Elite", cam: "50MP Hasselblad", bat: "6000 mAh", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85" },
    { id: 13, name: "iPhone 15 Pro", brand: "apple", brandName: "Apple", price: 899, tag: "PRO SERIES", chip: "A17 Pro", cam: "48MP Main", bat: "4422 mAh", img: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85" },
    { id: 14, name: "Galaxy S24 Ultra", brand: "samsung", brandName: "Samsung", price: 999, tag: "S-PEN PRO", chip: "Snapdragon 8 Gen 3", cam: "200MP Quad", bat: "5000 mAh", img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=85" },
    { id: 15, name: "Pixel 9 Pro XL", brand: "android", brandName: "Google", price: 879, tag: "GEMINI AI", chip: "Tensor G4", cam: "50MP Super", bat: "5060 mAh", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85" },
    { id: 16, name: "Poco F7 Ultra", brand: "gaming", brandName: "POCO", price: 699, tag: "SPEED EDITION", chip: "Snapdragon 8 Gen 3", cam: "50MP OIS", bat: "5300 mAh", img: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=85" }
];

let cartItems = [];
let wishIds = [];
let selectedBrand = "all";
let searchTerm = "";

const themes = [
    { a: "#00f5d4", b: "#ff2a85", g: "rgba(0, 245, 212, 0.35)" },
    { a: "#ffb703", b: "#fb5607", g: "rgba(255, 183, 3, 0.35)" },
    { a: "#9b5de5", b: "#f15bb5", g: "rgba(155, 93, 229, 0.35)" },
    { a: "#38bdf8", b: "#10b981", g: "rgba(56, 189, 248, 0.35)" }
];
let themeIdx = 0;

window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("introCurtain").classList.add("hide");
    }, 1550);

    renderCatalog();
    initCompare();
    initReveal();
    updateChargeCalc();
});

const pointerGlow = document.getElementById("pointerGlow");
document.addEventListener("mousemove", (e) => {
    pointerGlow.style.left = e.clientX + "px";
    pointerGlow.style.top = e.clientY + "px";
});

window.addEventListener("scroll", () => {
    document.getElementById("header").classList.toggle("scrolled", window.scrollY > 40);
});

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
});

document.getElementById("colorThemeBtn").addEventListener("click", () => {
    themeIdx = (themeIdx + 1) % themes.length;
    const t = themes[themeIdx];
    document.documentElement.style.setProperty("--accent", t.a);
    document.documentElement.style.setProperty("--accent-alt", t.b);
    document.documentElement.style.setProperty("--glow", t.g);
    showToast("Aktiv rang sxemasi yangilandi!");
});

const heroShowcase = document.getElementById("heroShowcase");
heroShowcase.addEventListener("mousemove", (e) => {
    const r = heroShowcase.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - 0.5;
    const dy = (e.clientY - r.top) / r.height - 0.5;
    heroShowcase.style.transform = `perspective(1000px) rotateY(${dx * 14}deg) rotateX(${-dy * 14}deg)`;
});
heroShowcase.addEventListener("mouseleave", () => {
    heroShowcase.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg)";
});

function renderCatalog() {
    const grid = document.getElementById("phonesGrid");
    const list = phoneCatalog.filter((p) => {
        const matchB = selectedBrand === "all" || p.brand === selectedBrand;
        const matchQ = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       p.chip.toLowerCase().includes(searchTerm.toLowerCase());
        return matchB && matchQ;
    });

    grid.innerHTML = list.map((p) => {
        const liked = wishIds.includes(p.id);
        return `
            <div class="phone-card">
                <span class="card-tag">${p.tag}</span>
                <div class="card-btns">
                    <button class="round-btn ${liked ? "active" : ""}" onclick="toggleWish(${p.id})" title="Sevimli">
                        <i class="fa-solid fa-heart"></i>
                    </button>
                    <button class="round-btn" onclick="openModal(${p.id})" title="Batafsil">
                        <i class="fa-solid fa-up-right-and-down-left-from-center"></i>
                    </button>
                </div>
                <div class="card-photo-box">
                    <img src="${p.img}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'">
                </div>
                <div class="card-body">
                    <span class="card-brand">${p.brandName}</span>
                    <h3 class="card-title">${p.name}</h3>
                    <div class="card-specs">
                        <span class="spec-tag">${p.chip}</span>
                        <span class="spec-tag">${p.cam}</span>
                        <span class="spec-tag">${p.bat}</span>
                    </div>
                    <div class="card-foot">
                        <span class="card-price">$${p.price.toLocaleString()}</span>
                        <button class="add-btn" onclick="addCatalogPhone(${p.id})">
                            <i class="fa-solid fa-plus"></i>
                            <span>Savatga</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

document.getElementById("filterGroup").addEventListener("click", (e) => {
    if (e.target.classList.contains("filter-chip")) {
        document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
        e.target.classList.add("active");
        selectedBrand = e.target.dataset.brand;
        renderCatalog();
    }
});

document.getElementById("searchInput").addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderCatalog();
});

let studioColorName = "Titanium Black";
let studioImg = "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1000&q=85";
let studioPriceVal = 1199;
let studioMemVal = "256 GB";

document.getElementById("swatches").addEventListener("click", (e) => {
    if (e.target.classList.contains("swatch")) {
        document.querySelectorAll(".swatch").forEach((s) => s.classList.remove("active"));
        e.target.classList.add("active");
        studioColorName = e.target.dataset.name;
        studioImg = e.target.dataset.img;
        document.getElementById("swatchCaption").textContent = studioColorName;
        const imgEl = document.getElementById("studioPhoneImg");
        imgEl.style.transform = "scale(0.94)";
        setTimeout(() => {
            imgEl.src = studioImg;
            imgEl.style.transform = "scale(1)";
        }, 160);
    }
});

document.getElementById("memGroup").addEventListener("click", (e) => {
    if (e.target.classList.contains("mem-chip")) {
        document.querySelectorAll(".mem-chip").forEach((m) => m.classList.remove("active"));
        e.target.classList.add("active");
        studioPriceVal = Number(e.target.dataset.price);
        studioMemVal = e.target.dataset.size;
        document.getElementById("studioPrice").textContent = `$${studioPriceVal.toLocaleString()}`;
    }
});

document.getElementById("studioAddBtn").addEventListener("click", () => {
    addItemToCart(`${studioColorName} (${studioMemVal})`, studioPriceVal, studioImg);
});

let selectedWatt = 120;
let chargeInterval = null;

function updateChargeCalc() {
    const pct = Number(document.getElementById("pctSlider").value);
    document.getElementById("pctLabel").textContent = pct + "%";
    document.getElementById("batFill").style.width = pct + "%";
    const mins = Math.max(4, Math.round(((100 - pct) / selectedWatt) * 28));
    document.getElementById("chargeMinutes").textContent = `${mins} daqiqa`;
}

document.getElementById("pctSlider").addEventListener("input", updateChargeCalc);

document.getElementById("wattGroup").addEventListener("click", (e) => {
    if (e.target.classList.contains("watt-chip")) {
        document.querySelectorAll(".watt-chip").forEach((w) => w.classList.remove("active"));
        e.target.classList.add("active");
        selectedWatt = Number(e.target.dataset.w);
        updateChargeCalc();
    }
});

document.getElementById("startChargeBtn").addEventListener("click", () => {
    clearInterval(chargeInterval);
    const slider = document.getElementById("pctSlider");
    let current = Number(slider.value);
    if (current >= 100) current = 10;
    showToast("Quvvatlash simulyatsiyasi ishga tushdi!");
    chargeInterval = setInterval(() => {
        current += Math.max(2, Math.round(selectedWatt / 35));
        if (current >= 100) {
            current = 100;
            clearInterval(chargeInterval);
            showToast("Telefon batareyasi 100% to‘ldi!");
        }
        slider.value = current;
        updateChargeCalc();
    }, 220);
});

function initCompare() {
    const p1 = document.getElementById("pickOne");
    const p2 = document.getElementById("pickTwo");
    const opts = phoneCatalog.map((item) => `<option value="${item.id}">${item.name} — $${item.price}</option>`).join("");
    p1.innerHTML = opts;
    p2.innerHTML = opts;
    p2.value = "2";
    renderCompare();
    p1.addEventListener("change", renderCompare);
    p2.addEventListener("change", renderCompare);
}

function renderCompare() {
    const first = phoneCatalog.find((item) => item.id === Number(document.getElementById("pickOne").value));
    const second = phoneCatalog.find((item) => item.id === Number(document.getElementById("pickTwo").value));
    document.getElementById("compareCards").innerHTML = [first, second].map((p) => `
        <div class="cmp-item">
            <img src="${p.img}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'">
            <h3>${p.name}</h3>
            <div class="cmp-line"><span>Brend</span><strong>${p.brandName}</strong></div>
            <div class="cmp-line"><span>Protsessor</span><strong>${p.chip}</strong></div>
            <div class="cmp-line"><span>Kamera</span><strong>${p.cam}</strong></div>
            <div class="cmp-line"><span>Batareya</span><strong>${p.bat}</strong></div>
            <div class="cmp-line"><span>Narx</span><strong style="color:var(--accent)">$${p.price}</strong></div>
        </div>
    `).join("");
}

function toggleWish(id) {
    const idx = wishIds.indexOf(id);
    if (idx > -1) {
        wishIds.splice(idx, 1);
        showToast("Sevimlilardan olib tashlandi");
    } else {
        wishIds.push(id);
        showToast("Sevimlilarga qo‘shildi!");
    }
    document.getElementById("wishCount").textContent = wishIds.length;
    renderCatalog();
}

document.getElementById("wishBtn").addEventListener("click", () => {
    if (wishIds.length === 0) {
        showToast("Sevimli telefonlar ro‘yxati bo‘sh.");
        return;
    }
    const names = phoneCatalog.filter((p) => wishIds.includes(p.id)).map((p) => p.name).join(", ");
    showToast("Sevimlilar: " + names);
});

function addCatalogPhone(id) {
    const found = phoneCatalog.find((p) => p.id === id);
    if (found) addItemToCart(found.name, found.price, found.img);
}

function addItemToCart(name, price, img) {
    const existing = cartItems.find((i) => i.name === name);
    if (existing) existing.qty += 1;
    else cartItems.push({ name, price, img, qty: 1 });
    refreshCartView();
    showToast(`${name} savatchaga qo‘shildi`);
}

function changeItemQty(idx, diff) {
    cartItems[idx].qty += diff;
    if (cartItems[idx].qty <= 0) cartItems.splice(idx, 1);
    refreshCartView();
}

function refreshCartView() {
    const listEl = document.getElementById("cartItems");
    const count = cartItems.reduce((s, i) => s + i.qty, 0);
    const total = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById("cartCount").textContent = count;
    document.getElementById("cartTotal").textContent = `$${total.toLocaleString()}`;

    if (cartItems.length === 0) {
        listEl.innerHTML = `<p style="text-align:center; color:var(--muted); margin-top:36px;">Savatchangiz bo‘sh.</p>`;
        return;
    }

    listEl.innerHTML = cartItems.map((item, idx) => `
        <div class="cart-row-item">
            <img src="${item.img}" alt="${item.name}" onerror="this.src='${FALLBACK_IMG}'">
            <div class="cart-row-info">
                <h4>${item.name}</h4>
                <span>$${(item.price * item.qty).toLocaleString()}</span>
            </div>
            <div class="qty-box">
                <button onclick="changeItemQty(${idx}, -1)">-</button>
                <span>${item.qty}</span>
                <button onclick="changeItemQty(${idx}, 1)">+</button>
            </div>
        </div>
    `).join("");
}

const cartPanel = document.getElementById("cartPanel");
const backdrop = document.getElementById("backdrop");

document.getElementById("cartBtn").addEventListener("click", () => {
    cartPanel.classList.add("open");
    backdrop.classList.add("show");
});

function closeCartPanel() {
    cartPanel.classList.remove("open");
    backdrop.classList.remove("show");
}

document.getElementById("closeCart").addEventListener("click", closeCartPanel);
backdrop.addEventListener("click", closeCartPanel);

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cartItems.length === 0) {
        showToast("Avval telefon tanlang!");
        return;
    }
    cartItems = [];
    refreshCartView();
    closeCartPanel();
    showToast("Buyurtmangiz qabul qilindi!");
});

function openModal(id) {
    const p = phoneCatalog.find((item) => item.id === id);
    const modal = document.getElementById("modalBackdrop");
    document.getElementById("modalBody").innerHTML = `
        <div class="modal-layout">
            <img src="${p.img}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'">
            <div>
                <span class="sec-kicker">${p.brandName}</span>
                <h2>${p.name}</h2>
                <p style="color:var(--muted); margin:10px 0 16px;">Original qadoqda, rasmiy kafolat bilan.</p>
                <div class="cmp-line"><span>Protsessor</span><strong>${p.chip}</strong></div>
                <div class="cmp-line"><span>Kamera</span><strong>${p.cam}</strong></div>
                <div class="cmp-line" style="margin-bottom:18px;"><span>Batareya</span><strong>${p.bat}</strong></div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <strong style="font-size:1.7rem; color:var(--accent);">$${p.price}</strong>
                    <button class="btn btn-primary" onclick="addCatalogPhone(${p.id}); document.getElementById('modalBackdrop').classList.remove('show');">
                        Savatga qo‘shish
                    </button>
                </div>
            </div>
        </div>
    `;
    modal.classList.add("show");
}

document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("modalBackdrop").classList.remove("show");
});

function showToast(msg) {
    const box = document.getElementById("toastBox");
    const div = document.createElement("div");
    div.className = "toast-item";
    div.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--accent)"></i><span>${msg}</span>`;
    box.appendChild(div);
    setTimeout(() => {
        div.style.opacity = "0";
        setTimeout(() => div.remove(), 300);
    }, 2600);
}

function initReveal() {
    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add("visible");
        });
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal-item").forEach((el) => io.observe(el));
}
