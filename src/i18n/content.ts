import {
  contactInfo,
  education,
  experiences,
  personalInfo,
  projects,
  type Experience,
  type Project,
} from "../data/portfolio";
import type { Language } from "./ui";

const en = {
  role: personalInfo.title,
  bio: personalInfo.bio,
  location: contactInfo.location,
  education,
  experiences,
  projects,
};

/* Vietnamese text, keyed by the ids in data/portfolio.ts. Anything missing falls back to English. */
const viExperiences: Record<string, Partial<Experience>> = {
  "0": {
    position: "Lập trình viên Frontend",
    location: "TP. Hồ Chí Minh",
    description: [
      "Phát triển và bảo trì Tendoo, nền tảng quản lý bán lẻ và kinh doanh (onsite tại Viettel) bằng React và TypeScript",
      "Xây dựng tính năng cho hệ thống màn hình bếp (KDS) và nghiệp vụ nhà thuốc",
      "Bảo trì và cải tiến các phân hệ POS, quản lý kho, quản lý nhân sự và quản lý sản phẩm",
      "Xây dựng component giao diện tái sử dụng và tối ưu việc tải dữ liệu với React Query và Zustand",
      "Phối hợp với các nhóm liên chức năng để mang đến giải pháp dễ mở rộng và thân thiện với người dùng",
    ],
  },
  "1": {
    position: "Lập trình viên Frontend",
    location: "TP. Hồ Chí Minh",
    description: [
      "Phát triển và bảo trì ứng dụng web bằng React và TypeScript",
      "Phối hợp với các nhóm liên chức năng để bàn giao tính năng chất lượng cao",
    ],
  },
  "2": {
    position: "Lập trình viên Fullstack",
    location: "TP. Hồ Chí Minh",
    description: [
      "Bảo trì và cải tiến hệ thống hiện có trong một dự án outsource.",
      "Làm việc với Java (Spring Boot, JSF), Angular, PostgreSQL, MySQL và MongoDB.",
      "Làm việc theo quy trình Agile Scrum, quản lý công việc bằng Jira.",
      "Quản lý mã nguồn và phiên bản bằng Git.",
    ],
  },
};

const viProjects: Record<string, Partial<Project>> = {
  "0": {
    title: "Tendoo — Nền tảng quản lý bán lẻ và kinh doanh",
    highlights: [
      "Phát triển nền tảng quản lý bán lẻ và kinh doanh toàn diện, gồm POS, quản lý khách hàng, nhân sự, kho, xử lý đơn hàng, màn hình bếp (KDS) và nghiệp vụ nhà thuốc.",
      "Xây dựng và bảo trì các phân hệ cốt lõi như quản lý bếp và quản lý nhà thuốc.",
      "Xây dựng component giao diện tái sử dụng và tối ưu việc tải dữ liệu bằng React Query và Zustand.",
      "Phối hợp với các nhóm liên chức năng để mang đến giải pháp dễ mở rộng, dễ bảo trì và thân thiện với người dùng.",
    ],
  },
  "1": {
    title: "Công cụ giao dịch crypto đa tài khoản",
    highlights: [
      "Phát triển nền tảng giao dịch crypto cho phép quản lý nhiều tài khoản sàn (Binance, Bybit) thông qua API Key và Secret Key được lưu trữ an toàn.",
      "Xây dựng component giao diện dễ mở rộng, tái sử dụng được, hỗ trợ đa ngôn ngữ và chế độ tối.",
      "Tích hợp REST và WebSocket API để hiển thị dữ liệu thị trường, cập nhật lệnh và thông tin tài khoản theo thời gian thực.",
      "Tối ưu hiệu năng render và chiến lược tải dữ liệu để tương tác thời gian thực mượt mà trên mọi thiết bị.",
      "Xây dựng các phân hệ giao dịch chính: form đặt lệnh, sổ lệnh, lịch sử giao dịch, bộ lọc, quản lý tài khoản, lệnh, bot và lịch kinh tế.",
      "Phối hợp chặt chẽ với nhóm backend để hoàn thiện đặc tả API, cải thiện luồng dữ liệu và tăng độ ổn định của nền tảng.",
    ],
  },
  "2": {
    title: "Hệ thống quản lý kho",
    highlights: [
      "Phát triển hệ thống web quản lý quy trình kho và đơn hàng cho khách hàng Nhật Bản.",
      "Xây dựng các phân hệ CRUD cho sản phẩm bán, đơn giao hàng, yêu cầu mua hàng và quản lý tồn kho (theo nhà cung cấp và sản phẩm).",
      "Xây dựng các màn hình chi tiết đơn bán hàng, đơn giao hàng và dự án (trạng thái, mã theo dõi, địa chỉ, tiến độ, người phụ trách).",
      "Phối hợp chặt chẽ với BA và nhóm backend của khách hàng.",
    ],
  },
  "3": {
    title: "Phần mềm thương mại điện tử đa nền tảng",
    highlights: [
      "Bảo trì và cải tiến hệ sinh thái thương mại điện tử quy mô lớn gồm Web App, Mobile App, Affiliate Web, Tenants Web, Merchant Web và Admin Portal.",
      "Phát triển và bảo trì các module Angular trên nhiều nền tảng.",
      "Xây dựng và tối ưu API Spring Boot cho xác thực và quản lý đơn hàng.",
      "Viết và tối ưu truy vấn SQL cho PostgreSQL, MySQL và MongoDB.",
      "Làm việc trong nhóm Agile Scrum 16 người, tham gia lập kế hoạch sprint và tích hợp liên nhóm.",
    ],
  },
  "4": {
    title: "Hệ thống quản lý chi tiêu",
    description:
      "Ứng dụng web giúp người dùng theo dõi thu chi hằng ngày, quản lý ngân sách tháng và trực quan hóa tình hình tài chính.",
    highlights: [
      "Ghi lại khoản thu và khoản chi",
      "Quản lý danh mục",
      "Lọc và tìm kiếm theo ngày/tháng/năm",
      "Biểu đồ chi tiêu: thu so với chi, tỷ lệ theo danh mục",
      "Đặt hạn mức ngân sách và cảnh báo vượt mức",
      "Xuất ra Excel/CSV",
      "Giao diện thân thiện, hỗ trợ chế độ tối",
    ],
  },
};

const vi: typeof en = {
  role: "Lập trình viên Frontend",
  bio: "Lập trình viên Frontend với 4 năm kinh nghiệm phát triển ứng dụng web. Thành thạo TypeScript và các framework giao diện hiện đại (Tailwind, MUI, Mantine). Có nền tảng Fullstack với kinh nghiệm về Java Spring Boot, Node.js và cơ sở dữ liệu (PostgreSQL, MySQL, MongoDB).",
  location: "TP. Hồ Chí Minh, Việt Nam",
  education: {
    ...education,
    school: "Học viện Công nghệ Bưu chính Viễn thông",
    degree: "Hệ thống thông tin",
  },
  experiences: experiences.map((job) => ({ ...job, ...viExperiences[job.id] })),
  projects: projects.map((project) => ({ ...project, ...viProjects[project.id] })),
};

export const content: Record<Language, typeof en> = { en, vi };
