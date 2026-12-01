/* ============================================================
   MAIN SCRIPT: header, footer, menu, cart, toast, language, profile,
   label mode, and the contents of each page.
   You do not need to edit this file to change text, prices
   or images. See i18n.js, products.js and images/README.txt.
   ============================================================ */

// ---------- Small helpers ----------
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const params = new URLSearchParams(location.search);
const CATEGORIES = ["tops", "bottoms", "accessories"];
const SIZES = ["S", "M", "L", "XL"];
const formatPrice = (price) => "NT$" + price.toLocaleString("en-US");

// Where language, cart and login are remembered.
// Firefox gives every double-clicked .html file its own localStorage, so pages
// would not share it. sessionStorage is shared while the same tab is open.
const STORE = location.protocol === "file:" ? "sessionStorage" : "localStorage";

// Browser storage can be blocked (private mode); the site still works without it.
function load(storageName, key) {
  try { return window[storageName].getItem(key); } catch { return null; }
}
function save(storageName, key, value) {
  try { window[storageName].setItem(key, value); } catch { /* not saved */ }
}

// ---------- Language ----------
// Product names and descriptions become normal text keys, e.g. "product.01.name"
PRODUCTS.forEach((p) => {
  TEXT[`product.${p.id}.name`] = p.name;
  TEXT[`product.${p.id}.description`] = p.description;
});

let lang = "zh"; // default language

function t(key) {
  if (!TEXT[key]) console.warn("Missing text in i18n.js:", key);
  return TEXT[key] ? TEXT[key][lang] : key;
}

// Fill every element that has a data-i18n key with text in the current language
function applyLanguage() {
  document.documentElement.lang = lang === "zh" ? "zh-TW" : "en";
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
  $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  updateCartCount();
}

// ---------- Cart ----------
// A list of lines like { id: "01", size: "M", qty: 2 }
let cart = [];

function loadCart() {
  try {
    const saved = JSON.parse(load(STORE, "cart"));
    // Ignore anything broken or any product that no longer exists
    return saved.filter((line) =>
      PRODUCTS.some((p) => p.id === line.id) && SIZES.includes(line.size) &&
      Number.isInteger(line.qty) && line.qty > 0);
  } catch { return []; }
}

const getCartCount = () => cart.reduce((sum, line) => sum + line.qty, 0);
const getProduct = (id) => PRODUCTS.find((p) => p.id === id);

function updateCartCount() {
  const count = getCartCount();
  $("#cart-count").textContent = count;
  $("#cart-button").setAttribute("aria-label", `${t("nav.cart")} (${count})`);
}

function saveCart() {
  save(STORE, "cart", JSON.stringify(cart));
  renderCart();
}

function addToCart(id, size) {
  const line = cart.find((l) => l.id === id && l.size === size);
  if (line) line.qty += 1;
  else cart.unshift({ id, size, qty: 1 });
  saveCart();
  openCart("cart.added");
}

// Draw the cart panel again after every change
function renderCart() {
  const focused = document.activeElement.dataset; // remember which button was used

  $("#cart-lines").innerHTML = cart.map((line, i) => {
    const p = getProduct(line.id);
    const button = (action, text) =>
      `<button type="button" data-action="${action}" data-line="${i}" data-i18n-aria="cart.${action}">${text}</button>`;
    return `
      <li class="cart-line">
        <a href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true">${imageBox(p.images[0])}</a>
        <div class="cart-line-info">
          <a class="card-name" href="product.html?id=${p.id}" data-i18n="product.${p.id}.name"></a>
          <p class="cart-size"><span data-i18n="product.size"></span> ${line.size}</p>
          <div class="cart-qty">${button("less", "−")}<span>${line.qty}</span>${button("more", "+")}</div>
        </div>
        <div class="cart-line-end">
          <span>${formatPrice(p.price * line.qty)}</span>
          <button class="text-link" type="button" data-action="remove" data-line="${i}" data-i18n="cart.remove"></button>
        </div>
      </li>`;
  }).join("");

  const total = cart.reduce((sum, line) => sum + getProduct(line.id).price * line.qty, 0);
  $("#cart-total").textContent = formatPrice(total);
  $("#cart-empty").hidden = cart.length > 0;
  $("#cart-bottom").hidden = cart.length === 0;
  applyLanguage();
  labelImages();

  // Keep the keyboard focus where it was (the buttons were just redrawn)
  if (focused.action && $("#cart").open) {
    const same = $(`#cart-lines [data-action="${focused.action}"][data-line="${focused.line}"]`);
    (same || $("#cart-close")).focus();
  }
}

// messageKey: a short note shown at the top of the panel, e.g. "Added to cart"
let cartTimer;
function showCartMessage(messageKey) {
  $("#cart-message").hidden = !messageKey;
  if (messageKey) {
    $("#cart-message").dataset.i18n = messageKey;
    $("#cart-message").textContent = t(messageKey);
  }
}

function openCart(messageKey) {
  const panel = $("#cart");
  clearTimeout(cartTimer);
  showCartMessage(messageKey);
  $("#toast").classList.remove("show");
  if (!panel.open) panel.showModal();
  panel.getBoundingClientRect(); // makes the browser draw the closed state first, so it can slide
  panel.classList.add("open");
}

function closeCart() {
  $("#cart").classList.remove("open");
  clearTimeout(cartTimer);
  cartTimer = setTimeout(() => $("#cart").close(), 400); // wait for the slide to finish
}

function buildCart() {
  document.body.insertAdjacentHTML("beforeend", `
    <dialog id="cart" class="cart" aria-labelledby="cart-title">
      <div class="cart-inner">
        <div class="cart-top">
          <h2 id="cart-title" data-i18n="nav.cart"></h2>
          <button id="cart-close" class="icon-button" type="button" data-i18n-aria="cart.close">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14 M19 5L5 19"/></svg>
          </button>
        </div>
        <div role="status"><p id="cart-message" class="cart-message" hidden></p></div>
        <ul id="cart-lines" class="cart-lines"></ul>
        <div id="cart-empty" class="cart-empty">
          <p data-i18n="cart.empty"></p>
          <a class="button" href="shop.html" data-i18n="hero.button"></a>
        </div>
        <div id="cart-bottom" class="cart-bottom">
          <p class="cart-subtotal"><span data-i18n="cart.subtotal"></span><span id="cart-total"></span></p>
          <button id="checkout-button" class="button button-wide" type="button" data-i18n="cart.checkout"></button>
        </div>
      </div>
    </dialog>`);

  const panel = $("#cart");
  $("#cart-button").addEventListener("click", () => openCart());
  $("#cart-close").addEventListener("click", closeCart);
  $("#checkout-button").addEventListener("click", () => showCartMessage("cart.prototype"));
  panel.addEventListener("cancel", (event) => { event.preventDefault(); closeCart(); }); // Esc key
  panel.addEventListener("click", (event) => {
    if (event.target === panel) return closeCart(); // clicked the dark area
    const { action, line } = event.target.dataset;
    if (!action) return;
    if (action === "more") cart[line].qty += 1;
    if (action === "less") cart[line].qty -= 1;
    if (action === "remove" || cart[line].qty < 1) cart.splice(line, 1);
    showCartMessage();
    saveCart();
  });
}

// ---------- Toast (small pop-up message) ----------
let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// ---------- Header and footer (same on every page) ----------
function buildHeaderAndFooter() {
  const page = location.pathname.split("/").pop();
  const link = (href, key, current) =>
    `<a class="line-link" href="${href}" data-i18n="${key}" ${current ? 'aria-current="page"' : ""}></a>`;
  const categoryLinks = CATEGORIES.map((c) =>
    link(`shop.html?cat=${c}`, `cat.${c}`, page === "shop.html" && params.get("cat") === c)
  ).join("");

  $("#site-header").innerHTML = `
    <button id="menu-button" class="icon-button menu-button" type="button"
            aria-expanded="false" aria-controls="main-nav" data-i18n-aria="nav.menu">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18 M3 12h18 M3 17h18"/></svg>
    </button>
    <nav id="main-nav" class="main-nav" data-i18n-aria="nav.label">
      <div id="nav-product" class="nav-product">
        ${link("shop.html", "nav.product", page === "shop.html" || page === "product.html")}
        <button id="product-toggle" class="icon-button product-toggle" type="button"
                aria-expanded="false" aria-controls="product-panel" data-i18n-aria="nav.categories">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div id="product-panel" class="product-panel">${categoryLinks}</div>
      </div>
      ${link("about.html", "nav.about", page === "about.html")}
      ${link("contact.html", "nav.contact", page === "contact.html")}
    </nav>
    <a class="logo" href="index.html" data-i18n="brand"></a>
    <div class="header-tools">
      <button id="cart-button" class="icon-button" type="button" aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"/></svg>
        <span id="cart-count" class="cart-count">0</span>
      </button>
      <a class="icon-button" href="profile.html" data-i18n-aria="nav.profile">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4Z M4 21c.6-4 3.8-6 8-6s7.4 2 8 6"/></svg>
      </a>
      <button id="lang-button" class="lang-button" type="button" data-i18n-aria="nav.language">
        <span class="lang-zh">中</span>/<span class="lang-en">EN</span>
      </button>
    </div>
    <div class="page-dim"></div>`;

  $("#site-footer").innerHTML = `
    <p class="footer-brand" data-i18n="brand"></p>
    <div class="footer-links">
      <a href="shop.html" data-i18n="nav.shop"></a>
      <a href="about.html" data-i18n="nav.about"></a>
      <a href="contact.html" data-i18n="nav.contact"></a>
    </div>
    <div class="footer-contact">
      <span data-i18n="info.email"></span>
      <span data-i18n="info.instagram"></span>
    </div>
    <div class="footer-small">
      <span data-i18n="footer.copyright"></span>
      <span data-i18n="footer.images"></span>
    </div>`;

  document.body.insertAdjacentHTML("beforeend", '<div id="toast" class="toast" role="status"></div>');

  $("#lang-button").addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    save(STORE, "lang", lang);
    applyLanguage();
  });

  $("#menu-button").addEventListener("click", () => {
    const open = $("#site-header").classList.toggle("menu-open");
    $("#menu-button").setAttribute("aria-expanded", open);
  });

  // On phones the arrow beside Product opens the category list
  $("#product-toggle").addEventListener("click", () => {
    const open = $("#nav-product").classList.toggle("expanded");
    $("#product-toggle").setAttribute("aria-expanded", open);
  });

  // Home page: the header turns white once you scroll
  const onScroll = () => $("#site-header").classList.toggle("scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// ---------- Product cards ----------
// Every image sits inside an .img-box, which handles cropping and the file name label
function imageBox(src, altKey, extraClass = "") {
  const alt = altKey ? `data-i18n-alt="${altKey}"` : "";
  return `<span class="img-box ${extraClass}"><img src="${src}" alt="" ${alt}></span>`;
}

function productCard(p) {
  return `
    <a class="card" href="product.html?id=${p.id}">
      <span class="card-images">
        ${imageBox(p.images[0])}
        ${p.images[1] ? imageBox(p.images[1], "", "second") : ""}
      </span>
      <span class="card-name" data-i18n="product.${p.id}.name"></span>
      <span class="card-price">${formatPrice(p.price)}</span>
    </a>`;
}

const productCards = (list) => list.map(productCard).join("");

// ---------- Home page ----------
function buildHome() {
  $("#featured").innerHTML = productCards(PRODUCTS.filter((p) => p.featured).slice(0, 4));
}

// ---------- Shop page ----------
function buildShop() {
  const wanted = params.get("cat");
  const current = CATEGORIES.includes(wanted) ? wanted : "all";

  $("#shop-tabs").innerHTML = ["all", ...CATEGORIES].map((c) =>
    `<a href="shop.html?cat=${c}" class="line-link" data-i18n="cat.${c}" ${c === current ? 'aria-current="page"' : ""}></a>`
  ).join("");
  $("#shop-title").dataset.i18n = current === "all" ? "nav.shop" : `cat.${current}`;
  $("#shop-grid").innerHTML = productCards(
    PRODUCTS.filter((p) => current === "all" || p.category === current)
  );
}

// ---------- Product page ----------
function buildProduct() {
  const product = PRODUCTS.find((p) => p.id === params.get("id"));
  if (!product) {
    $("#product").innerHTML = `
      <div class="not-found">
        <h1 data-i18n="product.missing"></h1>
        <a class="button" href="shop.html" data-i18n="product.back"></a>
      </div>`;
    $("#related-section").hidden = true;
    return;
  }

  const nameKey = `product.${product.id}.name`;
  TEXT["title.product"] = {
    zh: `${product.name.zh}｜${BRAND}`,
    en: `${product.name.en} | ${BRAND}`
  };

  const thumbs = product.images.map((src, i) =>
    `<button class="thumb" type="button" aria-label="${i + 1} / ${product.images.length}"
             aria-pressed="${i === 0}" data-src="${src}">${imageBox(src)}</button>`
  ).join("");
  const sizes = SIZES.map((s) =>
    `<button class="size" type="button" aria-pressed="false">${s}</button>`
  ).join("");

  $("#product").innerHTML = `
    <div class="gallery">
      <div id="gallery-main">${imageBox(product.images[0], nameKey)}</div>
      <div class="thumbs">${thumbs}</div>
    </div>
    <div class="product-info">
      <h1 data-i18n="${nameKey}"></h1>
      <p class="product-price">${formatPrice(product.price)}</p>
      <p class="product-description" data-i18n="product.${product.id}.description"></p>
      <p class="size-title" id="size-title" data-i18n="product.size"></p>
      <div class="sizes" role="group" aria-labelledby="size-title">${sizes}</div>
      <button id="add-button" class="button button-wide" type="button" data-i18n="product.add"></button>
    </div>`;

  // Clicking a thumbnail changes the main picture
  $$(".thumb").forEach((thumb) => thumb.addEventListener("click", () => {
    $("#gallery-main img").src = thumb.dataset.src;
    $$(".thumb").forEach((other) => other.setAttribute("aria-pressed", other === thumb));
    labelImages();
  }));

  // Clicking a size selects it
  $$(".size").forEach((size) => size.addEventListener("click", () => {
    $$(".size").forEach((other) => other.setAttribute("aria-pressed", other === size));
  }));

  $("#add-button").addEventListener("click", () => {
    if (!$('.size[aria-pressed="true"]')) return showToast(t("toast.size"));
    addToCart(product.id, $('.size[aria-pressed="true"]').textContent);
  });

  // "You may also like": 4 other products, same category first
  const others = PRODUCTS.filter((p) => p.id !== product.id);
  const sameCategory = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category);
  $("#related").innerHTML = productCards([...sameCategory, ...rest].slice(0, 4));
}

// ---------- Contact page ----------
function buildContact() {
  const form = $("#contact-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // prototype: nothing is really sent
    form.reset();
    $("#contact-sent").hidden = false;
  });
  form.addEventListener("input", () => { $("#contact-sent").hidden = true; });
  translateFormErrors(form);
}

// Show the browser's error bubbles in the chosen language
function translateFormErrors(form) {
  form.addEventListener("invalid", (event) => {
    const key = event.target.validity.typeMismatch ? "contact.badEmail" : "contact.required";
    event.target.setCustomValidity(t(key));
  }, true);
  form.addEventListener("input", (event) => event.target.setCustomValidity(""));
}

// ---------- Profile page ----------
// Pretend login: only a name and email are remembered, in this browser.
// The password is never read, saved or sent.
const SAMPLE_ORDERS = [
  { number: "1042", date: "2026-11-18", status: "profile.shipped", items: ["03", "05"] },
  { number: "1017", date: "2026-10-02", status: "profile.delivered", items: ["01", "08"] }
];

function loadUser() {
  try {
    const user = JSON.parse(load(STORE, "user"));
    return typeof user.name === "string" && typeof user.email === "string" ? user : null;
  } catch { return null; }
}

function showProfile(user) {
  $("#login").hidden = Boolean(user);
  $("#account").hidden = !user;
  if (!user) return;
  $("#account-name").textContent = user.name;
  $("#account-email").textContent = user.email;
}

function buildProfile() {
  const form = $("#login-form");
  const nameInput = $("#login-name");

  function chooseTab(signUp) {
    $("#tab-login").setAttribute("aria-pressed", !signUp);
    $("#tab-signup").setAttribute("aria-pressed", signUp);
    $("#name-row").hidden = !signUp;
    nameInput.disabled = !signUp; // a disabled field is not checked
    $("#login-button").dataset.i18n = signUp ? "profile.signup" : "profile.login";
    $("#login-button").textContent = t($("#login-button").dataset.i18n);
  }
  $("#tab-login").addEventListener("click", () => chooseTab(false));
  $("#tab-signup").addEventListener("click", () => chooseTab(true));

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // prototype: nothing is really sent
    const email = $("#login-email").value.trim();
    const user = { name: nameInput.disabled ? email.split("@")[0] : nameInput.value.trim(), email };
    save(STORE, "user", JSON.stringify(user));
    form.reset();
    showProfile(user);
    scrollTo(0, 0);
  });
  translateFormErrors(form);

  $("#logout-button").addEventListener("click", () => {
    save(STORE, "user", "");
    showProfile(null);
  });

  $("#orders").innerHTML = SAMPLE_ORDERS.map((order) => {
    const items = order.items.map(getProduct).filter(Boolean);
    return `
      <li class="order">
        <div class="order-info">
          <p class="order-number"><span data-i18n="profile.order"></span> ${order.number}</p>
          <p class="order-small">${order.date}</p>
          <p class="order-small" data-i18n="${order.status}"></p>
          <p>${formatPrice(items.reduce((sum, p) => sum + p.price, 0))}</p>
        </div>
        <div class="order-items">${items.map((p) => `
          <a href="product.html?id=${p.id}">${imageBox(p.images[0])}<span data-i18n="product.${p.id}.name"></span></a>`).join("")}
        </div>
      </li>`;
  }).join("");
}

// ---------- Label mode ----------
// Add ?labels to any address to show file names, ?labels=off to hide them
if (params.has("labels")) {
  save("sessionStorage", "labels", params.get("labels") === "off" ? "off" : "on");
}

function labelImages() {
  document.body.classList.toggle("labels", load("sessionStorage", "labels") === "on");
  $$(".img-box img").forEach((img) => {
    img.parentElement.dataset.file = img.getAttribute("src").split("/").pop();
  });
}

// ---------- Start ----------
buildHeaderAndFooter();
if ($("#featured")) buildHome();
if ($("#shop-grid")) buildShop();
if ($("#product")) buildProduct();
if ($("#contact-form")) buildContact();
if ($("#login-form")) buildProfile();
buildCart();

// Also runs when the visitor presses the Back button, so everything stays up to date
function refresh() {
  lang = load(STORE, "lang") === "en" ? "en" : "zh";
  cart = loadCart();
  renderCart(); // also fills in the text and image labels
  if ($("#login-form")) showProfile(loadUser());
}
refresh();
window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  $("#cart").classList.remove("open");
  $("#cart").close();
  refresh();
});
// Keeps two open tabs of the site the same
window.addEventListener("storage", refresh);
