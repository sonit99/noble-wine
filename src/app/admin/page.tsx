import { getInquiries, getProducts, getSiteConfig } from "@/lib/data";
import AdminClient from "@/components/AdminClient";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const products = getProducts();
  const config = getSiteConfig();
  const inquiries = getInquiries();

  return (
    <AdminClient
      initialProducts={products}
      initialConfig={config}
      initialInquiries={inquiries}
    />
  );
}
