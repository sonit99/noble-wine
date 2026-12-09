import fs from "fs";
import path from "path";
import type {
  Product,
  SiteConfig,
  NewsArticle,
  CustomerInquiry,
} from "@/types";

const DATA_DIR = path.join(process.cwd(), "src", "data");

function readJson<T>(filename: string): T {
  const filePath = path.join(DATA_DIR, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as T;
}

function writeJson<T>(filename: string, data: T): void {
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export function getProducts(): Product[] {
  return readJson<Product[]>("products.json");
}

export function saveProducts(products: Product[]): void {
  writeJson("products.json", products);
}

export function getProductBySlug(slug: string): Product | undefined {
  return getProducts().find((p) => p.slug === slug);
}

export function getSiteConfig(): SiteConfig {
  return readJson<SiteConfig>("site-config.json");
}

export function saveSiteConfig(config: SiteConfig): void {
  writeJson("site-config.json", config);
}

export function getNews(): NewsArticle[] {
  return readJson<NewsArticle[]>("news.json");
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return getNews().find((n) => n.slug === slug);
}

export function getInquiries(): CustomerInquiry[] {
  return readJson<CustomerInquiry[]>("inquiries.json");
}

export function saveInquiries(inquiries: CustomerInquiry[]): void {
  writeJson("inquiries.json", inquiries);
}
