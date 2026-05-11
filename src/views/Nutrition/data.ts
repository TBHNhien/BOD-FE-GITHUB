import { appImages } from "@/constants/appInfo";
import { StaticImageData } from "next/image";

export interface BlogItem {
  id: number;
  title: string;
  description: string;
  image: StaticImageData;
  slug: string;
}

export const blogMockDataNutrition: BlogItem[] = [
  {
    id: 1,
    title: "Bột chiên trứng - Món ăn quen thuộc, giòn ngon và hấp dẫn khó cưỡng",
    description: "Bột chiên trứng từ lâu đã là món ăn vặt quốc dân chinh phục mọi thực khách bởi lớp vỏ ngoài vàng rực, giòn rụm quyện cùng trứng béo ngậy và nước chấm đậm đà.",
    image: appImages.blog22Banner,
    slug: "bot-chien-trung-mon-an-quen-thuoc-gion-ngon-va-hap-dan-kho-cuong",
  },
  {
    id: 2,
    title: "Mắm chưng thịt trứng – Món ăn đậm đà, mềm thơm cho bữa cơm gia đình",
    description: "Khám phá cách làm mắm chưng thịt trứng chuẩn vị tại nhà. Sự kết hợp giữa thịt băm, trứng gà tươi và mắm tạo nên món ăn mềm thơm, béo nhẹ và cực kỳ bắt cơm.",
    image: appImages.imgNutrition2,
    slug: "mam-chung-thit-trung-mon-an-dam-da-mem-thom-cho-bua-com-gia-dinh",
  },
  {
    id: 3,
    title: "Canh cà chua trứng – Món canh thanh nhẹ, quen thuộc của bữa ăn gia đình",
    description: "Canh cà chua trứng (canh mây) là món ăn thanh mát với vị chua dịu của cà chua chín quyện cùng vân trứng bồng bềnh. Cách nấu đơn giản, nhanh chóng nhưng vẫn đầy đủ dinh dưỡng.",
    image: appImages.imgNutrition3,
    slug: "canh-ca-chua-trung-mon-canh-thanh-nhe-quen-thuoc-cua-bua-an-gia-dinh",
  },
  {
    id: 4,
    title: "Sushi trứng cuộn rong biển – Món ngon đẹp mắt, dễ làm tại nhà",
    description: "Sushi trứng cuộn là món ăn đơn giản, nhỏ gọn với sự kết hợp giữa cơm dẻo, trứng cuộn Pinky Egg béo thơm và rong biển đậm đà. Lựa chọn tuyệt vời cho bữa sáng hoặc hộp cơm văn phòng.",
    image: appImages.imgNutrition4,
    slug: "sushi-trung-cuon-rong-bien-mon-ngon-dep-mat-de-lam-tai-nha",
  },
  {
    id: 5,
    title: "Trứng gà chiên rau củ – Món ngon đơn giản, dễ làm cho cả gia đình",
    description: "Sự kết hợp hoàn hảo giữa trứng gà béo thơm và các loại rau củ giòn ngọt như cà rốt, bắp cải. Món ăn không chỉ bắt mắt mà còn cực kỳ đưa cơm, phù hợp cho cả người lớn và trẻ nhỏ.",
    image: appImages.imgNutrition5,
    slug: "trung-ga-chien-rau-cu-mon-ngon-don-gian-de-lam-cho-ca-gia-dinh",
  },
  {
    id: 6,
    title: "Su su xào trứng gà – Món ngon thanh nhẹ, dễ làm cho bữa cơm gia đình",
    description: "Vị ngọt thanh của su su kết hợp với độ béo mềm của trứng gà Pinky Egg tạo nên món xào dân dã nhưng cực kỳ bắt cơm. Chỉ mất vài phút chế biến cho một bữa ăn dinh dưỡng.",
    image: appImages.imgNutrition6,
    slug: "su-su-xao-trung-ga-mon-ngon-thanh-nhe-de-lam-cho-bua-com-gia-dinh",
  },
  {
    id: 7,
    title: "Trứng cuộn rong biển – món trứng đơn giản nhưng đẹp mắt, dễ làm tại nhà",
    description: "Biến tấu món trứng quen thuộc với phong cách Hàn - Nhật lạ miệng. Lớp trứng Pinky Egg mềm xốp cuộn cùng rong biển thơm nhẹ, tạo nên món ăn vừa bắt mắt vừa dinh dưỡng cho gia đình.",
    image: appImages.imgNutrition7,
    slug: "trung-cuon-rong-bien-mon-trung-don-gian-nhung-dep-mat-de-lam-tai-nha",
  },
  {
    id: 8,
    title: "Lá mơ chiên trứng Pinky Egg – món ăn đơn giản, tốt cho xương khớp",
    description: "Khám phá bài thuốc dân gian từ lá mơ và trứng gà Pinky Egg. Món ăn không chỉ thơm ngon, lạ miệng mà còn hỗ trợ tiêu hóa và giảm đau nhức xương khớp hiệu quả cho gia đình.",
    image: appImages.imgNutrition8,
    slug: "la-mo-chien-trung-pinky-egg-mon-an-don-gian-tot-cho-xuong-khop",
  },
  {
    id: 9,
    title: "Trứng chiên lòng đào sốt chua ngọt – Món đơn giản nhưng cực hao cơm",
    description: "Bí quyết làm món trứng chiên lòng đào với lớp sốt chua ngọt đậm đà, béo ngậy. Món ăn dân dã nhưng cực kỳ bắt vị, giúp đổi vị cho bữa cơm gia đình thêm hấp dẫn.",
    image: appImages.imgNutrition9,
    slug: "trung-chien-long-dao-sot-chua-ngot-mon-don-gian-nhung-cuc-hao-com",
  },
  {
    id: 10,
    title: "Thịt Kho Trứng – Cách Nấu Mềm Ngon, Đậm Vị, Chuẩn Cơm Nhà Việt",
    description: "Hướng dẫn chi tiết bí quyết nấu món thịt kho trứng truyền thống với thịt ba chỉ mềm béo và trứng gà Pinky Egg thấm vị. Món ăn hoàn hảo cho bữa cơm sum họp gia đình.",
    image: appImages.imgNutrition10,
    slug: "thit-kho-trung-cach-nau-mem-ngon-dam-vi-chuan-com-nha-viet",
  },
  {
    id: 11,
    title: "Khổ qua xào trứng – Món quen thuộc thanh mát, không đắng, dễ ăn",
    description: "Bí quyết sơ chế khổ qua không đắng và cách xào cùng trứng gà Pinky Egg để giữ được độ giòn, béo ngậy. Món ăn thanh nhiệt hoàn hảo cho bữa cơm gia đình Việt.",
    image: appImages.imgNutrition11,
    slug: "kho-qua-xao-trung-mon-quen-thuoc-thanh-mat-khong-dang-de-an",
  },
  {
    id: 12,
    title: "Bánh flan trứng mềm mịn, không rỗ – Bí quyết đơn giản ai cũng làm được",
    description: "Bí quyết làm bánh flan mịn mượt, không tanh bằng trứng gà Pinky Egg. Hướng dẫn chi tiết từng bước từ làm caramel đến kỹ thuật hấp bánh không bị rỗ tại nhà.",
    image: appImages.imgNutrition12,
    slug: "banh-flan-trung-mem-min-khong-ro-bi-quyet-don-gian-ai-cung-lam-duoc",
  },
  {
    id: 13,
    title: "Trứng sốt cà chua Pinky Egg – Món ăn nhanh gọn cho những ngày bận rộn",
    description: "Bí quyết làm món trứng sốt cà chua mềm mịn, vàng óng và không tanh với trứng gà Pinky Egg. Lựa chọn hoàn hảo cho bữa cơm gia đình nhanh gọn, đủ chất và cực kỳ đưa cơm.",
    image: appImages.imgNutrition13,
    slug: "trung-sot-ca-chua-pinky-egg-mon-an-nhanh-gon-cho-nhung-ngay-ban-ron",
  },
  {
    id: 14,
    title: "Sandwich trứng mayo với Pinky Egg – Bữa sáng nhanh gọn, béo mịn, không ngấy",
    description: "Cách làm sandwich trứng mayo chuẩn vị Nhật với trứng gà Pinky Egg. Chỉ mất 10 phút để có bữa sáng đủ chất, mềm mịn và thơm ngon cho cả gia đình.",
    image: appImages.imgNutrition14,
    slug: "sandwich-trung-mayo-voi-pinky-egg-bua-sang-nhanh-gon-beo-min-khong-ngay",
  },
  {
    id: 15,
    title: "7 yếu tố quyết định chất lượng của một quả trứng",
    description: "Khám phá quy trình kiểm soát chặt chẽ tại Mebi Farm, từ dinh dưỡng, môi trường đến an toàn sinh học để tạo ra những quả trứng tươi ngon, chất lượng ổn định mỗi ngày.",
    image: appImages.imgNutrition15,
    slug: "7-yeu-to-quyet-dinh-chat-luong-cua-mot-qua-trung",
  },
  {
    id: 16,
    title: "Gà hậu bị là gì? Vì sao giai đoạn này ảnh hưởng lâu dài đến chất lượng trứng?",
    description: "Tìm hiểu tầm quan trọng của giai đoạn gà hậu bị – 'nền móng' quyết định sức khỏe đàn gà, năng suất đẻ và chất lượng trứng đồng đều tại Mebi Farm.",
    image: appImages.imgNutrition16,
    slug: "ga-hau-bi-la-gi-vi-sao-giai-doan-nay-anh-huong-lau-dai-den-chat-luong-trung",
  },
  // {
  //   id: 17,
  //   title: "Cận Cảnh Khu Chăn Nuôi Hơn 1 Triệu Gà Đẻ Của Mebi Farm",
  //   description: "Khám phá quy trình an toàn sinh học nghiêm ngặt tại siêu trang trại 70ha: Thiết kế đường đi một chiều, hệ thống cách ly 28 ngày và công nghệ nuôi gà hậu bị chuẩn quốc tế với mức đầu tư hơn 1.000 tỷ đồng.",
  //   image: appImages.bannerBlog17,
  //   slug: "can-canh-khu-chan-nuoi-hon-1-trieu-ga-de-cua-mebi-farm",
  // },
  // {
  //   id: 18,
  //   title: "Mebi Farm Khánh Thành Khu Chăn Nuôi Gà Đẻ Trứng Công Nghệ Cao",
  //   description: "Khánh thành siêu dự án 70ha tại Bình Thuận, đánh dấu bước tiến mới của Mebi Farm trong việc vận hành chuỗi sản xuất khép kín tự động và ứng dụng công nghệ COMPO Nhật Bản vào nông nghiệp tuần hoàn.",
  //   image: appImages.blog18Banner,
  //   slug: "mebi-farm-khanh-thanh-khu-chan-nuoi-ga-de-trung-cong-nghe-cao",
  // },
  // {
  //   id: 19,
  //   title: "Trang Trại Nuôi Gà Mái Đẻ Trứng Mebi Farm Công Nghệ Nhật Bản Bắt Đầu Hoàn Thiện",
  //   description: "Mebi Farm hoàn thiện lắp đặt hệ thống thiết bị từ các tập đoàn hàng đầu Nhật Bản (Hytem, Chubu Ecotec, NABEL), hiện thực hóa mô hình tự động hóa 100% cho trang trại 1,2 triệu gà đẻ tại Bình Thuận.",
  //   image: appImages.blog19Banner,
  //   slug: "trang-trai-nuoi-ga-mai-de-trung-mebi-farm-cong-nghe-nhat-ban-bat-dau-hoan-thien",
  // },
  // {
  //   id: 20,
  //   title: "Khởi Công Xây Dựng Trạm Trộn Thức Ăn Chăn Nuôi Mebi Farm",
  //   description: "Khởi công trạm trộn thức ăn 10.000m² tại Bình Thuận – mắt xích chiến lược giúp Mebi Farm chủ động kiểm soát 100% nguồn dinh dưỡng sạch, đảm bảo chất lượng cho hệ thống 1,2 triệu gà đẻ trứng.",
  //   image: appImages.bannr20i,
  //   slug: "khoi-cong-xay-dung-tram-thuc-an-chan-nuoi-mebifarm",
  // },
   {
    id: 21,
    title: "Trứng chiên hành tây – món ăn quen thuộc, dễ làm nhưng vẫn đủ dinh dưỡng cho bữa cơm gia đình",
    description: "Khám phá bí quyết làm món trứng chiên hành tây thơm mềm, không bị khô. Sự kết hợp hoàn hảo giữa trứng gà Pinky Egg và hành tây ngọt dịu.",
    image: appImages.nutri1Content21,
    slug: "trung-xao-hanh-tay-mon-an-don-gian-thom-mem-de-lam-cho-bua-com-gia-dinh",
  },
];