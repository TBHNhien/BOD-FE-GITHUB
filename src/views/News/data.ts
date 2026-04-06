import { appImages } from "@/constants/appInfo";
import { StaticImageData } from "next/image";

export interface BlogItem {
  id: number;
  title: string;
  description: string;
  image: StaticImageData;
  slug: string;
}

export const blogMockData: BlogItem[] = [
    {
        id: 1,
        title: "VCCI ĐỒNG BẰNG SÔNG CỬU LONG THĂM VÀ LÀM VIỆC TẠI MEBI FARM",
        description:"VCCI Đồng bằng sông Cửu Long thăm và làm việc tại Mebi Farm, kết nối cộng đồng doanh nghiệp – thúc đẩy nông nghiệp xanh và minh bạch.",
        image: appImages.data1,
        slug: "vcci-dong-bang-song-cuu-long-tham-va-lam-viec-tai-mebifarm",
    },
    {
        id: 2,
        title: "DOANH NGHIỆP TRƯỚC BÀI TOÁN CHUYỂN ĐỔI XANH TRONG KỶ NGUYÊN MỚI",
        description: "Trong bối cảnh các tiêu chuẩn môi trường ngày càng khắt khe, chuyển đổi xanh trở thành yếu tố sống còn của doanh nghiệp.",
        image: appImages.data2,
        slug: "doanh-nghiep-truoc-bai-toan-chuyen-doi-xanh-ky-nguyen-moi",
    },
    {
        id: 3,
        title: "LÀM RA THỰC PHẨM SẠCH LÀ BỔN PHẬN NHÀ SẢN XUẤT",
        description: "Trong bối cảnh ngành chăn nuôi gia cầm Việt Nam đang chuyển mình, Mebi Farm đặt chất lượng và an toàn lên hàng đầu.",
        image: appImages.data3,
        slug: "lam-ra-thuc-pham-sach-la-bon-phan-nha-san-xuat",
    },
    {
        id: 4,
        title: "MEBI GROUP HÀNH TRÌNH TỪ CHUẨN MỰC ĐẾN HỆ SINH THÁI NÔNG NGHIỆP BỀN VỮNG",
        description: "Mebi Group đánh dấu cột mốc quan trọng trong hành trình phát triển hệ sinh thái nông nghiệp bền vững tại Việt Nam.",
        image: appImages.data4,
        slug: "mebi-group-hanh-trinh-tu-chuan-muc-den-he-sinh-thai-nong-nghiep-ben-vung",
    },
    {
        id: 5,
        title: "MEBI FARM ĐƯỢC VINH DANH DOANH NGHIỆP XANH TP.HCM 2025",
        description: "Mebi Farm vinh dự nhận giải thưởng Doanh nghiệp Xanh TP.HCM 2025, khẳng định vị thế trong ngành nông nghiệp sạch.",
        image: appImages.data5,
        slug: "mebi-farm-duoc-vinh-danh-doanh-nghiep-xanh-tp-hcm-2025-khang-dinh-gia-tri-real-farm-real-food-vi-cong-dong-ben-vung",
    },
    {
        id: 6,
        title: "Mebi Farm bắt tay San Hà, đưa trứng Pinky Egg vào hệ thống bán lẻ",
        description: "Trong bối cảnh người tiêu dùng ngày càng quan tâm đến thực phẩm sạch và minh bạch nguồn gốc, sự hợp tác giữa Công ty Cổ phần Mebi Farm và Công ty TNHH San Hà được xem là bước đi chiến lược nhằm đưa sản phẩm chất lượng cao đến gần hơn với thị trường.",
        image: appImages.bannerBlog8,
        slug: "khi-pinky-egg-buoc-vao-nha-bep-dang-cap-quoc-te",
    },
    {
        id: 7,
        title: "KHI PINKY EGG BƯỚC VÀO NHÀ BẾP ĐẲNG CẤP QUỐC TẾ",
        description: "Tuần lễ sự kiện 100 FLAVORS – Michelin-Starred Chefs đã chính thức khởi động tại Sài Gòn, quy tụ 13 đầu bếp hàng đầu thế giới – sở hữu tổng cộng 27 sao Michelin.",
        image: appImages.blog6Container1,
        slug: "doanh-nghiep-bat-tay-dua-trung-ga-thuan-chay-vao-he-thong-ban-le",
    },
];