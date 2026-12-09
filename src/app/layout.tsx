import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { getProducts, getSiteConfig } from "@/lib/data";
import { getServerLang } from "@/lib/lang-server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AgeGateModal from "@/components/AgeGateModal";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
});

export function generateMetadata(): Metadata {
  const config = getSiteConfig();
  return {
    title: `${config.brandName} — ${config.tagline}`,
    description: `${config.companyName} chuyên phân phối rượu vang Ý, vang Pháp, vang Chile, Champagne và Whisky nhập khẩu chính hãng. Hotline: ${config.hotline1}`,
  };
}

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = getSiteConfig();
  const products = getProducts();
  const lang = await getServerLang();

  return (
    <html lang={lang} className={beVietnam.variable}>
      <body className="min-h-screen flex flex-col font-sans">
        <AgeGateModal brandName={config.brandName} lang={lang} />
        <Header config={config} products={products} lang={lang} />
        <main className="flex-1">{children}</main>
        <Footer config={config} lang={lang} />
      </body>
    </html>
  );
}
