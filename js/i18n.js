/* ============================================================
   ALL WEBSITE TEXT (except products, see products.js)

   Each line has a key, the Chinese text and the English text:
     "key": { zh: "中文", en: "English" },
   Only change the words inside the quote marks.
   ============================================================ */

// The three things you will change first.
// [BRAND] is also in the <title> of each .html file:
// use Find & Replace on the whole folder to change it everywhere.
const BRAND = "[BRAND]";
const EMAIL = "hello@example.com";
const INSTAGRAM = "@yourbrand";

const TEXT = {
  // ---------- Brand and contact details (set above) ----------
  "brand": { zh: BRAND, en: BRAND },
  "info.email": { zh: EMAIL, en: EMAIL },
  "info.instagram": { zh: INSTAGRAM, en: INSTAGRAM },

  // ---------- Browser tab titles ----------
  "title.home": { zh: `${BRAND}｜男子運動休閒服飾`, en: `${BRAND} | Men's athleisure` },
  "title.shop": { zh: `商品｜${BRAND}`, en: `Shop | ${BRAND}` },
  "title.product": { zh: `商品介紹｜${BRAND}`, en: `Product | ${BRAND}` },
  "title.about": { zh: `關於我們｜${BRAND}`, en: `About | ${BRAND}` },
  "title.profile": { zh: `會員｜${BRAND}`, en: `Profile | ${BRAND}` },
  "title.contact": { zh: `聯絡我們｜${BRAND}`, en: `Contact | ${BRAND}` },

  // ---------- Header and footer ----------
  "nav.product": { zh: "商品", en: "Product" },
  "nav.categories": { zh: "商品分類", en: "Product categories" },
  "nav.profile": { zh: "會員", en: "Profile" },
  "nav.shop": { zh: "商品", en: "Shop" },
  "nav.about": { zh: "關於我們", en: "About" },
  "nav.contact": { zh: "聯絡我們", en: "Contact" },
  "nav.label": { zh: "主選單", en: "Main menu" },
  "nav.menu": { zh: "選單", en: "Menu" },
  "nav.language": { zh: "中/EN，切換為英文", en: "中/EN, switch to Chinese" },
  "nav.cart": { zh: "購物車", en: "Cart" },
  "footer.copyright": { zh: `© 2026 ${BRAND}`, en: `© 2026 ${BRAND}` },
  "footer.images": { zh: "圖片僅供教學使用。", en: "Images for educational use only." },

  // ---------- Categories ----------
  "cat.all": { zh: "全部", en: "All" },
  "cat.tops": { zh: "上衣", en: "Tops" },
  "cat.bottoms": { zh: "褲款", en: "Bottoms" },
  "cat.accessories": { zh: "配件", en: "Accessories" },

  // ---------- Home ----------
  "hero.title": { zh: "練完，直接出門。", en: "Train. Then head out." },
  "hero.line": { zh: "適合訓練，也適合日常的男裝。", en: "Men's training clothes that work for the rest of your day." },
  "hero.button": { zh: "立即選購", en: "Shop now" },
  "home.categories": { zh: "商品分類", en: "Shop by category" },
  "home.featured": { zh: "精選商品", en: "Featured" },
  "story.line": { zh: "我們只做你每週都會穿到的衣服。", en: "We only make clothes you'll wear every week." },
  "story.link": { zh: "認識我們", en: "About us" },

  // ---------- Shop ----------
  "shop.tabs": { zh: "商品分類", en: "Product categories" },

  // ---------- Product ----------
  "product.size": { zh: "尺寸", en: "Size" },
  "product.add": { zh: "加入購物車", en: "Add to cart" },
  "product.related": { zh: "你可能也喜歡", en: "You may also like" },
  "product.missing": { zh: "找不到這件商品", en: "We can't find this product" },
  "product.back": { zh: "查看所有商品", en: "See all products" },

  // ---------- Small pop-up messages (toast) ----------
  "toast.size": { zh: "請先選擇尺寸", en: "Choose a size first" },

  // ---------- Cart panel ----------
  "cart.added": { zh: "已加入購物車", en: "Added to cart" },
  "cart.empty": { zh: "購物車是空的", en: "Your cart is empty" },
  "cart.subtotal": { zh: "小計", en: "Subtotal" },
  "cart.checkout": { zh: "結帳", en: "Checkout" },
  "cart.prototype": { zh: "這是課程作品，無法實際結帳。", en: "This is a prototype, so checkout isn't available." },
  "cart.remove": { zh: "移除", en: "Remove" },
  "cart.less": { zh: "減少一件", en: "One fewer" },
  "cart.more": { zh: "增加一件", en: "One more" },
  "cart.close": { zh: "關閉購物車", en: "Close cart" },

  // ---------- Profile ----------
  "profile.login": { zh: "登入", en: "Log in" },
  "profile.signup": { zh: "註冊", en: "Sign up" },
  "profile.name": { zh: "姓名", en: "Name" },
  "profile.email": { zh: "電子郵件", en: "Email" },
  "profile.password": { zh: "密碼", en: "Password" },
  "profile.note": { zh: "這是課程作品，請勿輸入真實密碼。資料不會送出。", en: "This is a prototype. Don't use a real password. Nothing is sent." },
  "profile.title": { zh: "會員資料", en: "Your profile" },
  "profile.orders": { zh: "範例訂單", en: "Sample orders" },
  "profile.order": { zh: "訂單", en: "Order" },
  "profile.shipped": { zh: "已出貨", en: "Shipped" },
  "profile.delivered": { zh: "已送達", en: "Delivered" },
  "profile.logout": { zh: "登出", en: "Log out" },

  // ---------- About ----------
  "about.title1": { zh: "從健身房開始", en: "It started in the gym" },
  "about.text1": {
    zh: "我們想要的衣服很簡單：訓練時好活動，離開健身房也不突兀。找不到，所以自己做。",
    en: "We wanted something simple: clothes that move well in training and don't look out of place afterwards. We couldn't find them, so we made our own."
  },
  "about.title2": { zh: "少一點，好一點", en: "Fewer pieces, made better" },
  "about.text2": {
    zh: "每一季只推出少量款式。中性的顏色、耐洗的布料、俐落的版型，每一件都能互相搭配。",
    en: "Each season we release a small number of styles. Neutral colours, fabrics that survive the wash and clean fits, so every piece goes with the next."
  },

  // ---------- Contact ----------
  "contact.title": { zh: "聯絡我們", en: "Contact" },
  "contact.intro": { zh: "對尺寸、商品或合作有問題，歡迎留言。", en: "Questions about sizing, products or working together? Send us a message." },
  "contact.name": { zh: "姓名", en: "Name" },
  "contact.email": { zh: "電子郵件", en: "Email" },
  "contact.message": { zh: "訊息", en: "Message" },
  "contact.send": { zh: "送出訊息", en: "Send message" },
  "contact.sent": { zh: "訊息已送出", en: "Message sent" },
  "contact.required": { zh: "請填寫此欄位", en: "Fill in this field" },
  "contact.badEmail": { zh: "請輸入正確的電子郵件", en: "Enter a valid email address" },

  // ---------- Picture descriptions (for screen readers) ----------
  "alt.hero": { zh: "穿著運動服的男子", en: "Man wearing training clothes" },
  "alt.story": { zh: "品牌形象照", en: "Brand photo" },
  "alt.about1": { zh: "健身房裡的訓練情景", en: "Training in the gym" },
  "alt.about2": { zh: "服裝細節", en: "Clothing details" }
};
