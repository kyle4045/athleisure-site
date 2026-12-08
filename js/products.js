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
    name: { en: "Baselayer Tee", zh: "機能底層短袖" },
    price: 1080,
    description: {
      en: "A close-fitting baselayer in light stretch fabric. Raglan sleeves move with you on presses and pulls, and it dries fast between sets.",
      zh: "輕薄彈性布料的貼身底層衣。插肩袖設計，推舉、划船都好活動，組間休息就快乾。"
    },
    images: ["images/product-01-a.jpg", "images/product-01-b.jpg"],
    featured: true
  },
  {
    id: "03",
    category: "tops",
    name: { en: "Seamless Tee", zh: "無縫針織短袖" },
    price: 1380,
    description: {
      en: "Knitted in one piece, so there are no side seams to rub. Tonal panels on the shoulders and sides follow the shape of your upper body.",
      zh: "一體成型針織，側邊沒有車縫線，不易摩擦。肩部與側身的同色系織紋，順著上半身線條。"
    },
    images: ["images/product-03-a.jpg", "images/product-03-b.jpg"],
    featured: false
  },
  {
    id: "04",
    category: "tops",
    name: { en: "Oversized Back-Print Tee", zh: "寬版背後大字短袖" },
    price: 1280,
    description: {
      en: "Heavyweight cotton with dropped shoulders and a boxy fit. The large OFFRACK print sits across the back in a quiet tonal grey.",
      zh: "厚磅純棉，落肩寬版剪裁。背後的 OFFRACK 大字採低調同色系灰。"
    },
    images: ["images/product-04-a.jpg", "images/product-04-b.jpg"],
    featured: true
  },
  {
    id: "05",
    category: "tops",
    name: { en: "Compression Tee", zh: "緊身壓縮短袖" },
    price: 980,
    description: {
      en: "A tight compression fit in smooth, stretchy fabric that holds its shape set after set. Small spaced-out wordmark on the chest.",
      zh: "光滑高彈性布料的緊身壓縮版型，一組接一組都不變形。胸前印有小字間距的品牌字樣。"
    },
    images: ["images/product-05-a.jpg", "images/product-05-b.jpg"],
    featured: false
  },

  // ---------- BOTTOMS ----------
  {
    id: "02",
    category: "bottoms",
    name: { en: "5\" Training Shorts", zh: "5 吋訓練短褲" },
    price: 1180,
    description: {
      en: "Light woven shorts with a 5-inch inseam, an elastic drawcord waist and side pockets. Short enough for squats, clean enough for the street.",
      zh: "5 吋內長的輕量平織短褲，鬆緊抽繩褲頭加側邊口袋。深蹲不卡腿，穿上街也俐落。"
    },
    images: ["images/product-02-a.jpg", "images/product-02-b.jpg"],
    featured: true
  },

  // ---------- ACCESSORIES ----------
  {
    id: "06",
    category: "accessories",
    name: { en: "Lifting Grips", zh: "重訓拉力帶" },
    price: 1680,
    description: {
      en: "Padded wrist wraps with a rubber palm grip that wraps the bar for heavy pulls and deadlifts. Metal D-ring buckle, sold as a pair.",
      zh: "加厚護腕搭配橡膠掌心握帶，硬舉、划船時包覆槓鈴更好抓。金屬 D 形扣環，一組兩入。"
    },
    images: ["images/product-06-a.jpg", "images/product-06-b.jpg"],
    featured: true
  }
];
