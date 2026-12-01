/* ============================================================
   PRODUCTS: edit names, prices and descriptions here.

   - Keep the quote marks "..." and the commas at the line ends.
   - To use a " inside a text, write \" instead.
   - price is a plain number: 1280 shows as NT$1,280
   - category must be "tops", "bottoms" or "accessories"
   - featured: true shows the product on the Home page (use 4)
   - images: first = main picture, second = hover picture.
     To change a picture, replace the file in /images instead.
   - To add a product: copy one { ... }, block and give it a new id.
   ============================================================ */
const PRODUCTS = [
  // ---------- TOPS ----------
  {
    id: "01",
    category: "tops",
    name: { en: "Training Tee", zh: "訓練短袖上衣" },
    price: 980,
    description: {
      en: "A light, quick-drying tee with room through the shoulders and a straight hem that stays put when you lift.",
      zh: "輕薄快乾的短袖上衣。肩部活動空間充足，直筒下襬在重訓時也不易上滑。"
    },
    images: ["images/product-01-a.jpg", "images/product-01-b.jpg"],
    featured: true
  },
  {
    id: "02",
    category: "tops",
    name: { en: "Cut-Off Tank", zh: "寬袖口背心" },
    price: 780,
    description: {
      en: "Deep armholes and soft cotton jersey, made for hot gyms and long sets.",
      zh: "加深袖口搭配柔軟棉料，適合悶熱的健身房與長時間訓練。"
    },
    images: ["images/product-02-a.jpg", "images/product-02-b.jpg"],
    featured: false
  },
  {
    id: "03",
    category: "tops",
    name: { en: "Heavyweight Hoodie", zh: "重磅連帽上衣" },
    price: 1980,
    description: {
      en: "Thick brushed fleece with a boxy fit and a double-layer hood that holds its shape.",
      zh: "厚實內刷毛布料，寬鬆版型，雙層帽子挺而不塌。"
    },
    images: ["images/product-03-a.jpg", "images/product-03-b.jpg"],
    featured: true
  },

  // ---------- BOTTOMS ----------
  {
    id: "04",
    category: "bottoms",
    name: { en: "Training Shorts", zh: "訓練短褲" },
    price: 1080,
    description: {
      en: "Cut above the knee in stretch woven fabric, with a zip pocket for your phone and keys.",
      zh: "膝上長度，彈性平織布料，附拉鍊口袋，可放手機與鑰匙。"
    },
    images: ["images/product-04-a.jpg", "images/product-04-b.jpg"],
    featured: true
  },
  {
    id: "05",
    category: "bottoms",
    name: { en: "Tapered Joggers", zh: "錐形束口褲" },
    price: 1580,
    description: {
      en: "Roomy at the thigh, narrow at the ankle. Clean enough to wear to class or to work.",
      zh: "大腿寬鬆、褲口收窄，俐落的線條上課上班都能穿。"
    },
    images: ["images/product-05-a.jpg", "images/product-05-b.jpg"],
    featured: true
  },
  {
    id: "06",
    category: "bottoms",
    name: { en: "Relaxed Sweatpants", zh: "寬版棉褲" },
    price: 1680,
    description: {
      en: "Straight, loose legs in heavy cotton. For warm-ups, rest days and the trip home.",
      zh: "直筒寬版剪裁，厚磅棉料。熱身、休息日、回家路上都合適。"
    },
    images: ["images/product-06-a.jpg", "images/product-06-b.jpg"],
    featured: false
  },

  // ---------- ACCESSORIES ----------
  {
    id: "07",
    category: "accessories",
    name: { en: "Lifting Gloves", zh: "重訓手套" },
    price: 690,
    description: {
      en: "Padded palms for grip and a breathable back, with a wide strap at the wrist.",
      zh: "掌心加厚防滑，手背透氣，搭配寬版腕帶。"
    },
    images: ["images/product-07-a.jpg", "images/product-07-b.jpg"],
    featured: false
  },
  {
    id: "08",
    category: "accessories",
    name: { en: "Crew Socks, 3 Pairs", zh: "中筒襪三入組" },
    price: 420,
    description: {
      en: "Cushioned at the heel and toe, with a ribbed cuff that stays up.",
      zh: "腳跟與腳尖加厚緩衝，羅紋襪口不易滑落。"
    },
    images: ["images/product-08-a.jpg", "images/product-08-b.jpg"],
    featured: false
  },
  {
    id: "09",
    category: "accessories",
    name: { en: "Lifting Belt", zh: "重訓腰帶" },
    price: 1280,
    description: {
      en: "Firm support for squats and deadlifts, with a quick-release buckle.",
      zh: "深蹲與硬舉時提供穩定支撐，快拆扣環穿脫方便。"
    },
    images: ["images/product-09-a.jpg", "images/product-09-b.jpg"],
    featured: false
  }
];
