import { Users, Zap, Shield, Globe } from "lucide-react";
import { C } from "@/components/clay/color";

/* --- Data --------------------------------------------------------------- */
export const features = [
  {
    icon: <Users />,
    title: "Cộng tác thời gian thực",
    desc: "Làm việc cùng nhóm bất kể khoảng cách. Mọi thay đổi hiện lên ngay lập tức.",
    color: C.mustardLight,
    accent: C.mustard,
  },
  {
    icon: <Zap />,
    title: "Tốc độ vượt trội",
    desc: "Canvas vô hạn, phản hồi mượt mà dù bảng có hàng nghìn phần tử.",
    color: "#e8f0ec",
    accent: C.olive,
  },
  {
    icon: <Shield />,
    title: "Bảo mật doanh nghiệp",
    desc: "Mã hóa đầu cuối và tuân thủ các tiêu chuẩn bảo mật quốc tế.",
    color: C.steelLight,
    accent: C.steel,
  },
  {
    icon: <Globe />,
    title: "100+ tích hợp",
    desc: "Kết nối với Slack, Jira, Figma, Google Drive và hàng trăm công cụ khác.",
    color: C.coralLight,
    accent: C.coral,
  },
];

export const stats = [
  { value: "70M+", label: "Người dùng", color: C.mustardLight },
  { value: "200K+", label: "Tổ chức", color: "#e8f0ec" },
  { value: "130+", label: "Quốc gia", color: C.steelLight },
  { value: "4.8★", label: "Đánh giá", color: C.coralLight },
];

export const useCases = [
  { title: "Động não", icon: "💡", desc: "Tạo và sắp xếp ý tưởng trực quan" },
  {
    title: "Lập kế hoạch Sprint",
    icon: "🚀",
    desc: "Lên kế hoạch sprint nhanh và hiệu quả",
  },
  { title: "Nghiên cứu UX", icon: "🔍", desc: "Phân tích hành vi người dùng" },
  { title: "Hội thảo", icon: "🎯", desc: "Tổ chức workshop từ xa hấp dẫn" },
  { title: "Lộ trình", icon: "🗺️", desc: "Xây dựng lộ trình sản phẩm rõ ràng" },
  { title: "Sơ đồ", icon: "📊", desc: "Vẽ sơ đồ luồng và kiến trúc hệ thống" },
];
