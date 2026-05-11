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
  {
    id: 17,
    title: "Môi trường nuôi an toàn tạo nên những quả trứng đáng tin cậy",
    description: "Tìm hiểu quy trình an toàn sinh học nghiêm ngặt tại Mebi Farm, nơi môi trường sống ổn định và sạch khuẩn là nền tảng tạo ra những quả trứng tươi ngon, đồng đều và đáng tin cậy.",
    image: appImages.nutri1Container17,
    slug: "moi-truong-nuoi-an-toan-tao-nhung-qua-trung-dang-tin",
  },
  {
    id: 18,
    title: "Không chỉ dinh dưỡng, môi trường sống cũng là yếu tố quan trọng quyết định chất lượng trứng",
    description: "Tại Mebi Farm, đàn gà được sống trong môi trường ổn định, ít stress với nhiệt độ và ánh sáng lý tưởng, giúp tạo ra những quả trứng có vỏ dày, lòng trắng sánh và lòng đỏ tròn trịa.",
    image: appImages.nutri1Container18,
    slug: "moi-truong-song-cua-ga-anh-huong-nhu-nao-den-trung",
  },
  {
    id: 19,
    title: "Nước uống của gà có thật sự ảnh hưởng đến chất lượng trứng?",
    description: "Ít ai biết rằng gà uống nước gấp 2-3 lần lượng thức ăn. Khám phá cách Mebi Farm ứng dụng công nghệ lọc UF để đảm bảo nguồn nước tinh khiết, giúp trứng có lòng trắng sánh và chất lượng đồng đều.",
    image: appImages.nutri1Container19,
    slug: "nuoc-uong-co-that-su-anh-huong-den-chat-luong-trung",
  },
  {
    id: 20,
    title: "Trứng xào rau ngót - Món ăn dân dã, thanh mát và dễ làm cho bữa cơm gia đình",
    description: "Gợi ý cách làm món trứng xào rau ngót kết hợp cùng trứng gà Pinky Egg mềm mịn. Món ăn dân dã, dễ làm, thanh mát và cực kỳ đưa cơm cho gia đình bạn.",
    image: appImages.nutri1Container20,
    slug: "trung-xao-rau-ngot-mon-an-dan-da-thanh-mat-va-de-lam-cho-bua-com-gia-dinh",
  },
  {
    id: 21,
    title: "Trứng chiên hành tây – món ăn quen thuộc, dễ làm nhưng vẫn đủ dinh dưỡng cho bữa cơm gia đình",
    description: "Khám phá bí quyết làm món trứng chiên hành tây thơm mềm, không bị khô. Sự kết hợp hoàn hảo giữa trứng gà Pinky Egg và hành tây ngọt dịu.",
    image: appImages.nutri1Content21,
    slug: "trung-xao-hanh-tay-mon-an-don-gian-thom-mem-de-lam-cho-bua-com-gia-dinh",
  },
  {
    id: 22,
    title: "Thức ăn ảnh hưởng thế nào đến chất lượng trứng?",
    description: "Chất lượng trứng bắt đầu từ chính khẩu phần ăn của gà mái. Khám phá bí quyết từ khẩu phần ăn chay hoàn toàn tại Mebi Farm giúp trứng sạch, vỏ chắc và lòng trắng sánh đặc tự nhiên.",
    image: appImages.nutri1Container22, 
    slug: "thuc-an-anh-huong-the-nao-den-chat-luong-trung",
  },
  {
    id: 23,
    title: "Sức khỏe gà mẹ ảnh hưởng đến chất lượng trứng như thế nào?",
    description: "Trứng là một sản phẩm sinh học phản ánh trực tiếp sức khỏe của gà mái. Tại Mebi Farm, gà mẹ khỏe mạnh là nền tảng để tạo ra những quả trứng có lòng đỏ dẻo, lòng trắng sánh và vỏ chắc dày.",
    image: appImages.nutri1Container23, 
    slug: "suc-khoe-ga-me-quyet-dinh-chat-luong-trung",
  },
  {
    id: 24,
    title: "Trứng ngon không chỉ nằm ở lòng đỏ: 4 yếu tố tạo nên sự ổn định của một quả trứng",
    description: "Lòng đỏ đẹp là điểm cộng, nhưng sự ổn định mới là yếu tố quyết định chất lượng. Khám phá 4 nền tảng từ dinh dưỡng đến quy trình xử lý tạo nên thương hiệu trứng Pinky Egg.",
    image: appImages.nutri1Container24,
    slug: "khong-chi-o-long-do-4-yeu-to-tao-nen-su-on-dinh",
  },
  {
    id: 25,
    title: "Trứng lòng đào hay trứng chín: Ăn trứng thế nào cho đúng và an toàn?",
    description: "Trứng lòng đào mềm béo hay trứng chín kỹ an tâm? Khám phá cách lựa chọn trứng dựa trên đối tượng sử dụng và tầm quan trọng của quy trình sản xuất khép kín tại Mebi Farm.",
    image: appImages.nutri1Container25,
    slug: "trung-long-dao-hay-trung-chin-an-the-nao-cho-an-toan",
  },
  {
    id: 26,
    title: "Vì sao màu lòng đỏ trứng khác nhau? Lòng đỏ đậm có thực sự bổ hơn?",
    description: "Màu lòng đỏ trứng vàng nhạt hay cam đậm phụ thuộc vào điều gì? Khám phá vai trò của carotenoid trong khẩu phần ăn của gà và cách Mebi Farm tạo ra những quả trứng Pinky Egg có màu sắc tự nhiên, ổn định.",
    image: appImages.nutri1Container26,
    slug: "vi-sao-mau-long-do-trung-khac-nhau",
  },
  {
    id: 27,
    title: "Ăn trứng gà có tốt cho người cần kiểm soát đường huyết?",
    description: "Trứng gà hầu như không chứa carbohydrate và giàu protein chất lượng cao. Khám phá lý do vì sao trứng là lựa chọn vàng cho chế độ ăn kiểm soát đường huyết và Eat Clean.",
    image: appImages.nutri1Container27,
    slug: "an-trung-ga-co-tot-cho-nguoi-can-kiem-soat-duong-huyet",
  },
  {
    id: 28,
    title: "Vì sao ăn trứng đều giúp hỗ trợ ngủ ngon và giảm căng thẳng?",
    description: "Trứng gà chứa tryptophan và choline - những dưỡng chất 'vàng' giúp xoa dịu hệ thần kinh. Khám phá cách bổ sung trứng vào bữa tối để cải thiện chất lượng giấc ngủ tự nhiên.",
    image: appImages.nutri1Container28,
    slug: "an-trung-ga-ho-tro-ngu-ngon",
  },
];
