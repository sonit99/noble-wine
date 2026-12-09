import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getSiteConfig } from "@/lib/data";
import { getServerLang } from "@/lib/lang-server";
import { DICT } from "@/lib/i18n";

export const dynamic = "force-dynamic";

const POLICIES_VI: Record<string, { title: string; paragraphs: string[] }> = {
  "gioi-thieu": {
    title: "Giới thiệu Công ty TNHH Noble Wine",
    paragraphs: [
      "Công ty TNHH Noble Wine tự hào là đơn vị phân phối các dòng rượu vang nhập khẩu chính hãng từ Ý, Pháp, Chile cùng các dòng Champagne và Whisky danh tiếng từ Nhật Bản, Scotland.",
      "Với 2 Showroom tại Hà Nội và TP. Hồ Chí Minh, chúng tôi cam kết mang đến sản phẩm có nguồn gốc xuất xứ rõ ràng, bảo quản theo tiêu chuẩn nhiệt độ hầm rượu và mức giá cạnh tranh cho cả khách lẻ lẫn doanh nghiệp.",
    ],
  },
  "huong-dan-dat-hang": {
    title: "Hướng dẫn đặt hàng & Thanh toán",
    paragraphs: [
      "Website Noble Wine là kênh giới thiệu và tra cứu thông tin sản phẩm, báo giá tham khảo (chưa bao gồm thuế GTGT).",
      "Để đặt hàng nhanh chóng, Quý khách vui lòng liên hệ trực tiếp qua Hotline / Zalo hoặc để lại số điện thoại tại trang chi tiết sản phẩm để nhân viên xác nhận tồn kho, báo giá ưu đãi theo số lượng và hẹn thời gian giao hàng.",
      "Hình thức thanh toán linh hoạt: Tiền mặt khi nhận hàng (COD), chuyển khoản ngân hàng hoặc quẹt thẻ trực tiếp tại Showroom.",
    ],
  },
  "van-chuyen": {
    title: "Chính sách vận chuyển & Giao nhận",
    paragraphs: [
      "Nội thành Hà Nội và TP. Hồ Chí Minh: Giao hàng hỏa tốc trong 1 – 2 giờ làm việc.",
      "Các tỉnh thành khác: Đóng gói chống sốc chuyên dụng và vận chuyển qua đơn vị chuyển phát nhanh uy tín từ 2 – 4 ngày làm việc.",
      "Quý khách được kiểm tra ngoại quan, tem nhãn và số lượng sản phẩm trước khi thanh toán.",
    ],
  },
  "doi-tra": {
    title: "Chính sách đổi trả & Bảo hành",
    paragraphs: [
      "Noble Wine hỗ trợ đổi trả miễn phí trong vòng 7 ngày nếu sản phẩm bị lỗi từ nhà sản xuất, nứt vỡ trong quá trình vận chuyển hoặc giao nhầm quy cách.",
      "Điều kiện đổi trả: Sản phẩm còn nguyên tem nhãn, nút chai chưa khui mở và còn hóa đơn/phiếu giao hàng.",
    ],
  },
  "bao-mat": {
    title: "Chính sách bảo mật thông tin khách hàng",
    paragraphs: [
      "Mọi thông tin liên hệ của Quý khách (họ tên, số điện thoại, địa chỉ nhận hàng) chỉ được sử dụng cho mục đích tư vấn và giao nhận đơn hàng tại Noble Wine.",
      "Chúng tôi cam kết không chia sẻ hoặc bán dữ liệu khách hàng cho bên thứ ba.",
    ],
  },
  "dieu-kien-giao-dich": {
    title: "Điều kiện giao dịch chung & Quy định 18+",
    paragraphs: [
      "Tuân thủ Luật phòng chống tác hại của rượu bia, Noble Wine chỉ phục vụ và giao dịch với khách hàng từ đủ 18 tuổi trở lên.",
      "Sản phẩm đồ uống có cồn không dành cho người dưới 18 tuổi và phụ nữ đang mang thai. Đã uống rượu bia không lái xe.",
    ],
  },
};

const POLICIES_EN: Record<string, { title: string; paragraphs: string[] }> = {
  "gioi-thieu": {
    title: "About Noble Wine Co., Ltd",
    paragraphs: [
      "Noble Wine is an importer and distributor of authentic fine wines from Italy, France, Chile alongside Champagne and Japanese/Scottish Whisky.",
      "With showrooms in Hanoi and Ho Chi Minh City, we guarantee genuine provenance, temperature-controlled cellar storage, and competitive pricing for both retail and corporate clients.",
    ],
  },
  "huong-dan-dat-hang": {
    title: "Ordering & Payment Guide",
    paragraphs: [
      "The Noble Wine website serves as an online catalog with reference pricing (excluding VAT).",
      "To place an order quickly, please contact us via Hotline / Zalo or submit your phone number on any product page so our specialist can confirm stock, case discounts, and delivery timing.",
      "Accepted payment methods: Cash on Delivery (COD), bank transfer, or card payment at our showrooms.",
    ],
  },
  "van-chuyen": {
    title: "Shipping & Delivery Policy",
    paragraphs: [
      "Hanoi & Ho Chi Minh City inner districts: Express delivery within 1 – 2 business hours.",
      "Other provinces: Shock-proof protective packaging with nationwide courier delivery in 2 – 4 business days.",
    ],
  },
  "doi-tra": {
    title: "Return & Warranty Policy",
    paragraphs: [
      "Free replacement within 7 days for manufacturer defects, transit damage, or incorrect items delivered.",
      "Returned bottles must remain unopened with intact seals and original invoice.",
    ],
  },
  "bao-mat": {
    title: "Privacy Policy",
    paragraphs: [
      "Customer contact details (name, phone, address) are used strictly for order consultation and delivery at Noble Wine.",
      "We never sell or share customer information with third parties.",
    ],
  },
  "dieu-kien-giao-dich": {
    title: "Terms & Age Policy (18+)",
    paragraphs: [
      "In accordance with Vietnamese law, Noble Wine only serves and transacts with customers aged 18 and above.",
      "Alcoholic beverages are not for persons under 18 or pregnant women. Drink responsibly.",
    ],
  },
};

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = getSiteConfig();
  const lang = await getServerLang();
  const t = DICT[lang];
  const map = lang === "en" ? POLICIES_EN : POLICIES_VI;
  const policy = map[slug] || {
    title: lang === "en" ? "Noble Wine Policy" : "Thông tin chính sách Noble Wine",
    paragraphs: [
      lang === "en"
        ? `Please call ${config.hotline1} or ${config.hotline2} for assistance.`
        : `Vui lòng liên hệ Hotline ${config.hotline1} hoặc ${config.hotline2} để được hỗ trợ chi tiết.`,
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <nav className="mb-4 flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-[#b30000]">
          {t.home}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-gray-900">{policy.title}</span>
      </nav>

      <div className="rounded-xl border border-gray-200 bg-white p-6 md:p-8">
        <h1 className="border-b-2 border-[#b30000] pb-3 text-xl font-extrabold uppercase text-[#b30000] md:text-2xl">
          {policy.title}
        </h1>
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-700 md:text-base">
          {policy.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
