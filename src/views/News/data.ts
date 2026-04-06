import { appImages } from "@/constants/appInfo";
import { StaticImageData } from "next/image";

export interface BlogItem {
  id: number;
  title: string;
  description: string;
  image: StaticImageData;
  date: string;
  slug: string;
}

export const blogMockData: BlogItem[] = [
    {
        id: 1,
        title: "VCCI ĐỒNG BẰNG SÔNG CỬU LONG THĂM VÀ LÀM VIỆC TẠI MEBI FARM",
        description:"VCCI Đồng bằng sông Cửu Long thăm và làm việc tại Mebi Farm, kết nối cộng đồng doanh nghiệp – thúc đẩy nông nghiệp xanh và minh bạch.",
        image: appImages.data1,
        date: "25/03/2026",
        slug: "vcci-dong-bang-song-cuu-long-tham-va-lam-viec-tai-mebifarm",
    },
    {
        id: 2,
        title: "DOANH NGHIỆP TRƯỚC BÀI TOÁN CHUYỂN ĐỔI XANH TRONG KỶ NGUYÊN MỚI",
        description: "Trong bối cảnh các tiêu chuẩn môi trường ngày càng khắt khe, chuyển đổi xanh trở thành yếu tố sống còn của doanh nghiệp.",
        image: appImages.data2,
        date: "24/03/2026",
        slug: "doanh-nghiep-truoc-bai-toan-chuyen-doi-xanh-ky-nguyen-moi",
    },
    {
        id: 3,
        title: "LÀM RA THỰC PHẨM SẠCH LÀ BỔN PHẬN NHÀ SẢN XUẤT",
        description: "Trong bối cảnh ngành chăn nuôi gia cầm Việt Nam đang chuyển mình, Mebi Farm đặt chất lượng và an toàn lên hàng đầu.",
        image: appImages.data3,
        date: "23/03/2026",
        slug: "lam-ra-thuc-pham-sach-la-bon-phan-nha-san-xuat",
    },
    {
        id: 4,
        title: "MEBI GROUP HÀNH TRÌNH TỪ CHUẨN MỰC ĐẾN HỆ SINH THÁI NÔNG NGHIỆP BỀN VỮNG",
        description: "Mebi Group đánh dấu cột mốc quan trọng trong hành trình phát triển hệ sinh thái nông nghiệp bền vững tại Việt Nam.",
        image: appImages.data4,
        date: "22/03/2026",
        slug: "mebi-group-hanh-trinh-tu-chuan-muc-den-he-sinh-thai-nong-nghiep-ben-vung",
    },
    {
        id: 5,
        title: "MEBI FARM ĐƯỢC VINH DANH DOANH NGHIỆP XANH TP.HCM 2025",
        description: "Mebi Farm vinh dự nhận giải thưởng Doanh nghiệp Xanh TP.HCM 2025, khẳng định vị thế trong ngành nông nghiệp sạch.",
        image: appImages.data5,
        date: "21/03/2026",
        slug: "mebi-farm-duoc-vinh-danh-doanh-nghiep-xanh-tp-hcm-2025-khang-dinh-gia-tri-real-farm-real-food-vi-cong-dong-ben-vung",
    },
];