export type Lang = "en" | "hi";

export type CategoryKey =
  | "all"
  | "dry-fruits"
  | "superfoods"
  | "treats"
  | "hampers";

export type ArtworkId =
  | "badam"
  | "kaju"
  | "pista"
  | "brazil"
  | "akhrot"
  | "anjeer"
  | "kunafa"
  | "brittle"
  | "hamper";

export interface ProductVariant {
  label: string;
  price: number;
  mrp: number;
  unitNote: string;
  saveTag: string;
  isFamilyPack?: boolean;
}

export interface Product {
  id: string;
  category: Exclude<CategoryKey, "all">;
  artwork: ArtworkId;
  image: string;
  tag: string;
  nameEn: string;
  nameHi: string;
  keywords: string;
  descEn: string;
  descHi: string;
  defaultVariantIdx: number;
  variants: ProductVariant[];
}

export type BulkTierKey = "classic" | "royal" | "shahi";

export interface BulkTierInfo {
  key: BulkTierKey;
  name: string;
  price: number;
  contents: string;
}

export const STORE_INFO = {
  name: "THE GOURMET STORE",
  handle: "@thegourmetstorevizag",
  associatedTelugu: "చేతన్ మార్కెటింగ్ · Chetan Marketing",
  address:
    "D.No.28-10-20, Opposite Alkapuri Hotel, Suryabagh, Visakhapatnam, Andhra Pradesh 530020",
  plusCode: "P77X+2R Visakhapatnam",
  landmarks: "Near Alkapuri Hotel, Melody Theatre & Jagadamba Junction",
  phoneDisplay: "+91 98331 27745",
  phoneRaw: "919833127745",
  landlineDisplay: "0891-2746442",
  whatsappCatalogueUrl: "https://wa.me/c/917032915524",
  instagramUrl: "https://www.instagram.com/thegourmetstorevizag/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Gourmet+Store+Opposite+Alkapuri+Hotel+Suryabagh+Visakhapatnam+530020",
  hours: "9:00 AM – 9:30 PM Daily (Mon–Sun)",
  rating: "4.8 ★",
  reviewCount: "52+ Google Reviews",
} as const;

export const BULK_OCCASIONS = [
  "Corporate Bulk",
  "Festive Hamper",
  "Wedding Bhaji",
  "Happiness Box",
] as const;

export type BulkOccasion = (typeof BULK_OCCASIONS)[number];

export const BULK_TIERS: Record<BulkTierKey, BulkTierInfo> = {
  classic: {
    key: "classic",
    name: "Classic 4-Mewa",
    price: 850,
    contents: "600g · Badam, Kaju, Pista, Kishmish",
  },
  royal: {
    key: "royal",
    name: "Gourmet Happiness Box",
    price: 1450,
    contents: "1kg · Dry Fruits, Imported Chocolates & Brittle",
  },
  shahi: {
    key: "shahi",
    name: "Signature Dubai Kunafa",
    price: 2200,
    contents: "1.2kg · Premium Nuts + Dubai Kunafa + Kesar",
  },
};

export const CATEGORY_KEYS: CategoryKey[] = [
  "all",
  "dry-fruits",
  "superfoods",
  "treats",
  "hampers",
];

export const PRODUCTS: Product[] = [
  {
    id: "brazil-nuts",
    category: "superfoods",
    artwork: "brazil",
    image: "/products/brazil.jpg",
    tag: "BRAZIL · SELENIUM RICH",
    nameEn: "Premium Brazil Nuts",
    nameHi: "प्रीमियम ब्राज़ील नट्स",
    keywords: "brazil nuts selenium thyroid immune healthy snacking ब्राज़ील नट्स",
    descEn:
      "Small nut, BIG nutrition! Natural source of selenium supporting thyroid & immune health—just 1 nut a day.",
    descHi:
      "सेलेनियम का प्राकृतिक स्रोत जो थायरॉइड और इम्यूनिटी के लिए लाभकारी है—रोज़ बस 1 नट।",
    defaultVariantIdx: 1,
    variants: [
      { label: "200g", price: 480, mrp: 540, unitNote: "₹2,400/kg", saveTag: "" },
      { label: "500g", price: 1120, mrp: 1280, unitNote: "₹2,240/kg", saveTag: "Save 12%" },
      { label: "1kg", price: 2080, mrp: 2400, unitNote: "₹2,080/kg", saveTag: "Save 13%", isFamilyPack: true },
    ],
  },
  {
    id: "mamra-badam",
    category: "dry-fruits",
    artwork: "badam",
    image: "/products/badam.jpg",
    tag: "KASHMIR · HIGH OIL",
    nameEn: "Kashmiri Mamra Badam",
    nameHi: "कश्मीरी मामरा बादाम",
    keywords: "badam almond almonds mamra kashmiri बादाम मामरा",
    descEn: "Rich natural almond oil, sweet crunch, completely unpolished fresh crop.",
    descHi: "अधिक प्राकृतिक तेल, मीठा स्वाद, 100% बिना पॉलिश ताज़ा फसल।",
    defaultVariantIdx: 1,
    variants: [
      { label: "250g", price: 620, mrp: 680, unitNote: "₹2,480/kg", saveTag: "" },
      { label: "500g", price: 1180, mrp: 1320, unitNote: "₹2,360/kg", saveTag: "Save 11%" },
      { label: "1kg", price: 2180, mrp: 2480, unitNote: "₹2,180/kg", saveTag: "Save 12%", isFamilyPack: true },
    ],
  },
  {
    id: "goan-kaju",
    category: "dry-fruits",
    artwork: "kaju",
    image: "/products/kaju.jpg",
    tag: "GOA · W180 KING",
    nameEn: "Goan W180 King Kaju",
    nameHi: "गोवा W180 किंग काजू",
    keywords: "kaju cashew cashews w180 goa jumbo काजू",
    descEn: "Extra-large ivory whole cashews with naturally creamy sweetness.",
    descHi: "सबसे बड़े साबुत मलाईदार काजू, ताज़ी फसल।",
    defaultVariantIdx: 1,
    variants: [
      { label: "250g", price: 340, mrp: 380, unitNote: "₹1,360/kg", saveTag: "" },
      { label: "500g", price: 650, mrp: 740, unitNote: "₹1,300/kg", saveTag: "Save 12%" },
      { label: "1kg", price: 1190, mrp: 1360, unitNote: "₹1,190/kg", saveTag: "Save 12%", isFamilyPack: true },
    ],
  },
  {
    id: "dubai-kunafa",
    category: "treats",
    artwork: "kunafa",
    image: "/products/kunafa.jpg",
    tag: "EXOTIC · DUBAI KUNAFA",
    nameEn: "Dubai Kunafa Pistachio Chocolate",
    nameHi: "दुबई कुनाफ़ा पिस्ता चॉकलेट",
    keywords: "dubai kunafa chocolate pistachio exotic viral imported chocolates दुबई कुनाफा",
    descEn:
      "Exotic artisanal chocolate filled with crispy golden kunafa pastry & rich pistachio cream.",
    descHi: "क्रिस्पी गोल्डन कुनाफ़ा और पिस्ता क्रीम से भरी खास इम्पोर्टेड चॉकलेट।",
    defaultVariantIdx: 0,
    variants: [
      { label: "1 Bar", price: 690, mrp: 780, unitNote: "200g Signature Bar", saveTag: "Bestseller" },
      { label: "2 Bars", price: 1320, mrp: 1560, unitNote: "₹660/bar", saveTag: "Save 15%" },
      { label: "4 Bars", price: 2490, mrp: 3120, unitNote: "₹623/bar · Gift Box", saveTag: "Save 20%", isFamilyPack: true },
    ],
  },
  {
    id: "almond-brittle",
    category: "treats",
    artwork: "brittle",
    image: "/products/brittle.jpg",
    tag: "HOUSE SPECIAL · MUST TRY",
    nameEn: "Signature Almond Brittle",
    nameHi: "सिग्नेचर आलमंड ब्रिटल",
    keywords: "almond brittle chikki roasted caramelized snacks must try vizag ब्रिटल चिक्की",
    descEn:
      "Vizag customer-favorite! Crisp caramelized roasted almond brittle crafted in small fresh batches.",
    descHi: "ग्राहकों की पहली पसंद! भुने बादाम और कैरामल से बनी कुरकुरी आलमंड ब्रिटल।",
    defaultVariantIdx: 1,
    variants: [
      { label: "250g", price: 320, mrp: 360, unitNote: "₹1,280/kg", saveTag: "" },
      { label: "500g", price: 610, mrp: 695, unitNote: "₹1,220/kg", saveTag: "Must Try" },
      { label: "1kg", price: 1120, mrp: 1280, unitNote: "₹1,120/kg", saveTag: "Save 12%", isFamilyPack: true },
    ],
  },
  {
    id: "iranian-pista",
    category: "dry-fruits",
    artwork: "pista",
    image: "/products/pista.jpg",
    tag: "IRAN · GREEN KERNEL",
    nameEn: "Iranian Roasted Salted Pista",
    nameHi: "ईरानी रोस्टेड पिस्ता",
    keywords: "pista pistachio pistachios roasted salted irani पिस्ता",
    descEn: "Naturally open shells, lightly rock-salted, vibrant emerald kernels.",
    descHi: "प्राकृतिक रूप से खुले छिलके, हल्का सेंधा नमक भुना।",
    defaultVariantIdx: 1,
    variants: [
      { label: "250g", price: 390, mrp: 440, unitNote: "₹1,560/kg", saveTag: "" },
      { label: "500g", price: 750, mrp: 850, unitNote: "₹1,500/kg", saveTag: "Save 12%" },
      { label: "1kg", price: 1370, mrp: 1560, unitNote: "₹1,370/kg", saveTag: "Save 12%", isFamilyPack: true },
    ],
  },
  {
    id: "afghani-anjeer",
    category: "superfoods",
    artwork: "anjeer",
    image: "/products/anjeer.jpg",
    tag: "AFGHANISTAN · JUMBO",
    nameEn: "Afghani Jumbo Anjeer",
    nameHi: "अफगानी जंबो अंजीर",
    keywords: "anjeer fig figs afghani jumbo fibre अंजीर",
    descEn: "Sun-dried, soft-chew golden figs—zero added sugar or sulphur bleach.",
    descHi: "धूप में सुखाई गई नरम और मीठी जंबो अंजीर।",
    defaultVariantIdx: 1,
    variants: [
      { label: "250g", price: 440, mrp: 495, unitNote: "₹1,760/kg", saveTag: "" },
      { label: "500g", price: 840, mrp: 950, unitNote: "₹1,680/kg", saveTag: "Save 12%" },
      { label: "1kg", price: 1540, mrp: 1760, unitNote: "₹1,540/kg", saveTag: "Save 12%", isFamilyPack: true },
    ],
  },
  {
    id: "happiness-gift-box",
    category: "hampers",
    artwork: "hamper",
    image: "/products/mix.jpg",
    tag: "CUSTOM · HAPPINESS BOX",
    nameEn: "Customized Happiness Gift Box",
    nameHi: "कस्टम हैप्पीनेस गिफ्ट बॉक्स",
    keywords: "hamper gift box happiness corporate gail diwali shaadi festive भाजी बॉक्स गिफ्ट",
    descEn:
      "Curated with premium dry fruits, imported chocolates & Dubai Kunafa—custom-packed for celebrations & corporate gifting.",
    descHi:
      "प्रीमियम ड्राई फ्रूट्स, इम्पोर्टेड चॉकलेट और दुबई कुनाफ़ा के साथ कस्टम गिफ्ट बॉक्स।",
    defaultVariantIdx: 0,
    variants: [
      { label: "1 Box", price: 1450, mrp: 1650, unitNote: "1kg Gourmet Box", saveTag: "Save 12%" },
      { label: "10 Box", price: 13050, mrp: 14500, unitNote: "₹1,305/box", saveTag: "10% Bulk" },
      { label: "50+ Box", price: 61625, mrp: 72500, unitNote: "₹1,233/box", saveTag: "15% Bulk" },
    ],
  },
];

export const CUSTOMER_REVIEWS = [
  {
    quote:
      "Fresh stock, tightly packed, and hygienic service. Their Almond Brittle and imported chocolates are an absolute must-try in Vizag!",
    author: "Verified Vizag Customer",
    tag: "4.8 ★ Google Maps · Retail & Treats",
  },
  {
    quote:
      "400 Boxes. One Happy Milestone! Supplied customized gift boxes for GAIL India with care, on-time delivery, and top-notch dry fruit quality.",
    author: "Corporate Milestone · GAIL India",
    tag: "400+ Bulk Order Executed",
  },
  {
    quote:
      "Mr. Jatin is super helpful with custom box designs and suggestions. Reasonable prices compared to market for such fresh, unpolished quality.",
    author: "Festive Gifting Client",
    tag: "Custom Happiness Boxes",
  },
] as const;

export const TRANSLATIONS = {
  en: {
    lang_btn: "हिंदी",
    util_shipping_prefix: "Free Vizag & Pan-India Delivery above",
    util_unpolished: "Newly Renovated Store · Suryabagh, Vizag",
    util_whatsapp: "Bulk & Gift Orders: +91 98331 27745",
    brand_sub: "SURYABAGH, VISAKHAPATNAM · 4.8★ RATED",
    nav_shop: "Shop Store",
    nav_family: "Family Packs (1kg)",
    nav_wedding: "Corporate & Gift Hampers",
    nav_purity: "Visit & Reviews",
    nav_cart: "Cart",
    hero_pill: "4.8 ★ (52+ Reviews) · Opp. Alkapuri Hotel, Suryabagh",
    hero_title_1: "Vizag’s Premier Dry Fruits,",
    hero_title_2: "Exotic Treats & Gift Hampers.",
    hero_metric_1: "Boxes Delivered to GAIL India",
    hero_metric_2_val: "4.8 ★",
    hero_metric_2: "Google Maps Rating",
    hero_metric_3_val: "9 AM–9:30",
    hero_metric_3: "Open All 7 Days",
    hero_cta_primary: "Explore Fresh Collection",
    hero_cta_secondary: "Corporate & Bulk Enquiry",
    hero_badge_batch: "Upgraded Airtight Packaging · Fresh Crop",
    hero_platter_caption: "Curated Dry Fruits, Brazil Nuts & Treats",
    hero_platter_tested: "Fresh Stock · Tightly Packed",
    trust_1_title: "Upgraded Freshness Packaging",
    trust_1_desc:
      "Following our Aug 2026 store renovation, every pack uses new airtight food-grade packaging for longer crunch and aroma.",
    trust_2_title: "Reasonable Honest Pricing",
    trust_2_desc:
      "Praised across 52+ Vizag reviews for fair pricing. Switch to 1kg family packs and save up to 12% automatically.",
    trust_3_title: "Exotic & Wellness Range",
    trust_3_desc:
      "From selenium-rich Brazil Nuts and Mamra Badam to viral Dubai Kunafa, imported chocolates, and Almond Brittle.",
    trust_4_title: "400+ Box Corporate Track Record",
    trust_4_desc:
      "Trusted by GAIL India and Vizag families. Personal design guidance by Mr. Jatin with custom embossing & GST billing.",
    cat_eyebrow: "SURYABAGH’S FINEST · FRESH STOCK",
    cat_title: "Dry Fruits, Healthy Snacks & Exotic Treats",
    cat_sub: "Compare pack weights, save up to 12% on 1kg packs, or customize your Happiness Box.",
    search_placeholder: "Search Brazil Nuts, Badam, Kunafa, Brittle...",
    empty_search_title: "No matching items found",
    empty_search_desc:
      "Try searching for Brazil Nuts, Badam, Kaju, Dubai Kunafa, Almond Brittle, or Hampers.",
    empty_search_btn: "Show All Products",
    add_to_cart: "Add to Cart",
    bulk_eyebrow: "GAIL INDIA 400-BOX MILESTONE · CORPORATE & FESTIVE",
    bulk_title: "Customized Happiness Boxes & Corporate Bulk",
    bulk_desc:
      "From 400+ corporate boxes for GAIL India to personalized wedding & Diwali hampers—every box is curated to your taste with dry fruits, imported chocolates, and exotic treats like Dubai Kunafa, complete with GST billing.",
    bulk_preview_label: "Live Custom Box Lid Preview",
    bulk_calc_title: "Instant Bulk & Corporate Estimator",
    bulk_gst_pill: "GST Invoice Ready",
    bulk_step_1: "1. Select Occasion",
    bulk_step_2: "2. Choose Box Tier",
    bulk_step_3: "3. Number of Boxes",
    bulk_boxes_unit: "Boxes",
    bulk_step_4: "4. Custom Family / Company Name (Optional)",
    bulk_est_label: "Estimated Bulk Total (Inclusive of Custom Packaging)",
    bulk_cta: "Send WhatsApp Bulk Enquiry",
    footer_about:
      "The Gourmet Store (associated with Chetan Marketing / చేతన్ మార్కెటింగ్) — Vizag’s newly renovated destination for premium dry fruits, healthy snacks, imported chocolates, and bespoke gift hampers.",
    footer_links_title: "Quick Links",
    footer_wholesale_title: "Visit Our Suryabagh Store",
    footer_wholesale_desc:
      "D.No.28-10-20, Opposite Alkapuri Hotel, Suryabagh, Visakhapatnam, AP 530020 (Near Melody Theatre & Jagadamba · Plus Code: P77X+2R)",
    footer_signoff:
      "“Where is quality, there is @thegourmetstorevizag” — Eat good, feel good.",
    cart_title: "Your Gourmet Basket",
    cart_sub: "Tightly packed fresh from our Suryabagh store",
    cart_subtotal: "Subtotal",
    cart_savings: "Family Pack & MRP Savings",
    cart_delivery: "Delivery",
    cart_total: "Total Payable",
    cart_gst_note: "Inclusive of all GST & airtight packaging",
    cart_checkout_btn: "Proceed to Checkout",
    cats: {
      all: "All Items",
      "dry-fruits": "Dry Fruits & Nuts",
      superfoods: "Brazil Nuts & Superfoods",
      treats: "Dubai Kunafa & Brittle",
      hampers: "Happiness Gift Boxes",
    },
  },
  hi: {
    lang_btn: "English",
    util_shipping_prefix: "से ऊपर फ्री डिलीवरी",
    util_unpolished: "नया रेनोवेटेड स्टोर · सूर्याबाग, विशाखापत्तनम",
    util_whatsapp: "बल्क व गिफ्ट ऑर्डर: +91 98331 27745",
    brand_sub: "सूर्याबाग, विशाखापत्तनम · 4.8★ रेटिंग",
    nav_shop: "स्टोर देखें",
    nav_family: "फैमिली पैक (1kg)",
    nav_wedding: "कॉर्पोरेट व गिफ्ट हैम्पर्स",
    nav_purity: "स्टोर व रिव्यूज़",
    nav_cart: "टोकरी",
    hero_pill: "4.8 ★ (52+ रिव्यूज़) · अलकापुरी होटल के सामने, सूर्याबाग",
    hero_title_1: "वाइज़ैग का प्रमुख ड्राई फ्रूट्स,",
    hero_title_2: "एग्ज़ॉटिक ट्रीट्स और गिफ्ट स्टोर।",
    hero_metric_1: "GAIL India को डिलीवर किए गए बॉक्स",
    hero_metric_2_val: "4.8 ★",
    hero_metric_2: "Google Maps रेटिंग",
    hero_metric_3_val: "9 AM–9:30",
    hero_metric_3: "सभी 7 दिन खुला",
    hero_cta_primary: "ताज़ा कलेक्शन देखें",
    hero_cta_secondary: "कॉर्पोरेट व बल्क पूछताछ",
    hero_badge_batch: "अपग्रेडेड एयरटाइट पैकेजिंग · ताज़ा स्टॉक",
    hero_platter_caption: "शाही ड्राई फ्रूट्स, ब्राज़ील नट्स व चॉकलेट्स",
    hero_platter_tested: "ताज़ा स्टॉक · हाइजीनिक पैकिंग",
    trust_1_title: "नई एयरटाइट पैकेजिंग",
    trust_1_desc:
      "अगस्त 2026 स्टोर रेनोवेशन के बाद, हर पैक नई प्रीमियम पैकेजिंग में आता है ताकि ताज़गी और कुरकुरापन बना रहे।",
    trust_2_title: "ईमानदार और सही दाम",
    trust_2_desc:
      "52+ वाइज़ैग रिव्यूज़ में सराहा गया। 1kg फैमिली पैक चुनें और हर ऑर्डर पर 12% तक की सीधी बचत पाएं।",
    trust_3_title: "एग्ज़ॉटिक और हेल्दी रेंज",
    trust_3_desc:
      "सेलेनियम से भरपूर ब्राज़ील नट्स और मामरा बादाम से लेकर दुबई कुनाफ़ा, इम्पोर्टेड चॉकलेट और आलमंड ब्रिटल तक।",
    trust_4_title: "400+ बॉक्स कॉर्पोरेट अनुभव",
    trust_4_desc:
      "GAIL India और वाइज़ैग परिवारों का भरोसा। जतिन जी द्वारा कस्टम बॉक्स डिज़ाइन सहायता और पक्का GST बिल।",
    cat_eyebrow: "सूर्याबाग का सर्वश्रेष्ठ · ताज़ा स्टॉक",
    cat_title: "ड्राई फ्रूट्स, हेल्दी स्नैक्स व एग्ज़ॉटिक ट्रीट्स",
    cat_sub: "सही वज़न चुनें, 1kg पैक पर 12% बचाएं या अपना कस्टम हैप्पीनेस बॉक्स बनाएं।",
    search_placeholder: "खोजें: Brazil Nuts, Badam, Kunafa, Brittle...",
    empty_search_title: "कोई मिलता-जुलता आइटम नहीं मिला",
    empty_search_desc:
      "कृपया Brazil Nuts, Badam, Kaju, Dubai Kunafa, Almond Brittle या Hampers खोजें।",
    empty_search_btn: "सभी उत्पाद दिखाएं",
    add_to_cart: "टोकरी में जोड़ें",
    bulk_eyebrow: "GAIL INDIA 400-बॉक्स माइलस्टोन · कॉर्पोरेट व फेस्टिव",
    bulk_title: "कस्टम हैप्पीनेस बॉक्स और कॉर्पोरेट बल्क ऑर्डर",
    bulk_desc:
      "GAIL India के 400+ कॉर्पोरेट बॉक्स से लेकर शादी व दिवाली गिफ्टिंग तक—ड्राई फ्रूट्स, इम्पोर्टेड चॉकलेट और दुबई कुनाफ़ा के साथ हर बॉक्स आपकी पसंद से तैयार, GST बिल सहित।",
    bulk_preview_label: "लाइव कस्टम बॉक्स प्रीव्यू",
    bulk_calc_title: "तुरंत बल्क व कॉर्पोरेट कैलकुलेटर",
    bulk_gst_pill: "GST बिल उपलब्ध",
    bulk_step_1: "1. अवसर चुनें",
    bulk_step_2: "2. बॉक्स की श्रेणी चुनें",
    bulk_step_3: "3. बॉक्स की संख्या",
    bulk_boxes_unit: "बॉक्स",
    bulk_step_4: "4. परिवार या कंपनी का नाम (वैकल्पिक)",
    bulk_est_label: "अनुमानित बल्क राशि (कस्टम पैकेजिंग सहित)",
    bulk_cta: "WhatsApp पर बल्क कोटेशन मंगवाएं",
    footer_about:
      "The Gourmet Store (Chetan Marketing / చేతన్ మార్కెటింగ్ से संबद्ध) — प्रीमियम ड्राई फ्रूट्स, हेल्दी स्नैक्स, इम्पोर्टेड चॉकलेट और कस्टम गिफ्ट हैम्पर्स के लिए वाइज़ैग का प्रमुख स्टोर।",
    footer_links_title: "त्वरित लिंक",
    footer_wholesale_title: "हमारे सूर्याबाग स्टोर पर पधारें",
    footer_wholesale_desc:
      "D.No.28-10-20, अलकापुरी होटल के सामने, सूर्याबाग, विशाखापत्तनम, AP 530020 (मेलोडी थिएटर व जगदंबा जंक्शन के पास · Plus Code: P77X+2R)",
    footer_signoff:
      "“Where is quality, there is @thegourmetstorevizag” — अच्छा खाएं, स्वस्थ रहें।",
    cart_title: "आपकी गॉरमेट टोकरी",
    cart_sub: "हमारे सूर्याबाग स्टोर से ताज़ा पैकिंग",
    cart_subtotal: "कुल मूल्य",
    cart_savings: "फैमिली पैक व MRP बचत",
    cart_delivery: "डिलीवरी शुल्क",
    cart_total: "देय राशि",
    cart_gst_note: "सभी GST और एयरटाइट पैकिंग सहित",
    cart_checkout_btn: "चेकआउट के लिए आगे बढ़ें",
    cats: {
      all: "सभी उत्पाद",
      "dry-fruits": "ड्राई फ्रूट्स व नट्स",
      superfoods: "ब्राज़ील नट्स व सुपरफूड",
      treats: "दुबई कुनाफ़ा व ब्रिटल",
      hampers: "हैप्पीनेस गिफ्ट बॉक्स",
    },
  },
} as const;

export function formatINR(amount: number): string {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

export function getBulkDiscountRate(qty: number): number {
  if (qty >= 250) return 0.2;
  if (qty >= 100) return 0.15;
  return 0.1;
}
