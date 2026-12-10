export type ProductCategory =
  | "vang-y"
  | "vang-phap"
  | "vang-chile"
  | "champagne-vang-no"
  | "ruou-manh"
  | "phu-kien"
  | "qua-tang";

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  country: string;
  producer: string;
  wineType: string;
  grape?: string;
  abv: number;
  volume: number;
  price: number;
  originalPrice?: number;
  stockStatus: StockStatus;
  image: string;
  featured?: boolean;
  description: string;
  tastingNotes: string;
  foodPairing: string;
}

export interface Showroom {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  mapQuery: string;
}

export interface SiteConfig {
  companyName: string;
  brandName: string;
  tagline: string;
  domain: string;
  logoUrl: string;
  faviconUrl: string;
  hotline1: string;
  hotline2: string;
  zaloPhone: string;
  zaloUrl: string;
  messengerUrl: string;
  fanpageUrl: string;
  email: string;
  taxNote: string;
  legalNotice: string;
  heroBanners: {
    id: string;
    title: string;
    subtitle: string;
    ctaText: string;
    ctaHref: string;
    imageUrl: string;
  }[];
  showrooms: Showroom[];
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string[];
  publishedAt: string;
  image: string;
}

export interface CustomerInquiry {
  id: string;
  name: string;
  phone: string;
  productName?: string;
  productSlug?: string;
  note: string;
  createdAt: string;
  status: "new" | "contacted";
}
