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
        title: "Quả Trứng Của Sự Tử Tế",
        description: "[Trích nội dung nguồn từ báo TheLEADER] Bà Lâm Thuý Ái, Tổng giám đốc Công ty CP Mebi Farm chọn quản trị bằng sự tử tế của một người phụ nữ lo toan cho bữa cơm gia đình.",
        image: appImages.eggBannerMobile,
        slug: "qua-trung-cua-su-tu-te",
    },
    {
        id: 2,
        title: "VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại Mebi Farm",
        description: "VCCI Đồng bằng sông Cửu Long thăm và làm việc tại Mebi Farm, kết nối cộng đồng doanh nghiệp – thúc đẩy nông nghiệp xanh và minh bạch.",
        image: appImages.imgNews1,
        slug: "vcci-dong-bang-song-cuu-long-tham-va-lam-viec-tai-mebifarm",
    },
    {
        id: 3,
        title: "Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới",
        description: "Trong bối cảnh các tiêu chuẩn môi trường ngày càng khắt khe, chuyển đổi xanh trở thành yếu tố sống còn của doanh nghiệp.",
        image: appImages.imgNews2,
        slug: "doanh-nghiep-truoc-bai-toan-chuyen-doi-xanh-ky-nguyen-moi",
    },
    {
        id: 4,
        title: "Làm Ra Thực Phẩm Sạch Là Bổn Phận Nhà Sản Xuất",
        description: "Trong bối cảnh ngành chăn nuôi gia cầm Việt Nam đang chuyển mình, Mebi Farm đặt chất lượng và an toàn lên hàng đầu.",
        image: appImages.imgNews3,
        slug: "lam-ra-thuc-pham-sach-la-bon-phan-nha-san-xuat",
    },
    {
        id: 5,
        title: "Mebi Group Hành Trình Từ Chuẩn Mực Đến Hệ Sinh Thái Nông Nghiệp Bền Vững",
        description: "Mebi Group đánh dấu cột mốc quan trọng trong hành trình phát triển hệ sinh thái nông nghiệp bền vững tại Việt Nam.",
        image: appImages.imgNews4,
        slug: "mebi-group-hanh-trinh-tu-chuan-muc-den-he-sinh-thai-nong-nghiep-ben-vung",
    },
    {
        id: 6,
        title: "Mebi Farm Được Vinh Danh Doanh Nghiệp Xanh TP.HCM 2025",
        description: "Mebi Farm vinh dự nhận giải thưởng Doanh nghiệp Xanh TP.HCM 2025, khẳng định vị thế trong ngành nông nghiệp sạch.",
        image: appImages.imgNews5,
        slug: "mebi-farm-duoc-vinh-danh-doanh-nghiep-xanh-tp-hcm-2025-khang-dinh-gia-tri-real-farm-real-food-vi-cong-dong-ben-vung",
    },
    {
        id: 7,
        title: "Mebi Farm Bắt Tay San Hà, Đưa Trứng Pinky Egg Vào Hệ Thống Bán Lẻ",
        description: "Trong bối cảnh người tiêu dùng ngày càng quan tâm đến thực phẩm sạch và minh bạch nguồn gốc, sự hợp tác giữa Công ty Cổ phần Mebi Farm và Công ty TNHH San Hà được xem là bước đi chiến lược nhằm đưa sản phẩm chất lượng cao đến gần hơn với thị trường.",
        image: appImages.imgNews6,
        slug: "khi-pinky-egg-buoc-vao-nha-bep-dang-cap-quoc-te",
    },
    {
        id: 8,
        title: "Nơi Gà Được Nghe Nhạc, Ở Máy Lạnh Và Ăn Thức Ăn Thuần Chay",
        description: "Khám phá hệ sinh thái 72ha tại Lâm Đồng – nơi Mebi Farm kiến tạo chuẩn mực nông nghiệp xanh với quy trình 6 trụ cột: Gà ăn chay, nghe nhạc, sống trong môi trường chuẩn Nhật Bản và minh bạch truy xuất 100%.",
        image: appImages.imgNews7,
        slug: "noi-ga-duoc-nghe-nhac-o-may-dieu-hoa-va-an-thuc-an-thuan-chay",
    },
    {
        id: 9,
        title: "Doanh Nghiệp Bắt Tay Đưa Trứng Gà \"Thuần Chay\" Vào Hệ Thống Bán Lẻ",
        description: "Mebi Farm chính thức ký kết hợp tác chiến lược cùng San Hà Foodstore, đưa dòng trứng hồng Pinky Egg tiêu chuẩn Nhật Bản đến gần hơn với người tiêu dùng hiện đại qua hệ thống bán lẻ uy tín.",
        image: appImages.imgNews8,
        slug: "doanh-nghiep-bat-tay-dua-trung-ga-thuan-chay-vao-he-thong-ban-le",
    },
    {
        id: 10,
        title: "Lan Toả Hợp Tác Nâng Tầm Giá Trị Trứng Việt",
        description: "Tại Vietstock 2025, Chủ tịch Hiệp hội Gia cầm Việt Nam nhận định trứng Pinky là biểu tượng của nông nghiệp minh bạch, khẳng định vị thế 'siêu thực phẩm' và cam kết chất lượng của Mebi Farm đối với sức khỏe cộng đồng.",
        image: appImages.imgNews9,
        slug: "lan-toa-hop-tac-nang-tam-gia-tri-trung-viet",
    },
    {
        id: 11,
        title: "Mebi Farm Khẳng Định Vị Thế Tiên Phong Trong Quản Lý An Toàn Thực Phẩm Ngành Trứng",
        description: "Khám phá chiến lược quản lý ATTP tại Mebi Farm – nơi vận hành hệ thống 1,2 triệu gà đẻ, cung ứng hơn 1 triệu quả trứng sạch chuẩn Nhật Bản mỗi ngày thông qua quy trình khép kín và tự động hóa hoàn toàn.",
        image: appImages.bannerBlog10,
        slug: "mebi-farm-khang-dinh-vi-the-tien-phong-trong-quan-ly-an-toan-thuc-pham-nganh-trung",
    },
    {
        id: 12,
        title: "Trứng Gà Chăn Nuôi Chất Lượng Cao, Khác Biệt Và An Toàn",
        description: "Hành trình 5 năm đi qua 8 quốc gia để tìm lời giải cho quả trứng 'sạch và lành'. Mebi Farm kiến tạo chuẩn mực mới với trứng gà nhân văn: Gà ăn chay, uống nước UF và sống hạnh phúc trong hệ sinh thái 72ha.",
        image: appImages.bannerBlog11,
        slug: "trung-ga-chan-nuoi-chat-luong-cao-khac-biet-va-an-toan",
    },
    {
        id: 13,
        title: "Trứng Pinky Minh Bạch Từ Nông Trại Đến Bàn Ăn",
        description: "Xây dựng niềm tin từ sự minh bạch tuyệt đối, trứng Pinky cho phép người dùng truy xuất nguồn gốc 100% qua mã QR, đảm bảo quy trình sản xuất chuẩn Nhật Bản từ chuồng trại công nghệ cao đến bàn ăn.",
        image: appImages.bannerBlog12,
        slug: "trung-pinky-minh-bach-tu-nong-trai-den-ban-an",
    },
    {
        id: 14,
        title: "10 Điểm Khác Biệt Nổi Bật Giữa Trứng Pinky Của Mebi Farm So Với Các Loại Trứng Trên Thị Trường",
        description: "Từ quy trình gà ăn chay, uống nước siêu lọc UF đến tiêu chuẩn ăn sống chuẩn Nhật Bản, khám phá 10 lý do khiến trứng Pinky trở thành dòng sản phẩm cao cấp, khác biệt hoàn toàn với trứng thông thường.",
        image: appImages.blog13Banner,
        slug: "10-diem-khac-biet-noi-bat-giua-trung-pinky-cua-mebifarm-so-voi-cac-loai-trung-tren-thi-truong",
    },
    {
        id: 15,
        title: "Mebi Farm Hành Trình Mang Trứng Sạch Đến Mọi Nhà",
        description: "Từ trăn trở 'người Việt phải được ăn thực phẩm tốt nhất', Mebi Farm hiện thực hóa sứ mệnh mang trứng sạch công nghệ cao đến mọi gia đình, khẳng định quyền tiếp cận thực phẩm an toàn cho tất cả mọi người.",
        image: appImages.bannerBlog14,
        slug: "mebi-farm-hanh-trinh-mang-trung-sach-den-moi-nha",
    },
    {
        id: 16,
        title: "Mebi Farm Nông Trại Gà Đẻ Trứng Công Nghệ Cao, Xanh Và Sạch Hàng Đầu Việt Nam",
        description: "Khám phá siêu nông trại 1.000 tỷ đồng tại Bình Thuận – hệ sinh thái chăn nuôi 70ha vận hành tự động bằng robot, đạt chuẩn Global GAP và ESG, cung ứng 375 triệu quả trứng sạch mỗi năm cho thị trường.",
        image: appImages.blog15Banner,
        slug: "mebi-farm-nong-trai-ga-de-trung-cong-nghe-cao-xanh-va-sach-hang-dau-viet-nam",
    },
    {
        id: 17,
        title: "Điện Mặt Trời Giúp Tiết Kiệm Hàng Tỷ Đồng Sau Khi Đưa Vào Trang Trại Gà",
        description: "Mebi Farm hiện thực hóa mô hình trang trại xanh đạt chuẩn ESG với hệ thống điện mặt trời 1.142 kWp, giúp tiết kiệm 3,3 tỷ đồng chi phí vận hành và giảm phát thải 1.500 tấn CO₂ mỗi năm.",
        image: appImages.bannerBlog16,
        slug: "dua-dien-mat-troi-vao-trang-trai-ga-tiet-kiem-hang-ty-dong",
    },
    {
        id: 18,
        title: "Cận Cảnh Khu Chăn Nuôi Hơn 1 Triệu Gà Đẻ Của Mebi Farm",
        description: "Khám phá quy trình an toàn sinh học nghiêm ngặt tại siêu trang trại 70ha: Thiết kế đường đi một chiều, hệ thống cách ly 28 ngày và công nghệ nuôi gà hậu bị chuẩn quốc tế với mức đầu tư hơn 1.000 tỷ đồng.",
        image: appImages.bannerBlog17,
        slug: "can-canh-khu-chan-nuoi-hon-1-trieu-ga-de-cua-mebi-farm",
    },
    {
        id: 19,
        title: "Mebi Farm Khánh Thành Khu Chăn Nuôi Gà Đẻ Trứng Công Nghệ Cao",
        description: "Khánh thành siêu dự án 70ha tại Bình Thuận, đánh dấu bước tiến mới của Mebi Farm trong việc vận hành chuỗi sản xuất khép kín tự động và ứng dụng công nghệ COMPO Nhật Bản vào nông nghiệp tuần hoàn.",
        image: appImages.blog18Banner,
        slug: "mebi-farm-khanh-thanh-khu-chan-nuoi-ga-de-trung-cong-nghe-cao",
    },
    {
        id: 20,
        title: "Trang Trại Nuôi Gà Mái Đẻ Trứng Mebi Farm Công Nghệ Nhật Bản Bắt Đầu Hoàn Thiện",
        description: "Mebi Farm hoàn thiện lắp đặt hệ thống thiết bị từ các tập đoàn hàng đầu Nhật Bản (Hytem, Chubu Ecotec, NABEL), hiện thực hóa mô hình tự động hóa 100% cho trang trại 1,2 triệu gà đẻ tại Bình Thuận.",
        image: appImages.blog19Banner,
        slug: "trang-trai-nuoi-ga-mai-de-trung-mebi-farm-cong-nghe-nhat-ban-bat-dau-hoan-thien",
    },
    {
        id: 21,
        title: "Khởi Công Xây Dựng Trạm Trộn Thức Ăn Chăn Nuôi Mebi Farm",
        description: "Khởi công trạm trộn thức ăn 10.000m² tại Bình Thuận – mắt xích chiến lược giúp Mebi Farm chủ động kiểm soát 100% nguồn dinh dưỡng sạch, đảm bảo chất lượng cho hệ thống 1,2 triệu gà đẻ trứng.",
        image: appImages.bannr20i,
        slug: "khoi-cong-xay-dung-tram-thuc-an-chan-nuoi-mebifarm",
    },
];