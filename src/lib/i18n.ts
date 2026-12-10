import type { NewsArticle, Showroom, SiteConfig } from "@/types";

export type Lang = "vi" | "en";

export const CATEGORY_LABELS_I18N: Record<Lang, Record<string, string>> = {
  vi: {
    "tat-ca": "Tất cả sản phẩm",
    "ruou-vang": "Rượu Vang",
    "vang-y": "Rượu Vang Ý",
    "vang-phap": "Rượu Vang Pháp",
    "vang-chile": "Rượu Vang Chile",
    "champagne-vang-no": "Champagne & Vang Nổ",
    "ruou-manh": "Rượu Mạnh",
    "phu-kien": "Phụ Kiện Rượu Vang",
    "qua-tang": "Hộp Quà & Quà Tặng",
  },
  en: {
    "tat-ca": "All Products",
    "ruou-vang": "Wines",
    "vang-y": "Italian Wine",
    "vang-phap": "French Wine",
    "vang-chile": "Chilean Wine",
    "champagne-vang-no": "Champagne & Sparkling",
    "ruou-manh": "Spirits & Whisky",
    "phu-kien": "Wine Accessories",
    "qua-tang": "Corporate Gifts",
  },
};

export function getCompanyName(config: SiteConfig, lang: Lang): string {
  if (lang === "vi") return config.companyName;
  return "NOBLE WINE CO., LTD";
}

export function translateShowroom(s: Showroom, lang: Lang): Showroom {
  if (lang === "vi") return s;
  if (s.id === "hn") {
    return {
      ...s,
      name: "Noble Wine Hanoi Showroom",
      city: "Hanoi",
      address: "No. 6 Dich Vong Hau St., Cau Giay Ward, Hanoi",
      hours: "08:30 - 21:30 (Open daily)",
    };
  }
  if (s.id === "hcm") {
    return {
      ...s,
      name: "Noble Wine Ho Chi Minh City Showroom",
      city: "Ho Chi Minh City",
      address: "49 Nguyen Huu Canh St., Thanh My Tay Ward, Ho Chi Minh City",
      hours: "08:30 - 21:30 (Open daily)",
    };
  }
  return s;
}

export function translateProducer(producer: string, lang: Lang): string {
  if (lang === "vi") return producer;
  return producer
    .replace("Công ty hợp danh Matsui Shuzo, Nhật Bản", "Matsui Shuzo Distillery, Japan")
    .replace("Vùng Highland, Scotland", "Highland Region, Scotland")
    .replace(", Pháp", ", France")
    .replace(", Italia", ", Italy");
}

export function translateCountry(country: string, lang: Lang): string {
  if (lang === "vi") return country;
  const map: Record<string, string> = {
    "Ý": "Italy",
    "Pháp": "France",
    "Chile": "Chile",
    "Tây Ban Nha": "Spain",
    "Bồ Đào Nha": "Portugal",
    "Úc": "Australia",
    "New Zealand": "New Zealand",
    "Mỹ": "USA",
    "Argentina": "Argentina",
    "Nam Phi": "South Africa",
    "Đức": "Germany",
    "Hungary": "Hungary",
    "Nga": "Russia",
    "Việt Nam": "Vietnam",
    "Nhật Bản": "Japan",
    "Scotland": "Scotland",
    "Ireland": "Ireland",
    "Đài Loan": "Taiwan",
    "Canada": "Canada",
  };
  return map[country] || country;
}

export function translateWineType(wineType: string, lang: Lang): string {
  if (lang === "vi") return wineType;
  const map: Record<string, string> = {
    "Vang đỏ": "Red Wine",
    "Vang đỏ Organic": "Organic Red Wine",
    "Vang trắng": "White Wine",
    "Vang trắng, ngọt": "Sweet White Wine",
    "Vang hồng": "Rosé Wine",
    "Vang ngọt": "Sweet Wine",
    "Champagne, trắng": "Champagne (Brut / White)",
    "Vang nổ, trắng": "Sparkling White Wine",
    "Vang nổ, hồng": "Sparkling Rosé Wine",
    "Vang cường hóa": "Fortified Wine",
    "Vang 0 độ": "Non-Alcoholic Wine",
    "Vang tươi": "Fresh Wine",
    Whisky: "Whisky",
    "Single Malt Whisky": "Single Malt Whisky",
    "Pure Malt Whisky": "Pure Malt Whisky",
    "Blended Whisky": "Blended Whisky",
    Cognac: "Cognac",
    Brandy: "Brandy",
    Vodka: "Vodka",
    Gin: "Gin",
    Rum: "Rum",
    Tequila: "Tequila",
    Sake: "Sake",
    Decanter: "Decanter",
    "Ly rượu vang": "Wine Glasses",
    "Tủ rượu vang": "Wine Coolers",
    "Phụ kiện khác": "Other Accessories",
  };
  return map[wineType] || wineType;
}

export function translateNewsArticle(a: NewsArticle, lang: Lang): NewsArticle {
  if (lang === "vi") return a;
  const enMap: Record<
    string,
    Pick<NewsArticle, "title" | "category" | "excerpt" | "content">
  > = {
    "news-1": {
      category: "Wine Knowledge",
      title: "How to Choose Authentic Italian Primitivo Wines by Budget",
      excerpt:
        "Primitivo di Manduria and Puglia remain top best-sellers thanks to their rich, full-bodied flavor and smooth finish.",
      content: [
        "Grown in Puglia (Southern Italy), the Primitivo grape is renowned for high natural sugar levels, producing deep ruby red wines with 14.5% to 18% ABV and a velvety finish.",
        "For everyday gatherings under 500,000đ, IGP labels like Torre Serra Primitivo offer great balance and approachable fruitiness.",
        "In the premium tier above 1,200,000đ (such as Roi Viola, Argivo Riserva, or Colosseum Primitivo 18%), extended oak aging delivers complex notes ideal for VIP hosting and gifting.",
      ],
    },
    "news-2": {
      category: "Wine Culture",
      title: "Saint-Émilion Grand Cru vs. Grand Cru Classé Explained",
      excerpt:
        "Understand Bordeaux's prestigious Right Bank classification to pick the right French bottle for special occasions.",
      content: [
        "Saint-Émilion is one of Bordeaux's oldest appellations, dominated by Merlot and Cabernet Franc.",
        "Saint-Émilion Grand Cru enforces strict yield and aging standards, whereas Saint-Émilion Grand Cru Classé (like Chateau Cap de Mourlin and Chateau Grand Corbin) is a higher distinction periodically reviewed for top estates.",
      ],
    },
    "news-3": {
      category: "Cellar Guide",
      title: "Ideal Serving Temperatures & Decanting Times for Every Wine",
      excerpt:
        "Serving wine at the right temperature unlocks its full bouquet, structure, and balance.",
      content: [
        "Champagne and Prosecco should be well chilled at 6°C – 8°C to preserve crispness and fine bubbles.",
        "White wines (Chardonnay, Malvasia) and sweet Moscato D'Asti shine at 8°C – 12°C.",
        "Full-bodied reds (Primitivo, Amarone, Saint-Émilion Grand Cru) are best served at 16°C – 18°C after 20–45 minutes in a decanter.",
      ],
    },
    "news-4": {
      category: "Whisky World",
      title: "Matsui & The Kurayoshi: Japanese Whisky Craftsmanship by Mount Daisen",
      excerpt:
        "Discover why Matsui Shuzo whiskies are prized by collectors for their pure spring water and Sakura cask finishes.",
      content: [
        "Located in Tottori at the foot of Mount Daisen, Matsui Shuzo Distillery uses exceptionally soft, pure natural mountain spring water.",
        "Alongside 12-Year and 18-Year Pure Malts, Matsui is celebrated for its Sakura (cherry blossom) cask and wine cask finishes.",
      ],
    },
  };
  const tr = enMap[a.id];
  return tr ? { ...a, ...tr } : a;
}

export const DICT = {
  vi: {
    taglineShort: "Nhập Khẩu Chính Hãng",
    taxNote: "Giá bán chưa bao gồm thuế GTGT (VAT)",
    showroomLocations: "Hà Nội & TP. Hồ Chí Minh",
    admin: "Quản trị",
    searchPlaceholder:
      "Tìm tên rượu, giống nho (Primitivo, Chardonnay), Whisky...",
    searchMobilePlaceholder: "Tìm rượu vang, Whisky...",
    searchBtn: "Tìm",
    viewAllSearch: "Xem tất cả kết quả cho",
    hotlineLabel: "Hotline / Tư vấn 24/7",
    chatZalo: "Chat Zalo",
    callHotline: "Gọi Hotline",
    showroom: "Showroom",
    home: "Trang chủ",
    aboutUs: "Về Noble Wine",
    wines: "Rượu Vang",
    spirits: "Rượu Mạnh",
    accessories: "Phụ Kiện",
    gifts: "Quà Tặng",
    news: "Tin Tức",
    stores: "Liên Hệ",
    grapeLabel: "Giống nho",
    allGrapes: "Tất cả giống nho",
    emptyCategorySub:
      "Danh mục đang được cập nhật thêm sản phẩm. Quý khách vui lòng liên hệ Zalo hoặc Hotline để đặt hàng theo yêu cầu.",
    ageGateTitle: "Xác nhận độ tuổi",
    ageGateBody1:
      "Theo quy định pháp luật Việt Nam về kinh doanh đồ uống có cồn, các sản phẩm tại website này",
    ageGateHighlight: "không dành cho người dưới 18 tuổi",
    ageGateBody2: "và phụ nữ đang mang thai.",
    ageGateQuestion:
      "Quý khách vui lòng xác nhận đã đủ 18 tuổi trở lên để tiếp tục truy cập?",
    ageConfirmBtn: "Tôi đã đủ 18 tuổi",
    ageDenyBtn: "Chưa đủ 18 tuổi",
    ageWarning: "Đã uống rượu bia — Không lái xe",
    legalNotice:
      "Sản phẩm không dành cho người dưới 18 tuổi và phụ nữ đang mang thai. Thưởng thức có trách nhiệm — đã uống rượu bia không lái xe!",
    heroBadge: "Nhập khẩu chính hãng",
    heroBanner1Title: "BỘ SƯU TẬP RƯỢU VANG & WHISKY NHẬP KHẨU CHÍNH HÃNG",
    heroBanner1Sub:
      "Tuyển chọn tinh hoa vang Ý, vang Pháp Grand Cru, vang Chile, Champagne & Whisky Nhật Bản - Scotland.",
    heroBanner1Cta: "Khám phá danh mục",
    heroBanner2Title: "QUÀ TẶNG DOANH NGHIỆP & HỘP QUÀ RƯỢU VANG CAO CẤP",
    heroBanner2Sub:
      "Thiết kế hộp quà sang trọng theo ngân sách, hỗ trợ xuất hóa đơn VAT & giao hàng tận nơi toàn quốc.",
    heroBanner2Cta: "Xem giải pháp quà tặng",
    contactConsult: "Liên hệ tư vấn",
    bannerPlaceholder: "Khung chờ Banner Quảng Cáo (1200×500px)",
    bannerPlaceholderSub: "Bạn có thể tải ảnh banner lên tại trang /admin",
    trust1Title: "Giao hàng toàn quốc",
    trust1Sub: "Giao nhanh nội thành Hà Nội & TP.HCM",
    trust2Title: "Cam kết chính hãng 100%",
    trust2Sub: "Đầy đủ tem nhãn, chứng từ nhập khẩu",
    trust3Title: "Đổi trả linh hoạt",
    trust3Sub: "Hỗ trợ đổi mới nếu có lỗi nhà sản xuất",
    trust4Title: "Tư vấn 24/7",
    trust4Sub: "Hotline & Zalo chọn rượu theo ngân sách",
    quickFilterTitle: "Chọn nhanh theo tầm giá & phong cách",
    viewAllProducts: "Xem toàn bộ",
    productsUnit: "sản phẩm",
    viewAll: "Xem tất cả",
    viewDetailBtn: "Xem chi tiết & Tư vấn",
    lowStock: "Còn ít",
    inStock: "Sẵn hàng",
    largeBottle: "Chai lớn",
    waitImage: "Chờ ảnh sản phẩm",
    newsSectionTitle: "Kiến Thức Đồ Uống & Tin Tức",
    readMore: "Đọc tiếp →",
    showroomSectionTitle: "Hệ Thống Showroom",
    showroomSectionSub:
      "Quý khách mua hàng hoặc thử nếm trực tiếp có thể ghé chi nhánh gần nhất",
    filterTitle: "Bộ lọc tìm kiếm",
    filterMobileBtn: "Bộ lọc sản phẩm",
    resetFilter: "Đặt lại",
    keywordLabel: "Từ khóa (tên, giống nho, hãng)",
    keywordPlaceholder: "VD: Primitivo, Grand Cru...",
    originLabel: "Xuất xứ",
    allCountries: "Tất cả quốc gia",
    typeLabel: "Loại rượu",
    allTypes: "Tất cả loại rượu",
    priceLabel: "Mức giá",
    allPrices: "Tất cả mức giá",
    under500: "Dưới 500.000đ",
    p500to1m: "500.000đ – 1.000.000đ",
    p1mto2m: "1.000.000đ – 2.000.000đ",
    over2m: "Trên 2.000.000đ",
    volumeLabel: "Dung tích",
    allVolumes: "Tất cả dung tích",
    vol750: "750 ml (Tiêu chuẩn)",
    vol700: "700 ml (Whisky)",
    volLarge: "Chai lớn (1500ml – 3000ml)",
    abvLabel: "Nồng độ cồn tối thiểu",
    allAbv: "Tất cả nồng độ",
    abv14: "Từ 14% trở lên",
    abv15: "Từ 15% trở lên (Đậm đà)",
    abv40: "Từ 40% trở lên (Rượu mạnh)",
    showing: "Hiển thị",
    sortLabel: "Sắp xếp:",
    sortDefault: "Mặc định",
    sortAsc: "Giá: Thấp đến Cao",
    sortDesc: "Giá: Cao đến Thấp",
    sortAbv: "Nồng độ: Cao đến Thấp",
    noProductsFound: "Không tìm thấy sản phẩm phù hợp với bộ lọc hiện tại.",
    clearFilterBtn: "Xóa bộ lọc để xem tất cả",
    producer: "Hãng sản xuất",
    grape: "Giống nho",
    abv: "Nồng độ cồn",
    volume: "Dung tích",
    stockLowLabel: "Còn ít hàng",
    refPrice: "Giá tham khảo:",
    checkStockNote:
      "Để kiểm tra tình trạng & giá thùng, vui lòng liên hệ trực tiếp.",
    zaloContactBtn: "Liên hệ Zalo",
    hotlineContactBtn: "Liên hệ Hotline",
    formTitle: "Để lại SĐT nhận báo giá & tư vấn nhanh",
    formNamePlaceholder: "Họ và tên (không bắt buộc)",
    formPhonePlaceholder: "Số điện thoại *",
    formNotePlaceholder: "Ghi chú (VD: Lấy 1 thùng, giao Hà Nội/HCM...)",
    formSubmit: "Gửi SĐT",
    formSubmitting: "Đang gửi...",
    formDoneTitle: "Đã nhận yêu cầu tư vấn!",
    formDoneSub:
      "Chuyên viên Noble Wine sẽ liên hệ lại với bạn trong ít phút (giờ làm việc).",
    formSendAnother: "Gửi yêu cầu khác",
    productInfoHeading: "Thông tin sản phẩm",
    tastingHeading: "Ghi chú hương vị (Tasting Notes)",
    pairingHeading: "Kết hợp món ăn (Food Pairing)",
    priceTableHeading: "Bảng giá bán tại Noble Wine",
    priceColType: "Phân loại",
    priceColValue: "Đơn giá",
    priceColNote: "Ghi chú",
    retailRow: "Giá bán lẻ (1 chai)",
    caseRow: "Giá bán theo thùng (6 chai) / Giá sỉ",
    contactBtnText: "Liên hệ",
    caseNote: "Chiết khấu tốt cho nhà hàng, tiệc, doanh nghiệp",
    relatedHeading: "Sản phẩm cùng danh mục",
    footerCatHeading: "Danh Mục Rượu",
    footerPolicyHeading: "Chính Sách & Quy Định",
    footerSupportHeading: "Tư Vấn & Kết Nối",
    footerSupportDesc:
      "Quý khách cần tư vấn chọn rượu theo ngân sách, tiệc cưới, tiếp khách hoặc đặt số lượng lớn vui lòng liên hệ trực tiếp Zalo / Hotline.",
  },
  en: {
    taglineShort: "Authentic Imported Wines",
    taxNote: "Prices exclude VAT",
    showroomLocations: "Hanoi & Ho Chi Minh City",
    admin: "Admin",
    searchPlaceholder:
      "Search wine name, grape (Primitivo, Chardonnay), Whisky...",
    searchMobilePlaceholder: "Search wines, Whisky...",
    searchBtn: "Search",
    viewAllSearch: "View all results for",
    hotlineLabel: "Hotline / 24/7 Concierge",
    chatZalo: "Chat Zalo",
    callHotline: "Call Hotline",
    showroom: "Showrooms",
    home: "Home",
    aboutUs: "About Us",
    wines: "Wines",
    spirits: "Spirits",
    accessories: "Accessories",
    gifts: "Gifts",
    news: "Journal",
    stores: "Contact",
    grapeLabel: "Grape Variety",
    allGrapes: "All Grapes",
    emptyCategorySub:
      "This selection is currently being updated. Please contact us via Zalo or Hotline for bespoke orders.",
    ageGateTitle: "Age Verification",
    ageGateBody1:
      "In accordance with regulations on alcoholic beverages, products on this website are",
    ageGateHighlight: "not intended for persons under 18 years of age",
    ageGateBody2: "or pregnant women.",
    ageGateQuestion:
      "Please confirm that you are 18 years of age or older to continue?",
    ageConfirmBtn: "Yes, I am 18 or older",
    ageDenyBtn: "Under 18",
    ageWarning: "Drink responsibly — Don't drink and drive",
    legalNotice:
      "Not for sale to persons under 18 or pregnant women. Please drink responsibly — never drink and drive!",
    heroBadge: "Authentic Imported Selection",
    heroBanner1Title: "FINE IMPORTED WINES & PREMIUM WHISKY COLLECTION",
    heroBanner1Sub:
      "Curated Italian Primitivo, French Saint-Émilion Grand Cru, Chilean Cabernet, Champagne & Japanese - Scottish Whisky.",
    heroBanner1Cta: "Explore Collection",
    heroBanner2Title: "CORPORATE GIFTING & LUXURY WINE GIFT BOXES",
    heroBanner2Sub:
      "Bespoke gift sets tailored to your budget with full VAT invoicing & nationwide delivery.",
    heroBanner2Cta: "View Gift Selection",
    contactConsult: "Consult with Us",
    bannerPlaceholder: "Promotional Banner Slot (1200×500px)",
    bannerPlaceholderSub: "Upload banner images anytime via /admin",
    trust1Title: "Nationwide Delivery",
    trust1Sub: "Express delivery in Hanoi & HCMC",
    trust2Title: "100% Authentic",
    trust2Sub: "Full import stamps & certificates",
    trust3Title: "Flexible Returns",
    trust3Sub: "7-day replacement for manufacturer defects",
    trust4Title: "24/7 Sommelier Support",
    trust4Sub: "Hotline & Zalo pairing advice",
    quickFilterTitle: "Quick Browse by Budget & Style",
    viewAllProducts: "View all",
    productsUnit: "products",
    viewAll: "View all",
    viewDetailBtn: "Details & Inquiry",
    lowStock: "Limited Stock",
    inStock: "In Stock",
    largeBottle: "Large Format",
    waitImage: "Image Coming Soon",
    newsSectionTitle: "Wine Knowledge & Journal",
    readMore: "Read more →",
    showroomSectionTitle: "Showrooms",
    showroomSectionSub:
      "Visit our nearest showroom for private tasting and personalized selection",
    filterTitle: "Filter Selection",
    filterMobileBtn: "Filters",
    resetFilter: "Reset",
    keywordLabel: "Keyword (name, grape, winery)",
    keywordPlaceholder: "e.g., Primitivo, Grand Cru...",
    originLabel: "Country of Origin",
    allCountries: "All Countries",
    typeLabel: "Wine / Spirit Type",
    allTypes: "All Types",
    priceLabel: "Price Range",
    allPrices: "All Prices",
    under500: "Under 500,000đ",
    p500to1m: "500,000đ – 1,000,000đ",
    p1mto2m: "1,000,000đ – 2,000,000đ",
    over2m: "Over 2,000,000đ",
    volumeLabel: "Bottle Volume",
    allVolumes: "All Volumes",
    vol750: "750 ml (Standard)",
    vol700: "700 ml (Whisky)",
    volLarge: "Magnum / Double (1500ml – 3000ml)",
    abvLabel: "Minimum ABV",
    allAbv: "All ABV",
    abv14: "14% ABV & above",
    abv15: "15% ABV & above (Full-bodied)",
    abv40: "40% ABV & above (Spirits)",
    showing: "Showing",
    sortLabel: "Sort by:",
    sortDefault: "Featured",
    sortAsc: "Price: Low to High",
    sortDesc: "Price: High to Low",
    sortAbv: "ABV: High to Low",
    noProductsFound: "No products match your current filter criteria.",
    clearFilterBtn: "Clear all filters",
    producer: "Producer",
    grape: "Grape Variety",
    abv: "Alcohol (ABV)",
    volume: "Volume",
    stockLowLabel: "Limited Stock",
    refPrice: "Reference Price:",
    checkStockNote:
      "Please contact us directly for real-time stock & case pricing.",
    zaloContactBtn: "Contact via Zalo",
    hotlineContactBtn: "Call Hotline",
    formTitle: "Request a Callback & Quote",
    formNamePlaceholder: "Your name (optional)",
    formPhonePlaceholder: "Phone number *",
    formNotePlaceholder: "Notes (e.g., 1 case, delivery in Hanoi/HCMC...)",
    formSubmit: "Request Call",
    formSubmitting: "Sending...",
    formDoneTitle: "Inquiry received!",
    formDoneSub:
      "Our Noble Wine specialist will contact you shortly during business hours.",
    formSendAnother: "Send another inquiry",
    productInfoHeading: "Product Overview",
    tastingHeading: "Tasting Notes",
    pairingHeading: "Food Pairing",
    priceTableHeading: "Pricing at Noble Wine",
    priceColType: "Option",
    priceColValue: "Price",
    priceColNote: "Notes",
    retailRow: "Single Bottle (Retail)",
    caseRow: "Case of 6 / Wholesale",
    contactBtnText: "Contact",
    caseNote: "Special discounts for restaurants, events & corporate orders",
    relatedHeading: "Related Products",
    footerCatHeading: "Wine & Spirit Categories",
    footerPolicyHeading: "Policies & Guidelines",
    footerSupportHeading: "Concierge & Support",
    footerSupportDesc:
      "Need recommendations by budget, wedding/event planning, or wholesale pricing? Reach us directly via Zalo or Hotline.",
  },
} as const;
