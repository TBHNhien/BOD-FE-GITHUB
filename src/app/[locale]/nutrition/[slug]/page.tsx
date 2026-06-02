import { cache } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getBlogBySlug } from '@/actions/blog'
import { siteConfig } from '@/config/site'
import { getBlogImageUrl } from '@/lib/helper'
import ArticleGestureBack from '@/components/ArticleGestureBack/ArticleGestureBack'
import Content1 from '@/views/Nutrition/NutritionPages/Content1'
import Content2 from '@/views/Nutrition/NutritionPages/Content2'
import Content3 from '@/views/Nutrition/NutritionPages/Content3'
import Content4 from '@/views/Nutrition/NutritionPages/Content4'
import Content5 from '@/views/Nutrition/NutritionPages/Content5'
import Content6 from '@/views/Nutrition/NutritionPages/Content6'
import Content7 from '@/views/Nutrition/NutritionPages/Content7'
import Content8 from '@/views/Nutrition/NutritionPages/Content8'
import Content9 from '@/views/Nutrition/NutritionPages/Content9'
import Content10 from '@/views/Nutrition/NutritionPages/Content10'
import Content11 from '@/views/Nutrition/NutritionPages/Content11'
import Content12 from '@/views/Nutrition/NutritionPages/Content12'
import Content13 from '@/views/Nutrition/NutritionPages/Content13'
import Content14 from '@/views/Nutrition/NutritionPages/Content14'
import Content15 from '@/views/Nutrition/NutritionPages/Content15'
import Content16 from '@/views/Nutrition/NutritionPages/Content16'
import Content17 from '@/views/Nutrition/NutritionPages/Content17'
import Content18 from '@/views/Nutrition/NutritionPages/Content18'
import Content19 from '@/views/Nutrition/NutritionPages/Content19'
import Content20 from '@/views/Nutrition/NutritionPages/Content20'
import Content21 from '@/views/Nutrition/NutritionPages/Content21'
import Content22 from '@/views/Nutrition/NutritionPages/Content22'
import Content23 from '@/views/Nutrition/NutritionPages/Content23'
import Content24 from '@/views/Nutrition/NutritionPages/Content24'
import Content25 from '@/views/Nutrition/NutritionPages/Content25'
import Content26 from '@/views/Nutrition/NutritionPages/Content26'
import Content27 from '@/views/Nutrition/NutritionPages/Content27'
import Content28 from '@/views/Nutrition/NutritionPages/Content28'
import Content29 from '@/views/Nutrition/NutritionPages/Content29'
import Content30 from '@/views/Nutrition/NutritionPages/Content30'
import Content31 from '@/views/Nutrition/NutritionPages/Content31'
import Content32 from '@/views/Nutrition/NutritionPages/Content32'
import Content33 from '@/views/Nutrition/NutritionPages/Content33'
import Content34 from '@/views/Nutrition/NutritionPages/Content34'
import Content35 from '@/views/Nutrition/NutritionPages/Content35'
import Content36 from '@/views/Nutrition/NutritionPages/Content36'
import Content37 from '@/views/Nutrition/NutritionPages/Content37'
import Content38 from '@/views/Nutrition/NutritionPages/Content38'
import Content39 from '@/views/Nutrition/NutritionPages/Content39'
import Content40 from '@/views/Nutrition/NutritionPages/Content40'
import Content41 from '@/views/Nutrition/NutritionPages/Content41'
import Content42 from '@/views/Nutrition/NutritionPages/Content42'
import Content43 from '@/views/Nutrition/NutritionPages/Content43'
import Content44 from '@/views/Nutrition/NutritionPages/Content44'
import Content45 from '@/views/Nutrition/NutritionPages/Content45'
import Content46 from '@/views/Nutrition/NutritionPages/Content46'
import Content47 from '@/views/Nutrition/NutritionPages/Content47'
import Content48 from '@/views/Nutrition/NutritionPages/Content48'
import Content49 from '@/views/Nutrition/NutritionPages/Content49'
import Content50 from '@/views/Nutrition/NutritionPages/Content50'
import Content51 from '@/views/Nutrition/NutritionPages/Content51'
import Content52 from '@/views/Nutrition/NutritionPages/Content52'
import Content53 from '@/views/Nutrition/NutritionPages/Content53'
import Content54 from '@/views/Nutrition/NutritionPages/Content54'
import Content55 from '@/views/Nutrition/NutritionPages/Content55'
import Content56 from '@/views/Nutrition/NutritionPages/Content56'
import Content90 from '@/views/Nutrition/NutritionPages/Content90'
import Content57 from '@/views/Nutrition/NutritionPages/Content57'
import Content58 from '@/views/Nutrition/NutritionPages/Content58'
import Content59 from '@/views/Nutrition/NutritionPages/Content59'
import Content60 from '@/views/Nutrition/NutritionPages/Content60'
import Content61 from '@/views/Nutrition/NutritionPages/Content61'

import Content88 from '@/views/Nutrition/NutritionPages/Content88'
import Content89 from '@/views/Nutrition/NutritionPages/Content89'
import Content62 from '@/views/Nutrition/NutritionPages/Content62'
import Content63 from '@/views/Nutrition/NutritionPages/Content63'
import Content64 from '@/views/Nutrition/NutritionPages/Content64'
import Content65 from '@/views/Nutrition/NutritionPages/Content65'
import Content66 from '@/views/Nutrition/NutritionPages/Content66'
import Content67 from '@/views/Nutrition/NutritionPages/Content67'
import Content68 from '@/views/Nutrition/NutritionPages/Content68'
import Content69 from '@/views/Nutrition/NutritionPages/Content69'
import Content70 from '@/views/Nutrition/NutritionPages/Content70'
import Content71 from '@/views/Nutrition/NutritionPages/Content71'
import Content72 from '@/views/Nutrition/NutritionPages/Content72'
import Content73 from '@/views/Nutrition/NutritionPages/Content73'
import Content74 from '@/views/Nutrition/NutritionPages/Content74'
import Content75 from '@/views/Nutrition/NutritionPages/Content75'
import Content76 from '@/views/Nutrition/NutritionPages/Content76'
import Content77 from '@/views/Nutrition/NutritionPages/Content77'
import Content78 from '@/views/Nutrition/NutritionPages/Content78'
import Content79 from '@/views/Nutrition/NutritionPages/Content79'
import Content80 from '@/views/Nutrition/NutritionPages/Content80'
import Content81 from '@/views/Nutrition/NutritionPages/Content81'
import Content82 from '@/views/Nutrition/NutritionPages/Content82'
import Content83 from '@/views/Nutrition/NutritionPages/Content83'
import Content84 from '@/views/Nutrition/NutritionPages/Content84'
import Content85 from '@/views/Nutrition/NutritionPages/Content85'
import Content86 from '@/views/Nutrition/NutritionPages/Content86'
import Content87 from '@/views/Nutrition/NutritionPages/Content87'
import Content91 from '@/views/Nutrition/NutritionPages/Content91'
import Content92 from '@/views/Nutrition/NutritionPages/Content92'
import Content93 from '@/views/Nutrition/NutritionPages/Content93'
import Content94 from '@/views/Nutrition/NutritionPages/Content94'
import Content95 from '@/views/Nutrition/NutritionPages/Content95'
import Content96 from '@/views/Nutrition/NutritionPages/Content96'
import DynamicBlogDetail from '@/views/News/BlogPages/DynamicBlogDetail'

type PageProps = {
  params: {
    slug: string
  }
}

const getBlogBySlugCached = cache(async (slug: string) => {
  return await getBlogBySlug(slug)
})

type RouteItem = {
  component: (props: any) => JSX.Element
  seo: {
    title: string
    description: string
    keywords?: string[]
    image?: string
  }
}

const routeConfig: Record<string, RouteItem> = {
  'bot-chien-trung-mon-an-quen-thuoc-gion-ngon-va-hap-dan-kho-cuong': {
    component: Content1,
    seo: {
      title: 'Bột chiên trứng - Món ăn quen thuộc, giòn ngon hấp dẫn',
      description: 'Bột chiên trứng từ lâu đã là món ăn vặt quốc dân chinh phục mọi thực khách bởi lớp vỏ ngoài vàng rực, giòn rụm quyện cùng trứng béo ngậy.',
      keywords: ['bột chiên trứng', 'món ăn vặt', 'công thức nấu ăn', 'MebiFarm'],
    },
  },
  'mam-chung-thit-trung-mon-an-dam-da-mem-thom-cho-bua-com-gia-dinh': {
    component: Content2,
    seo: {
      title: 'Mắm chưng thịt trứng – Món ăn đậm đà, mềm thơm chuẩn vị',
      description: 'Khám phá cách làm mắm chưng thịt trứng chuẩn vị tại nhà. Sự kết hợp giữa thịt băm, trứng gà tươi tạo nên món ăn cực kỳ bắt cơm.',
      keywords: ['mắm chưng thịt trứng', 'món ngon gia đình', 'trứng gà sạch'],
    },
  },
  'canh-ca-chua-trung-mon-canh-thanh-nhe-quen-thuoc-cua-bua-an-gia-dinh': {
    component: Content3,
    seo: {
      title: 'Canh cà chua trứng – Món canh thanh nhẹ, bổ dưỡng',
      description: 'Canh cà chua trứng (canh mây) là món ăn thanh mát với vị chua dịu của cà chua chín quyện cùng vân trứng bồng bềnh.',
      keywords: ['canh cà chua trứng', 'canh mây', 'món ngon mỗi ngày'],
    },
  },
  'sushi-trung-cuon-rong-bien-mon-ngon-dep-mat-de-lam-tai-nha': {
    component: Content4,
    seo: {
      title: 'Sushi trứng cuộn rong biển – Món ngon đẹp mắt, dễ làm',
      description: 'Sự kết hợp giữa cơm dẻo, trứng cuộn Pinky Egg béo thơm và rong biển đậm đà. Lựa chọn tuyệt vời cho bữa sáng hoặc văn phòng.',
      keywords: ['sushi trứng', 'trứng cuộn rong biển', 'Pinky Egg', 'sushi tại nhà'],
    },
  },
  'trung-ga-chien-rau-cu-mon-ngon-don-gian-de-lam-cho-ca-gia-dinh': {
    component: Content5,
    seo: {
      title: 'Trứng gà chiên rau củ – Món ngon đơn giản, đủ chất',
      description: 'Sự kết hợp hoàn hảo giữa trứng gà béo thơm và các loại rau củ giòn ngọt. Món ăn bắt mắt, phù hợp cho cả người lớn và trẻ nhỏ.',
      keywords: ['trứng chiên rau củ', 'món ngon cho bé', 'dinh dưỡng'],
    },
  },
  'su-su-xao-trung-ga-mon-ngon-thanh-nhe-de-lam-cho-bua-com-gia-dinh': {
    component: Content6,
    seo: {
      title: 'Su su xào trứng gà – Món ngon thanh nhẹ, dân dã',
      description: 'Vị ngọt thanh của su su kết hợp với độ béo mềm của trứng gà Pinky Egg tạo nên món xào cực kỳ bắt cơm.',
      keywords: ['su su xào trứng', 'món xào đơn giản', 'MebiFarm'],
    },
  },
  'trung-cuon-rong-bien-mon-trung-don-gian-nhung-dep-mat-de-lam-tai-nha': {
    component: Content7,
    seo: {
      title: 'Trứng cuộn rong biển – Đẹp mắt, chuẩn vị Hàn - Nhật',
      description: 'Biến tấu món trứng quen thuộc với lớp trứng Pinky Egg mềm xốp cuộn cùng rong biển thơm nhẹ, tạo nên món ăn hấp dẫn.',
      keywords: ['trứng cuộn', 'rong biển', 'món ngon dễ làm'],
    },
  },
  'la-mo-chien-trung-pinky-egg-mon-an-don-gian-tot-cho-xuong-khop': {
    component: Content8,
    seo: {
      title: 'Lá mơ chiên trứng Pinky Egg – Tốt cho xương khớp',
      description: 'Khám phá bài thuốc dân gian từ lá mơ và trứng gà Pinky Egg. Món ăn hỗ trợ tiêu hóa và giảm đau nhức xương khớp hiệu quả.',
      keywords: ['lá mơ chiên trứng', 'bài thuốc dân gian', 'sức khỏe'],
    },
  },
  'trung-chien-long-dao-sot-chua-ngot-mon-don-gian-nhung-cuc-hao-com': {
    component: Content9,
    seo: {
      title: 'Trứng chiên lòng đào sốt chua ngọt – Cực kỳ hao cơm',
      description: 'Bí quyết làm món trứng chiên lòng đào với lớp sốt chua ngọt đậm đà, béo ngậy giúp đổi vị cho bữa cơm gia đình.',
      keywords: ['trứng lòng đào', 'sốt chua ngọt', 'món ngon hao cơm'],
    },
  },
  'thit-kho-trung-cach-nau-mem-ngon-dam-vi-chuan-com-nha-viet': {
    component: Content10,
    seo: {
      title: 'Thịt Kho Trứng – Cách nấu mềm ngon, chuẩn vị Việt',
      description: 'Hướng dẫn bí quyết nấu món thịt kho trứng truyền thống với thịt ba chỉ mềm béo và trứng gà Pinky Egg thấm vị.',
      keywords: ['thịt kho trứng', 'món ăn truyền thống', 'cách nấu thịt kho'],
    },
  },
  'kho-qua-xao-trung-mon-quen-thuoc-thanh-mat-khong-dang-de-an': {
    component: Content11,
    seo: {
      title: 'Khổ qua xào trứng – Thanh mát, không đắng, dễ ăn',
      description: 'Bí quyết sơ chế khổ qua không đắng và cách xào cùng trứng gà Pinky Egg giữ được độ giòn, béo ngậy.',
      keywords: ['khổ qua xào trứng', 'món ăn thanh nhiệt', 'bí quyết nấu ăn'],
    },
  },
  'banh-flan-trung-mem-min-khong-ro-bi-quyet-don-gian-ai-cung-lam-duoc': {
    component: Content12,
    seo: {
      title: 'Bánh flan trứng mềm mịn, không rỗ – Bí quyết từ chuyên gia',
      description: 'Bí quyết làm bánh flan mịn mượt, không tanh bằng trứng gà Pinky Egg. Hướng dẫn chi tiết kỹ thuật hấp bánh không bị rỗ.',
      keywords: ['bánh flan', 'làm bánh tại nhà', 'trứng gà Pinky Egg'],
    },
  },
  'trung-sot-ca-chua-pinky-egg-mon-an-nhanh-gon-cho-nhung-ngay-ban-ron': {
    component: Content13,
    seo: {
      title: 'Trứng sốt cà chua Pinky Egg – Nhanh gọn, đủ chất',
      description: 'Bí quyết làm món trứng sốt cà chua mềm mịn, vàng óng và không tanh. Lựa chọn hoàn hảo cho ngày bận rộn.',
      keywords: ['trứng sốt cà chua', 'món ăn nhanh', 'dinh dưỡng'],
    },
  },
  'sandwich-trung-mayo-voi-pinky-egg-bua-sang-nhanh-gon-beo-min-khong-ngay': {
    component: Content14,
    seo: {
      title: 'Sandwich trứng mayo – Bữa sáng nhanh gọn, béo mịn',
      description: 'Cách làm sandwich trứng mayo chuẩn vị Nhật với trứng gà Pinky Egg. Chỉ mất 10 phút cho bữa sáng đủ chất.',
      keywords: ['sandwich trứng', 'trứng mayo', 'bữa sáng nhanh'],
    },
  },
  '7-yeu-to-quyet-dinh-chat-luong-cua-mot-qua-trung': {
    component: Content15,
    seo: {
      title: '7 yếu tố quyết định chất lượng của một quả trứng',
      description: 'Khám phá quy trình kiểm soát tại Mebi Farm từ dinh dưỡng, môi trường đến an toàn sinh học cho quả trứng chất lượng.',
      keywords: ['chất lượng trứng', 'Mebi Farm', 'trứng sạch', 'dinh dưỡng'],
    },
  },
  'ga-hau-bi-la-gi-vi-sao-giai-doan-nay-anh-huong-lau-dai-den-chat-luong-trung': {
    component: Content16,
    seo: {
      title: 'Gà hậu bị là gì? Tầm quan trọng đối với chất lượng trứng',
      description: 'Tìm hiểu giai đoạn gà hậu bị – nền móng quyết định sức khỏe đàn gà và chất lượng trứng đồng đều tại Mebi Farm.',
      keywords: ['gà hậu bị', 'quy trình chăn nuôi', 'Mebi Farm', 'trứng chất lượng cao'],
    },
  },
  'moi-truong-nuoi-an-toan-tao-nhung-qua-trung-dang-tin': {
  component: Content17,
    seo: {
      title: 'Môi trường nuôi an toàn tạo nên những quả trứng đáng tin cậy',
      description: 'Khám phá cách Mebi Farm áp dụng an toàn sinh học và kiểm soát môi trường nuôi để đảm bảo chất lượng trứng ổn định, vỏ dày và lòng đỏ giàu dinh dưỡng.',
      keywords: ['an toàn sinh học', 'quy trình nuôi gà sạch', 'Mebi Farm', 'chất lượng trứng ổn định', 'môi trường nuôi an toàn'],
    },
  },
  'moi-truong-song-cua-ga-anh-huong-nhu-nao-den-trung': {
  component: Content18,
    seo: {
      title: 'Môi trường sống của gà ảnh hưởng thế nào đến chất lượng trứng?',
      description: 'Khám phá cách Mebi Farm kiểm soát nhiệt độ, âm thanh và ánh sáng để giúp đàn gà không bị stress, đảm bảo trứng luôn tươi ngon và giàu dinh dưỡng.',
      keywords: ['môi trường nuôi gà', 'giảm stress cho gà', 'chất lượng trứng Mebi Farm', 'trứng gà sạch', 'dinh dưỡng trứng gà' ],
    },
  },
  'nuoc-uong-co-that-su-anh-huong-den-chat-luong-trung': {
    component: Content19,
    seo: {
      title: 'Nước uống của gà có ảnh hưởng đến chất lượng trứng không?',
      description: 'Tìm hiểu vai trò của nước sạch trong chăn nuôi gà đẻ. Tại Mebi Farm, công nghệ lọc UF giúp loại bỏ vi khuẩn, giữ lại khoáng chất, tạo nên những quả trứng chất lượng cao.',
      keywords: ['nước uống cho gà', 'công nghệ lọc UF', 'chất lượng trứng gà', 'Mebi Farm', 'chăm sóc gà đẻ trứng'],
    },
  },
  'trung-xao-rau-ngot-mon-an-dan-da-thanh-mat-va-de-lam-cho-bua-com-gia-dinh': {
    component: Content20,
    seo: {
      title: 'Trứng xào rau ngót – Món ăn thanh mát, giải nhiệt cho gia đình',
      description: 'Gợi ý cách làm món trứng xào rau ngót kết hợp cùng trứng gà Pinky Egg mềm mịn. Món ăn dân dã, dễ làm, thanh mát và cực kỳ đưa cơm cho gia đình bạn.',
      keywords: ['trứng xào rau ngót', 'món ăn gia đình', 'trứng gà Pinky Egg', 'món xào thanh mát', 'MebiFarm'],
    },
  },
   'trung-xao-hanh-tay-mon-an-don-gian-thom-mem-de-lam-cho-bua-com-gia-dinh': {
    component: Content21,
    seo: {
      title: 'Trứng xào hành tây – Món ăn đơn giản, thơm mềm, dễ làm cho bữa cơm gia đình',
      description: 'Bí quyết làm món trứng xào hành tây thơm mềm, không bị khô. Sự kết hợp hoàn hảo giữa trứng gà Pinky Egg và hành tây ngọt dịu.',
      keywords: ['trứng xào hành tây', 'món xào', 'dinh dưỡng', 'trứng xào', 'hành tây', 'cơm gia đình', 'Mebi Farm', 'trứng Pinky Egg'],
    },
  },
  'thuc-an-anh-huong-the-nao-den-chat-luong-trung': {
    component: Content22,
    seo: {
      title: 'Thức ăn ảnh hưởng thế nào đến chất lượng trứng? | Mebi Farm',
      description: 'Tìm hiểu mối liên hệ giữa dinh dưỡng thực vật và chất lượng trứng gà. Mebi Farm cam kết khẩu phần ăn chay, không kháng sinh, không hormone cho trứng gà sạch chuẩn quốc tế.',
      keywords: [
          'dinh dưỡng gà đẻ', 
          'thức ăn chay cho gà', 
          'trứng gà không kháng sinh', 
          'vỏ trứng chắc khỏe', 
          'lòng trắng trứng sánh'
      ],
    },
  },
  'suc-khoe-ga-me-quyet-dinh-chat-luong-trung': {
    component: Content23,
    seo: {
      title: 'Sức khỏe gà mẹ: Yếu tố quyết định chất lượng trứng | Mebi Farm',
      description: 'Khám phá lý do vì sao sức khỏe gà mẹ lại ảnh hưởng đến độ sánh lòng trắng, màu sắc lòng đỏ và giá trị dinh dưỡng của trứng. Quy trình chăm sóc gà chuẩn ISO tại Mebi Farm.',
      keywords: [
          'sức khỏe gà mẹ', 
          'chất lượng trứng sinh học', 
          'Mebi Farm', 
          'lòng đỏ trứng dẻo', 
          'quy trình nuôi gà khép kín'
      ],
    },
  },
  'khong-chi-o-long-do-4-yeu-to-tao-nen-su-on-dinh': {
    component: Content24,
    seo: {
      title: '4 yếu tố tạo nên sự ổn định của quả trứng | Pinky Egg Mebi Farm',
      description: 'Tại sao trứng Pinky Egg luôn đồng đều về chất lượng? Khám phá quy trình kiểm soát 4 bước từ dinh dưỡng, môi trường đến thu hoạch và bảo quản tại Mebi Farm.',
      keywords: [
          'chất lượng trứng gà', 
          'lòng đỏ trứng gà', 
          'Pinky Egg', 
          'Mebi Farm', 
          'sự ổn định chất lượng thực phẩm',
          'quy trình sản xuất trứng'
      ],
    },
  },
  'trung-long-dao-hay-trung-chin-an-the-nao-cho-an-toan': {
    component: Content25,
    seo: {
      title: 'Nên ăn trứng lòng đào hay trứng chín kỹ? Hướng dẫn từ Pinky Egg',
      description: 'Giải đáp thắc mắc về độ an toàn của trứng lòng đào. Tìm hiểu quy trình xử lý trứng chuẩn Nhật tại Mebi Farm giúp bạn an tâm chế biến mọi món ngon mỗi ngày.',
      keywords: [
          'trứng lòng đào', 
          'trứng chín kỹ', 
          'ăn trứng đúng cách', 
          'Pinky Egg Mebi Farm', 
          'an toàn thực phẩm',
          'trứng gà sạch'
      ],
    },
  },
  'vi-sao-mau-long-do-trung-khac-nhau': {
    component: Content26,
    seo: {
      title: 'Tại sao lòng đỏ trứng gà có màu khác nhau? | Mebi Farm',
      description: 'Tìm hiểu sự thật về màu sắc lòng đỏ trứng gà. Lòng đỏ đậm có tốt hơn lòng đỏ nhạt? Khám phá chế độ dinh dưỡng carotenoid giúp trứng Pinky Egg giàu vi chất cho mắt.',
      keywords: [
          'màu lòng đỏ trứng gà', 
          'carotenoid trong trứng', 
          'lutein và zeaxanthin', 
          'Pinky Egg', 
          'dinh dưỡng trứng gà',
          'tại sao lòng đỏ trứng màu cam'
      ],
    },
  },
  'an-trung-ga-co-tot-cho-nguoi-can-kiem-soat-duong-huyet': {
    component: Content27,
    seo: {
      title: 'Trứng gà và đường huyết: Lợi ích bất ngờ cho người ăn kiêng | Mebi Farm',
      description: 'Trứng gà có làm tăng đường huyết không? Tìm hiểu cách protein trong trứng giúp ổn định Insulin và hỗ trợ người tiểu đường type 2 trong chế độ ăn hằng ngày.',
      keywords: [
          'trứng gà kiểm soát đường huyết', 
          'chế độ ăn tiểu đường', 
          'protein từ trứng', 
          'Pinky Egg', 
          'ăn trứng có béo không',
          'eat clean với trứng gà'
      ],
    },
  },
  'an-trung-ga-ho-tro-ngu-ngon': {
    component: Content28,
    seo: {
      title: 'Ăn trứng gà có giúp ngủ ngon không? Giải đáp từ chuyên gia | Mebi Farm',
      description: 'Tìm hiểu mối liên hệ giữa Tryptophan trong trứng gà và hormone giấc ngủ Melatonin. Bí quyết ăn trứng đúng cách vào buổi tối để giảm căng thẳng và ngủ sâu giấc.',
      keywords: [
          'ăn trứng gà ngủ ngon', 
          'tryptophan trong trứng gà', 
          'thực phẩm giảm căng thẳng', 
          'lợi ích của choline', 
          'Pinky Egg Mebi Farm',
          'ăn gì buổi tối để dễ ngủ'
      ],
    },
  },
  'long-do-hay-long-trang-trung-ga-bo-duong-hon': {
    component: Content32,
    seo: {
      title: 'Lòng đỏ và lòng trắng trứng: Đâu là phần bổ dưỡng hơn? | Mebi Farm',
      description: 'Lòng đỏ hay lòng trắng: Đâu là lựa chọn tốt nhất cho sức khỏe? Khám phá sự khác biệt về dinh dưỡng giữa hai phần của quả trứng và cách tối ưu hóa lợi ích từ Pinky Egg.',
      keywords: [
          'lòng đỏ trứng bổ dưỡng hơn', 
          'lòng trắng trứng bổ dưỡng hơn', 
          'protein từ trứng', 
          'lợi ích của choline', 
          'Pinky Egg',
          'Mebi Farm'
      ],
    },
  },
  'so-sanh-protein-tu-trung-ga-va-cac-loai-thit': {
    component: Content29,
    seo: {
      title: 'Protein trứng gà vs Thịt: Loại nào tốt hơn? | Mebi Farm',
      description: 'So sánh hàm lượng đạm, khả năng hấp thu và giá trị sinh học giữa trứng gà, ức gà, thịt bò và đạm thực vật. Tại sao trứng Pinky Egg là lựa chọn hoàn hảo cho bữa sáng?',
      keywords: [
          'so sánh protein trứng và thịt', 
          'hàm lượng protein trong trứng gà', 
          'khả năng hấp thu protein', 
          'Pinky Egg Mebi Farm', 
          'protein chuẩn sinh học',
          'ăn gì để tăng cơ'
      ],
    },
  },
  'mat-na-long-trang-trung-ga-pinky-egg-duong-da': {
    component: Content30,
    seo: {
      title: '4 Cách làm mặt nạ lòng trắng trứng gà dưỡng da trắng mịn | Mebi Farm',
      description: 'Hướng dẫn chi tiết cách làm mặt nạ trứng gà kết hợp mật ong, sữa chua, yến mạch và nghệ giúp se khít lỗ chân lông, trị thâm và chống lão hóa an toàn tại nhà.',
      keywords: [
          'mặt nạ lòng trắng trứng gà', 
          'làm đẹp bằng trứng gà', 
          'mặt nạ trứng gà mật ong', 
          'se khít lỗ chân lông bằng trứng gà', 
          'Pinky Egg dưỡng da',
          'chăm sóc da thiên nhiên'
      ],
    },
  },
  'salad-trung-ga-cho-bua-toi-nhe-bung-dang-thon': {
    component: Content31,
    seo: {
      title: 'Cách làm Salad trứng gà Pinky Egg giảm cân, nhẹ bụng | Mebi Farm',
      description: 'Hướng dẫn làm salad trứng gà eat clean trong 15 phút. Bí quyết luộc trứng lòng đào ngon và công thức nước sốt sữa chua không đường tốt cho sức khỏe.',
      keywords: [
          'salad trứng gà pinky egg', 
          'cách làm salad trứng giảm cân', 
          'món ăn tối nhẹ bụng', 
          'eat clean với trứng gà', 
          'bí quyết luộc trứng ngon',
          'thực đơn cho người bận rộn'
      ],
    },
  },
  'trung-ga-bao-nhieu-calo-so-sanh-trung-luoc-trung-chien-trung-hap': {
    component: Content33,
    seo: {
      title: 'Trứng gà bao nhiêu calo? So sánh trứng luộc, chiên, hấp | Mebi Farm',
      description: '1 quả trứng gà bao nhiêu calo? So sánh chi tiết lượng calo giữa trứng luộc, hấp và chiên. Hướng dẫn cách ăn trứng gà Pinkky Egg để giữ dáng và tốt cho sức khỏe.',
      keywords: [
          'trứng gà bao nhiêu calo', 
          'calo trong trứng luộc', 
          'ăn trứng gà có béo không', 
          'trứng chiên bao nhiêu calo', 
          'cách ăn trứng giảm cân', 
          'dinh dưỡng trứng gà pinkky egg'
      ],
    },
  },
  'long-do-trung-luoc-vien-xanh-hieu-dung-de-dung-trung-ga-pinky-egg-an-toan-va-tron-duong-chat': {
    component: Content34,
    seo: {
      title: 'Tại sao lòng đỏ trứng có viền xanh? Có độc không? | Mebi Farm',
      description: 'Tìm hiểu nguyên nhân lòng đỏ trứng luộc có viền xanh xám và cách khắc phục. Hướng dẫn thời gian luộc trứng gà Pinky Egg chuẩn để lòng đỏ vàng mịn, đẹp mắt.',
      keywords: [
          'lòng đỏ trứng viền xanh', 
          'tại sao trứng luộc bị xanh', 
          'trứng luộc viền xanh có ăn được không', 
          'sắt sulfide trong trứng', 
          'mẹo luộc trứng không bị xanh',
          'cách luộc trứng gà pinky egg'
      ],
    },
  },
  'loi-ich-an-trung-buoi-sang': {
    component: Content35,
    seo: {
      title: '7 Lợi ích ăn trứng buổi sáng giúp làm ấm cơ thể | Mebi Farm',
      description: 'Ăn trứng buổi sáng có tốt không? Khám phá lợi ích tuyệt vời của trứng gà Pinky Egg kết hợp lá lốt giúp giảm đau nhức xương khớp và bồi bổ sức khỏe tại Mebi Farm.',
      keywords: [
          'lợi ích ăn trứng buổi sáng', 
          'ăn trứng buổi sáng tốt không', 
          'Pinky Egg',
          'Mebi Farm',
          'bữa sáng với trứng',
          'trứng gà chiên lá lốt',
          'dinh dưỡng cho người trung niên'
      ],
    },
  },
  'trung-ga-chien-la-lot-giup-giam-dau-moi-xuong-khop': {
    component: Content36,
    seo: {
      title: 'Trứng gà chiên lá lốt – Món ăn quen thuộc giúp giảm đau mỏi xương khớp tự nhiên | Mebi Farm',
      description: 'Trứng gà chiên lá lốt không chỉ ngon mà còn là bài thuốc hỗ trợ giảm đau mỏi xương khớp, tê bì tay chân hiệu quả. Khám phá ngay công thức từ trứng Pinky Egg!',
      keywords: [
        'trứng gà chiên lá lốt',
        'giảm đau xương khớp tự nhiên',
        'lợi ích của lá lốt với xương khớp',
        'trứng gà Pinky Egg',
        'món ăn cho người đau khớp',
        'Mebi Farm',
        'dinh dưỡng cho người già'
      ],
    },
  },
  'cach-lam-cha-trung-com-tam-ngon-nhu-ngoai-hang': {
    component: Content37, 
    seo: {
      title: 'Cách làm chả trứng cơm tấm ngon, mềm béo, không bị khô | Mebi Farm',
      description: 'Hướng dẫn chi tiết cách làm chả trứng cơm tấm chuẩn vị tại nhà. Mẹo hấp chả không bị rỗ, cách phết mặt chả vàng óng và bí quyết dùng trứng Pinky Egg cho món ăn thêm béo thơm.',
      keywords: [
          'cách làm chả trứng cơm tấm', 
          'bí quyết hấp chả trứng không rỗ', 
          'chả trứng gà pinky egg', 
          'công thức chả trứng mềm béo', 
          'mẹo làm chả trứng vàng óng', 
          'chả trứng cơm tấm chuẩn vị'
      ],
    },
  },
  'vo-trung-pinky-egg-tai-che': {
    component: Content38,
    seo: {
      title: 'Cách tái chế vỏ trứng gà làm đồ trang trí, quà handmade | Mebi Farm',
      description: 'Hướng dẫn 5 cách làm đồ decor từ vỏ trứng Pinky Egg: chậu sen đá, tóc cỏ ngộ nghĩnh, tiểu cảnh nấm, cây hoa nghệ thuật. Mẹo làm sạch và bảo quản vỏ trứng bền đẹp.',
      keywords: [
          'tái chế vỏ trứng gà', 
          'quà handmade từ vỏ trứng', 
          'đồ trang trí vỏ trứng pinky egg', 
          'cách làm chậu cây từ vỏ trứng', 
          'tự làm đồ decor từ rác bếp', 
          'ý tưởng sống xanh với vỏ trứng'
      ],
    },
  },
  'trung-ga-nuong-cung-pinky-egg': {
    component: Content39,
    seo: {
      title: 'Cách làm trứng gà nướng tại nhà dẻo mịn, không rỗ mặt | Mebi Farm',
      description: 'Hướng dẫn 5 bước làm trứng gà nướng chuẩn vị Thái Lan bằng nồi chiên không dầu. Mẹo pha gia vị mật ong thơm ngon và bí quyết nướng trứng không bị nứt vỏ.',
      keywords: [
          'cách làm trứng gà nướng', 
          'trứng nướng thái lan tại nhà', 
          'gia vị làm trứng nướng', 
          'nướng trứng bằng nồi chiên không dầu', 
          'mẹo làm trứng nướng không bị rỗ', 
          'trứng gà pinky egg làm món gì ngon'
      ],
    },
  },
  '6-meo-kiem-tra-nhanh-trung-ga-da-hong': {
    component: Content40,
    seo: {
      title: 'Cách nhận biết trứng gà hỏng đơn giản và chính xác | Mebi Farm',
      description: 'Hướng dẫn 6 mẹo kiểm tra trứng gà tươi hay hỏng: thử nước, ngửi mùi, lắc trứng, soi đèn pin. Cách bảo quản trứng gà lâu hỏng và dấu hiệu ngộ độc cần lưu ý.',
      keywords: [
          'mẹo kiểm tra trứng hỏng', 
          'cách biết trứng gà tươi', 
          'thử trứng bằng nước', 
          'trứng nổi hay chìm', 
          'cách bảo quản trứng gà', 
          'ăn phải trứng hỏng có sao không'
      ],
    },
  },
  'banh-trung-khoai-tay-voi-trung-pinky-egg': {
    component: Content41,
    seo: {
      title: 'Cách làm bánh trứng khoai tây (Tortilla) mềm mịn, béo thơm | Mebi Farm',
      description: 'Công thức làm bánh trứng khoai tây phong cách Tây Ban Nha đơn giản tại nhà. Bí quyết kết hợp trứng Pinky Egg giúp bánh kết dính đẹp, vàng óng và giàu dinh dưỡng.',
      keywords: [
          'bánh trứng khoai tây', 
          'cách làm tortilla española', 
          'món ngon từ trứng và khoai tây', 
          'trứng gà pinky egg làm bánh', 
          'bữa xế dinh dưỡng cho bé', 
          'món trứng nổi tiếng thế giới'
      ],
    },
  },
  'cach-lam-trung-hap-kieu-han-quoc-voi-pinky-egg': {
    component: Content42,
    seo: {
      title: 'Cách làm trứng hấp Hàn Quốc bồng bềnh, mịn mượt | Mebi Farm',
      description: 'Hướng dẫn chi tiết món trứng hấp kiểu Hàn Quốc (Gyeran-jjim). Mẹo dùng tảo bẹ Dashima tạo vị ngọt và bí quyết hấp trứng nở phồng, vàng óng với trứng gà Pinky Egg.',
      keywords: [
          'trứng hấp hàn quốc', 
          'cách làm gyeran jjim', 
          'trứng hấp bồng bềnh', 
          'bí quyết hấp trứng không tanh', 
          'món ngon từ trứng gà pinky egg', 
          'nấu nước dùng tảo bẹ dashima'
      ],
    },
  },
  '7-meo-luoc-trung-khong-nut-vo-boc-sieu-de': {
    component: Content43,
    seo: {
      title: 'Cách luộc trứng không nứt vỏ và bóc trứng cực nhanh | Mebi Farm',
      description: 'Tổng hợp 7 mẹo luộc trứng thông minh: dùng giấm, baking soda, kỹ thuật sốc nhiệt nước lạnh và các cách bóc vỏ siêu tốc. Giúp món trứng Pinky Egg thêm hoàn hảo.',
      keywords: [
          'mẹo luộc trứng không nứt', 
          'cách bóc vỏ trứng không dính', 
          'luộc trứng với baking soda', 
          'mẹo bóc trứng nhanh', 
          'luộc trứng gà pinky egg', 
          'kỹ thuật luộc trứng lòng đào'
      ],
    },
  },
  'trung-ngam-tuong-cung-voi-pinky-egg-4-buoc-sieu-de': {
    component: Content44,
    seo: {
      title: 'Cách làm trứng ngâm tương lòng đào chuẩn vị Hàn Quốc | Mebi Farm',
      description: 'Hướng dẫn 4 bước làm trứng ngâm tương (Mayak Gyeran) dẻo béo, thấm vị. Bí quyết luộc trứng lòng đào 6-7 phút hoàn hảo và mẹo nấu nước tương ngâm đậm đà.',
      keywords: [
          'trứng ngâm tương hàn quốc', 
          'cách làm mayak gyeran', 
          'trứng lòng đào ngâm tương', 
          'bí quyết luộc trứng lòng đào', 
          'món ngon từ trứng pinky egg', 
          'trứng ngâm tương để được bao lâu'
      ],
    },
  },
  'loi-ich-cua-trung-ga-doi-voi-nguoi-thieu-sat': {
    component: Content45,
    seo: {
      title: 'Hàm lượng sắt trong trứng gà và cách bổ sung hiệu quả | Mebi Farm',
      description: 'Trứng gà chứa bao nhiêu sắt? Khám phá lợi ích của trứng đối với người thiếu máu, thiếu sắt và mẹo kết hợp vitamin C để tăng khả năng hấp thụ sắt từ trứng Pinky Egg.',
      keywords: [
          'sắt trong trứng gà', 
          'trứng gà bổ máu', 
          'thực phẩm giàu sắt cho bà bầu', 
          'cách hấp thụ sắt từ trứng', 
          'lòng đỏ trứng gà có bao nhiêu sắt', 
          'dinh dưỡng từ trứng pinky egg'
      ],
    },
  },
  'omurice-pinky-egg-com-trung-nhat-ban': {
    component: Content46,
    seo: {
      title: 'Cách làm cơm trứng Omurice Nhật Bản mềm mịn, béo thơm | Mebi Farm',
      description: 'Hướng dẫn chi tiết cách làm Omurice bọc trứng chuẩn phong cách Nhật Bản. Bí quyết tráng trứng mềm mượt, vàng óng không bị khô với trứng gà sạch Pinky Egg.',
      keywords: [
          'omurice nhật bản', 
          'cách làm cơm trứng bọc', 
          'cơm chiên sốt cà chua nhật bản', 
          'tráng trứng kiểu nhật', 
          'món ngon từ trứng pinky egg', 
          'thực đơn bữa trưa cho bé'
      ],
    },
  },
  'cach-bao-quan-trung-trong-tu-lanh-dai-ngay': {
    component: Content47, 
    seo: {
      title: 'Cách bảo quản trứng trong tủ lạnh tươi lâu, an toàn | Mebi Farm',
      description: 'Tìm hiểu 4 bước bảo quản trứng trong tủ lạnh chuẩn khoa học. Bí quyết xếp trứng đúng chiều, vị trí đặt trứng lý tưởng và cách nhận biết trứng hỏng cực dễ.',
      keywords: [
          'cách bảo quản trứng trong tủ lạnh', 
          'bảo quản trứng tươi lâu', 
          'có nên rửa trứng trước khi cất tủ lạnh', 
          'vị trí để trứng trong tủ lạnh', 
          'mẹo bảo quản trứng', 
          'trứng gà sạch Mebi Farm'
      ],
    },
  },
  'com-tom-phu-trung-chuan-ngon-voi-pinky-egg': {
    component: Content48,
    seo: {
      title: 'Cách làm cơm tôm phủ trứng mềm mịn, bổ dưỡng | Mebi Farm',
      description: 'Công thức cơm tôm phủ trứng chuẩn vị với trứng gà sạch Pinky Egg. Lớp trứng vàng óng, mềm mượt kết hợp cùng tôm tươi, giàu protein và vitamin cho cả gia đình.',
      keywords: [
          'cơm tôm phủ trứng', 
          'cách làm cơm trứng phủ tôm', 
          'trứng gà Pinky Egg', 
          'món ngon từ trứng cho bé', 
          'cơm chiên trứng kiểu nhật', 
          'dinh dưỡng từ trứng gà'
      ],
    },
  },
  'trung-long-dao-boc-thit-chien-xu': {
    component: Content49,
    seo: {
      title: 'Cách làm trứng lòng đào bọc thịt chiên xù giòn rụm | Mebi Farm',
      description: 'Bí quyết làm trứng lòng đào bọc thịt chiên xù với lòng đỏ dẻo quánh, lớp vỏ vàng ươm không bị nứt. Hướng dẫn chi tiết 4 bước thực hiện cùng trứng sạch Pinky Egg.',
      keywords: [
          'trứng lòng đào bọc thịt chiên xù', 
          'scotch egg cách làm', 
          'trứng gà chiên xù', 
          'món ngon từ trứng Pinky Egg', 
          'cách luộc trứng lòng đào chuẩn', 
          'thịt bọc trứng chiên'
      ],
    },
  },
  'an-trung-hang-tuan-giam-nguy-co-alzheimer-gan-50': {
    component: Content50,
    seo: {
      title: 'Ăn trứng giúp giảm nguy cơ Alzheimer: Bằng chứng khoa học | Mebi Farm',
      description: 'Việc duy trì thói quen ăn trứng hàng tuần có thể giảm tới 47% nguy cơ mắc bệnh Alzheimer. Tìm hiểu vai trò của Choline, Omega-3 và Lutein đối với sức khỏe não bộ.',
      keywords: [
          'ăn trứng giảm nguy cơ alzheimer', 
          'lợi ích của trứng với não bộ', 
          'dinh dưỡng ngăn ngừa mất trí nhớ', 
          'choline trong trứng gà', 
          'trứng gà Pinky Egg', 
          'sức khỏe người cao tuổi'
      ],
    },
  },
  'bi-quyet-3-buoc-lam-ca-phe-trung-chuan-vi': {
    component: Content51,
    seo: {
      title: 'Cách làm cà phê trứng Hà Nội thơm béo, không tanh | Mebi Farm',
      description: 'Hướng dẫn chi tiết 3 bước làm cà phê trứng chuẩn vị Hà Nội. Mẹo đánh lòng đỏ trứng Pinky Egg bông mịn, thơm lừng và cách thưởng thức cà phê trứng đúng điệu.',
      keywords: [
          'cách làm cà phê trứng', 
          'cà phê trứng hà nội', 
          'bí quyết đánh kem trứng không tanh', 
          'cà phê trứng pinky egg', 
          'đồ uống ngon từ trứng', 
          'thức uống đặc sản việt nam'
      ],
    },
  },
  'huong-dan-5-buoc-u-nuoc-nong-lam-trung-ga-lacoste-ngon': {
    component: Content52,
    seo: {
      title: 'Cách làm trứng gà Lacoste bằng bình giữ nhiệt cực dễ | Mebi Farm',
      description: 'Hướng dẫn 5 bước ủ trứng gà Lacoste (trứng chần nước nóng) chuẩn vị. Mẹo ủ trứng bằng bình giữ nhiệt trong 10 phút với trứng Pinky Egg giúp lòng đỏ dẻo béo, không tanh.',
      keywords: [
          'trứng gà lacoste là gì', 
          'cách làm trứng gà lacoste', 
          'ủ trứng gà bằng bình giữ nhiệt', 
          'trứng gà pinky egg', 
          'cách làm trứng chần nước nóng', 
          'mẹo luộc trứng lòng đào'
      ],
    },
  },
  'trung-ga-thuc-pham-vang-cho-thi-luc': {
    component: Content53,
    seo: {
      title: 'Ăn trứng gà có tốt cho mắt không? Lợi ích từ Lutein & Zeaxanthin | Mebi Farm',
      description: 'Lòng đỏ trứng gà chứa bộ đôi vàng Lutein và Zeaxanthin giúp bảo vệ điểm vàng võng mạc. Tìm hiểu liều lượng ăn trứng hợp lý để duy trì đôi mắt sáng khỏe.',
      keywords: [
          'ăn trứng tốt cho mắt', 
          'lutein và zeaxanthin trong trứng gà', 
          'ngăn ngừa thoái hóa điểm vàng', 
          'thực phẩm bổ mắt cho trẻ em', 
          'vitamin A trong trứng gà', 
          'trứng gà pinky egg'
      ],
    },
  },
  'bi-quyet-chon-trung-ga-tuoi-ngon-khi-di-cho': {
    component: Content54,
    seo: {
      title: 'Cách chọn trứng gà tươi ngon & phân biệt trứng tẩy trắng | Mebi Farm',
      description: 'Hướng dẫn các mẹo chọn trứng gà tươi chuẩn xác khi đi chợ. Cách phân biệt trứng thật, trứng giả và dấu hiệu nhận biết trứng gà công nghiệp bị tẩy trắng hóa chất.',
      keywords: [
          'cách chọn trứng gà tươi', 
          'mẹo chọn trứng ngon', 
          'phân biệt trứng gà tẩy trắng', 
          'nhận biết trứng gà giả', 
          'dinh dưỡng trong trứng gà', 
          'trứng gà pinky egg'
      ],
    },
  },
  '5-su-that-ve-cholesterol-trong-trung': {
    component: Content55,
    seo: {
      title: 'Ăn trứng có làm tăng cholesterol máu không? Sự thật khoa học | Mebi Farm',
      description: 'Tìm hiểu mối liên hệ giữa việc ăn trứng và cholesterol. Nghiên cứu chỉ ra trứng không gây hại tim mạch ở người khỏe mạnh và cách kết hợp thực phẩm hợp lý.',
      keywords: [
          'cholesterol trong trứng gà', 
          'ăn trứng có tăng cholesterol không', 
          'lợi ích của trứng với tim mạch', 
          'trứng gà sạch mebi farm', 
          'cholesterol tốt và xấu', 
          'chế độ ăn cho người mỡ máu'
      ],
    },
  },
  'an-trung-vao-thoi-gian-nao-de-tan-dung-toi-da-loi-ich': {
    component: Content56,
    seo: {
      title: 'Nên ăn trứng vào lúc nào trong ngày là tốt nhất? | Mebi Farm',
      description: 'Hướng dẫn thời điểm ăn trứng gà để tối ưu sức khỏe. Lợi ích của việc ăn trứng vào bữa sáng và bữa tối, cùng những lưu ý quan trọng khi tiêu thụ trứng.',
      keywords: [
          'nên ăn trứng vào lúc nào', 
          'ăn trứng buổi sáng có tác dụng gì', 
          'có nên ăn trứng buổi tối', 
          'lượng trứng ăn mỗi tuần', 
          'lưu ý khi ăn trứng gà', 
          'trứng gà pinky egg'
      ],
    },
  },
  'cach-nau-sup-trung-pinky-egg-thom-ngon-tai-nha' :{
    component: Content90,
    seo: {
      title: 'Cách nấu súp trứng gà Pinky Egg thơm ngon tại nhà | Mebi Farm',
      description: 'Hướng dẫn chi tiết cách nấu súp trứng gà đơn giản, bổ dưỡng với trứng Pinky Egg. Công thức kết hợp rau củ tươi ngon tạo nên món súp thơm lừng, dễ ăn cho cả gia đình.',
      keywords: [
          'cách nấu súp trứng gà', 
          'súp trứng gà pinky egg',
          'món súp bổ dưỡng',
          'công thức súp trứng gà', 
          'món ngon từ trứng gà',
          'dinh dưỡng từ trứng gà'
      ],
    }
  },
  'calcium-vitamin-d-from-eggs-strengthen-the-bones-every-day': {
    component: Content57,
    seo: {
      title: 'How Eggs Support Bone Health: Vitamin D & Calcium Absorption | Mebi Farm',
      description: 'Learn why eggs are essential for strong bones. Explore the benefits of Vitamin D, K2, and phosphorus in clean eggs for children’s height and elderly bone density.',
      keywords: [
          'vitamin D in eggs', 
          'eggs for bone health', 
          'calcium absorption from eggs', 
          'prevent osteoporosis with eggs', 
          'clean eggs benefits', 
          'pinky egg nutrition'
      ],
    },
  },
  'top-7-ly-do-nen-an-trung-ga-sach-moi-ngay': {
    component: Content58,
    seo: {
      title: '7 lợi ích của trứng gà sạch đối với sức khỏe | Mebi Farm',
      description: 'Tại sao nên ăn trứng gà sạch mỗi ngày? Tổng hợp 7 lý do khoa học về giá trị dinh dưỡng của trứng gà trong việc bảo vệ tim mạch, não bộ và làm đẹp da tóc.',
      keywords: [
          'lợi ích của trứng gà sạch', 
          'ăn trứng gà có tác dụng gì', 
          'dinh dưỡng trong trứng gà', 
          'trứng gà sạch mebi farm', 
          'ăn trứng giảm cân', 
          'nguồn protein hoàn chỉnh'
      ],
    },
  },
  'khi-tre-nho-duoc-hoc-ve-trung-sach-bai-hoc-nho-y-nghia-lon': {
    component: Content59,
    seo: {
      title: 'Giáo dục trẻ em về thực phẩm sạch qua quả trứng | Mebi Farm',
      description: 'Dạy trẻ về nguồn gốc trứng gà sạch giúp hình thành ý thức sống xanh và trân trọng thực phẩm. Khám phá phương pháp giáo dục con trẻ qua những điều giản dị hàng ngày.',
      keywords: [
          'dạy trẻ về thực phẩm sạch', 
          'giáo dục trẻ em sống xanh', 
          'nguồn gốc trứng gà sạch', 
          'bài học cho trẻ từ thiên nhiên', 
          'trứng gà sạch cho bé', 
          'nuôi dưỡng tâm hồn trẻ thơ'
      ],
    },
  },
  'lam-do-thu-cong-tu-vo-trung': {
    component: Content60,
    seo: {
      title: 'Cách tái chế vỏ trứng làm phân bón và đồ thủ công | Mebi Farm',
      description: 'Hướng dẫn tận dụng vỏ trứng làm phân bón hữu cơ, đồ trang trí và viên tẩy rửa tự nhiên. Giải pháp sống xanh (Zero Waste) đơn giản cho gia đình bạn.',
      keywords: [
          'tái chế vỏ trứng', 
          'làm phân bón từ vỏ trứng', 
          'đồ thủ công từ vỏ trứng', 
          'sống xanh zero waste', 
          'mẹo vặt nhà bếp', 
          'trứng gà sạch mebi farm'
      ],
    },
  },
  '5-dau-hieu-nhan-biet-trung-ga-bi-tiem-hoa-chat-hoac-bao-quan-lau': {
    component: Content61,
    seo: {
      title: 'Cách nhận biết trứng gà sạch và trứng gà hóa chất | Mebi Farm',
      description: 'Hướng dẫn chi tiết 5 cách phân biệt trứng gà tươi sạch với trứng để lâu hoặc bị xử lý hóa chất. Mẹo chọn trứng gà ngon, an toàn cho sức khỏe gia đình.',
      keywords: [
          'nhận biết trứng gà hóa chất', 
          'cách chọn trứng gà sạch', 
          'thử trứng bằng nước', 
          'trứng gà tươi mebi farm', 
          'phân biệt trứng gà thật giả', 
          'an toàn thực phẩm'
      ],
    },
  },
  '1-tuan-nen-an-may-qua-trung-su-that-ve-trung-ma-ban-can-biet':{
    component: Content62,
    seo: {
      title: '1 Tuần Nên Ăn Mấy Quả Trứng? Sự Thật Về Trứng Mà Bạn Cần Biết | Mebi Farm',
      description: 'Khám phá sự thật về trứng và tìm câu trả lời cho câu hỏi: 1 tuần nên ăn mấy quả trứng? Hướng dẫn ăn trứng đúng cách để tối ưu dinh dưỡng và sức khỏe.',
      keywords: [
          'ăn bao nhiêu trứng mỗi tuần', 
          'ăn trứng có tốt không', 
          'lợi ích của trứng gà',
          'trứng gà sạch mebi farm',
          'dinh dưỡng từ trứng gà', 
          'ăn trứng hàng ngày'
      ],
    }
  },
  'nhung-dieu-khong-phai-ai-cung-biet-ve-trung-ga-sach': {
    component: Content63,
    seo: {
      title: 'Những Điều Không Phải Ai Cũng Biết Về Trứng Gà Sạch | Mebi Farm',
      description: 'Thế nào mới là trứng gà sạch? Mua trứng gà sạch ở đâu an toàn? Tìm hiểu sự thật đằng sau quy trình chăn nuôi gà ta thả vườn và tiêu chuẩn đánh giá trứng gà sạch chuẩn khoa học.',
      keywords: [
          'trứng gà sạch',
          'trứng gà ta',
          'trứng gà thả vườn',
          'trứng gà sạch mebi farm',
          'trứng gà hữu cơ',
          'mua trứng gà sạch'
      ],
    }
  },
  'trung-thuc-pham-vang-cho-suc-khoe-me-bau-va-thai-nhi': {
    component: Content64,
    seo: {
      title: 'Trứng – Thực Phẩm Vàng Cho Sức Khỏe Mẹ Bầu Và Thai Nhi | Mebi Farm',
      description: 'Trứng gà chứa nhiều protein, vitamin và khoáng chất thiết yếu cho thai kỳ. Tìm hiểu lợi ích dinh dưỡng của trứng đối với sự phát triển của thai nhi và cách chọn trứng sạch cho mẹ bầu.',
      keywords: [
          'trứng cho mẹ bầu', 
          'dinh dưỡng thai kỳ', 
          'trứng gà sạch', 
          'trứng gà Pinky Egg', 
          'lợi ích của trứng', 
          'thai nhi phát triển'
      ],
    },
  },
  'canxi-vitamin-d-tu-trung-giup-xuong-chac-khoe-moi-ngay': {
    component: Content65,
    seo: {
      title: 'Canxi & Vitamin D từ trứng – Lợi ích giúp xương chắc khỏe mỗi ngày | Mebi Farm',
      description: 'Trứng gà chứa canxi và vitamin D giúp xương chắc khỏe. Khám phá lợi ích dinh dưỡng của trứng đối với sức khỏe xương khớp, đặc biệt tốt cho người cao tuổi và phụ nữ mang thai.',
      keywords: [
          'canxi từ trứng', 
          'vitamin D từ trứng', 
          'trứng gà sạch', 
          'Pinky Egg', 
          'lợi ích của trứng', 
          'xương chắc khỏe'
      ],
    },
  },
  'bo-sung-dha-choline-tu-trung-cho-be-yeu-phat-trien-tri-nao': {
    component: Content66,
    seo: {
      title: 'Bổ sung DHA, Choline từ trứng cho bé yêu phát triển trí não | Mebi Farm',
      description: 'Trứng gà chứa DHA và Choline, dưỡng chất vàng giúp phát triển trí não và thị lực cho bé. Tìm hiểu lợi ích dinh dưỡng của trứng và cách chọn trứng sạch an toàn cho bé.',
      keywords: [
          'bổ sung DHA cho bé',
          'choline cho bé',
          'trứng gà sạch',
          'trứng gà pinky egg',
          'lợi ích của trứng',
          'trí não trẻ phát triển'
      ],
    },
  },
  'an-trung-co-the-ho-tro-dieu-tri-va-phong-ngua-nhung-benh-gi': {
    component: Content67,
    seo: {
      title: 'Tác dụng của trứng gà trong phòng ngừa và điều trị bệnh | Mebi Farm',
      description: 'Trứng gà không chỉ bổ dưỡng mà còn hỗ trợ phòng bệnh tim mạch, Alzheimer, tiểu đường và gan nhiễm mỡ. Tìm hiểu cách ăn trứng khoa học để bảo vệ sức khỏe.',
      keywords: [
          'tác dụng của trứng gà', 
          'ăn trứng phòng bệnh gì', 
          'lợi ích của choline trong trứng', 
          'trứng gà và bệnh tim mạch', 
          'ăn trứng giảm cân', 
          'thực phẩm bổ não'
      ],
    },
  },
  'trung-nguon-dinh-duong-quan-trong-doi-voi-nguoi-choi-the-thao': {
    component: Content68,
    seo: {
      title: 'Lợi ích của trứng đối với người tập gym và thể thao | Mebi Farm',
      description: 'Trứng cung cấp protein hoàn chỉnh và axit amin thiết yếu giúp phục hồi cơ bắp hiệu quả. Tìm hiểu thực đơn dinh dưỡng từ trứng cho người chơi thể thao.',
      keywords: [
          'trứng gà cho người tập gym', 
          'protein trong trứng gà', 
          'phục hồi cơ bắp sau tập luyện', 
          'dinh dưỡng thể thao', 
          'ăn trứng có tăng cơ không', 
          'trứng gà sạch cho vận động viên'
      ],
    },
  },
  'ho-an-trung-ga-duoc-khong-trung-ga-co-gay-dom-hoac-khien-ho-nang-hon-khong': {
    component: Content69,
    seo: {
      title: 'Bị ho có nên ăn trứng gà không? Giải đáp từ chuyên gia | Mebi Farm',
      description: 'Nhiều người lo ngại ăn trứng gà gây đờm khi bị ho. Sự thật là trứng gà rất bổ dưỡng nếu biết cách chế biến. Xem ngay các món trứng tốt cho người đang bị ho.',
      keywords: [
          'bị ho ăn trứng gà được không', 
          'ăn trứng gà có bị đờm không', 
          'món ăn từ trứng cho người ho', 
          'dinh dưỡng khi bị ho', 
          'trứng gà sạch mebi farm', 
          'kiêng gì khi bị ho'
      ],
    },
  },
  'lam-dep-voi-trung-ga-bi-quyet-tu-thien-nhien-cho-lan-da-va-mai-toc-khoe-dep': {
    component: Content70,
    seo: {
      title: 'Cách làm đẹp bằng trứng gà tại nhà hiệu quả nhất | Mebi Farm',
      description: 'Tổng hợp các công thức mặt nạ trứng gà trị mụn, dưỡng trắng da và ủ tóc suôn mượt. Bí quyết làm đẹp an toàn, tiết kiệm từ trứng gà sạch Pinky Egg.',
      keywords: [
          'làm đẹp bằng trứng gà', 
          'mặt nạ lòng trắng trứng', 
          'trị mụn bằng trứng gà', 
          'ủ tóc bằng trứng gà', 
          'dưỡng da thiên nhiên', 
          'trứng gà sạch pinky egg'
      ],
    },
  },
  'trung-ga-sach-thuc-don-an-kieng-giam-can-giai-phap-vua-ngon-vua-hieu-qua': {
    component: Content71,
    seo: {
      title: 'Thực đơn giảm cân với trứng gà sạch hiệu quả trong 7 ngày | Mebi Farm',
      description: 'Cách ăn trứng gà để giảm cân mà không mệt mỏi. Gợi ý thực đơn ăn kiêng giàu protein, ít calo từ trứng gà sạch Pinky Egg giúp bạn giữ dáng thon gọn.',
      keywords: [
          'giảm cân bằng trứng gà', 
          'thực đơn ăn kiêng với trứng', 
          'ăn trứng gà có giảm cân không', 
          'lượng calo trong trứng gà', 
          'chế độ ăn protein giảm mỡ', 
          'trứng gà sạch mebi farm'
      ],
    },
  },
  'loi-ich-lau-dai-khi-dung-trung-sach-dac-biet-doi-voi-tre-em': {
    component: Content72,
    seo: {
      title: 'Lợi ích của trứng gà sạch đối với sự phát triển của trẻ nhỏ | Mebi Farm',
      description: 'Trứng gà sạch giúp trẻ tăng chỉ số IQ, phát triển chiều cao và tăng sức đề kháng. Tìm hiểu lý do mẹ nên chọn trứng gà không kháng sinh cho bé ăn dặm.',
      keywords: [
          'trứng gà sạch cho bé ăn dặm', 
          'lợi ích của trứng với trẻ em', 
          'phát triển trí não cho trẻ', 
          'trứng gà không kháng sinh', 
          'dinh dưỡng nhi khoa', 
          'trứng gà sạch mebi farm'
      ],
    },
  },
  'tac-hai-cua-viec-an-trung-kem-chat-luong-ton-du-khang-sinh-nguy-hiem-hon-ban-nghi': {
    component: Content73,
    seo: {
      title: 'Tác hại của tồn dư kháng sinh trong trứng gà | Mebi Farm cảnh báo',
      description: 'Ăn trứng gà kém chất lượng không chỉ gây ngộ độc mà còn dẫn đến tình trạng kháng kháng sinh nguy hiểm. Hãy bảo vệ gia đình bằng thực phẩm sạch chuẩn VietGAP.',
      keywords: [
          'tác hại của trứng gà bẩn', 
          'tồn dư kháng sinh trong trứng', 
          'kháng kháng sinh là gì', 
          'vi khuẩn salmonella trong trứng', 
          'tác hại thực phẩm bẩn với trẻ em', 
          'mua trứng gà sạch ở đâu'
      ],
    },
  },
  'me-bau-nen-an-trung-gi': {
    component: Content74,
    seo: {
      title: 'Mẹ bầu nên ăn trứng gì tốt cho thai nhi? | Tư vấn dinh dưỡng Mebi Farm',
      description: 'Chuyên gia giải đáp mẹ bầu nên ăn trứng gà hay trứng vịt, liều lượng ăn mỗi tuần và cách nhận biết trứng sạch không tồn dư kháng sinh cho phụ nữ mang thai.',
      keywords: [
          'mẹ bầu nên ăn trứng gì', 
          'lợi ích của trứng gà với bà bầu', 
          'bà bầu ăn bao nhiêu trứng một tuần', 
          'trứng gà sạch cho phụ nữ mang thai', 
          'dinh dưỡng thai kỳ', 
          'trứng gà pinky egg'
      ],
    },
  },
  'co-nen-mua-trung-khong-ro-nguon-goc-ngoai-cho': {
    component: Content75,
    seo: {
      title: 'Nguy cơ từ trứng gà không rõ nguồn gốc ngoài chợ | Mebi Farm',
      description: 'Phân tích lý do không nên mua trứng trôi nổi ngoài chợ. Cách nhận biết trứng kém chất lượng và tầm quan trọng của việc truy xuất nguồn gốc trứng gà sạch.',
      keywords: [
          'có nên mua trứng ngoài chợ', 
          'nguy cơ trứng gà bẩn', 
          'trứng gà ta thật và giả', 
          'truy xuất nguồn gốc trứng gà', 
          'vi khuẩn salmonella', 
          'trứng gà sạch pinky egg'
      ],
    },
  },
  'bao-ve-suc-khoe-ca-nha-tu-nhung-qua-trung-an-toan': {
    component: Content76,
    seo: {
      title: 'Cách bảo vệ sức khỏe gia đình bằng trứng gà sạch an toàn | Mebi Farm',
      description: 'Tại sao trứng gà sạch lại là nhu cầu cấp thiết hiện nay? Tìm hiểu bí quyết chọn trứng an toàn, giàu dinh dưỡng cho bữa cơm gia đình trọn vẹn.',
      keywords: [
          'bảo vệ sức khỏe bằng thực phẩm sạch', 
          'lợi ích của trứng gà an toàn', 
          'cách chọn trứng gà tươi', 
          'trứng gà giàu omega-3', 
          'trứng gà sạch pinky egg', 
          'thực phẩm an toàn cho gia đình'
      ],
    },
  },
  'canh-bao-nhung-nguy-co-khi-su-dung-trung-ga-khong-ro-nguon-goc': {
    component: Content77,
    seo: {
      title: 'Cảnh báo nguy cơ từ trứng gà không rõ nguồn gốc | Mebi Farm',
      description: 'Đừng chủ quan với trứng gà không nhãn mác. Cảnh báo rủi ro nhiễm khuẩn Salmonella, tồn dư hormone tăng trưởng và cách lựa chọn trứng gà sạch an toàn.',
      keywords: [
          'nguy cơ trứng gà không rõ nguồn gốc', 
          'vi khuẩn salmonella trong trứng', 
          'tồn dư kháng sinh ở thực phẩm', 
          'nhận biết trứng gà giả', 
          'trứng gà sạch pinky egg', 
          'an toàn thực phẩm gia đình'
      ],
    },
  },
  'meo-bao-quan-trung-ga-sach-dung-cach-dung-vo-tinh-lam-hong-trung': {
    component: Content78,
    seo: {
      title: 'Cách bảo quản trứng gà tươi lâu đúng chuẩn chuyên gia | Mebi Farm',
      description: 'Hướng dẫn bảo quản trứng gà sạch trong tủ lạnh và nhiệt độ phòng. Tại sao không nên rửa trứng? Bí quyết giữ trứng Pinky Egg tươi ngon đến 45 ngày.',
      keywords: [
          'cách bảo quản trứng gà', 
          'có nên rửa trứng trước khi cất', 
          'bảo quản trứng trong tủ lạnh bao lâu', 
          'lớp màng bloom của trứng', 
          'mẹo giữ trứng tươi lâu', 
          'trứng gà sạch pinky egg'
      ],
    },
  },
  'tai-tao-nen-dung-trung-ga-sach-cho-bua-an-hang-ngay': {
    component: Content79,
    seo: {
      title: 'Lợi ích của việc dùng trứng gà sạch mỗi ngày | Mebi Farm',
      description: 'Tại sao nên chọn trứng gà sạch thay vì trứng thông thường? Tìm hiểu giá trị dinh dưỡng vượt trội và sự an toàn tuyệt đối cho trẻ nhỏ, người già từ trứng gà Pinky Egg.',
      keywords: [
          'tại sao nên dùng trứng gà sạch', 
          'lợi ích trứng gà sạch hằng ngày', 
          'trứng gà không hormone tăng trưởng', 
          'dinh dưỡng trong trứng gà sạch', 
          'trứng gà cho người già và trẻ nhỏ', 
          'trứng gà tươi pinky egg'
      ],
    },
  },
  'trung-ga-pinky-nguoi-ban-dong-hanh-ly-tuong-trong-che-do-eat-clean-va-giam-can': {
    component: Content80,
    seo: {
      title: 'Eat Clean và giảm cân hiệu quả với trứng gà sạch Pinky | Mebi Farm',
      description: 'Trứng gà Pinky là lựa chọn số 1 cho chế độ Eat Clean. Hàm lượng protein cao, ít calo giúp no lâu, giữ cơ và hỗ trợ giảm cân an toàn, lành mạnh.',
      keywords: [
          'trứng gà giảm cân', 
          'thực đơn eat clean với trứng', 
          'lợi ích trứng gà pinky cho gymers', 
          'protein trong trứng gà sạch', 
          'giảm mỡ bụng với trứng gà', 
          'trứng gà sạch pinky egg'
      ],
    },
  },
  'nhung-hieu-lam-pho-bien-ve-trung-ga-su-that-ban-nen-biet': {
    component: Content81,
    seo: {
      title: 'Sự thật về các hiểu lầm khi ăn trứng gà | Mebi Farm',
      description: 'Giải mã 10 hiểu lầm phổ biến về trứng gà: từ cách luộc trứng, bảo quản đến các thực phẩm kỵ nhau. Hướng dẫn ăn trứng gà khoa học cho sức khỏe.',
      keywords: [
          'hiểu lầm về trứng gà', 
          'ăn trứng sống có tốt không', 
          'trứng gà kỵ gì', 
          'cách luộc trứng gà đúng cách', 
          'đốm máu trong trứng gà', 
          'trứng gà sạch pinky egg'
      ],
    },
  },
  'tong-hop-10-mon-ngon-tu-trung-ga-de-lam-an-mai-chang-ngan': {
    component: Content82,
    seo: {
      title: 'Top 10 món ngon từ trứng gà dễ làm tại nhà | Mebi Farm',
      description: 'Khám phá cách chế biến 10 món ăn hấp dẫn từ trứng gà: trứng cuộn rau củ, salad trứng, cơm chiên trứng và nhiều hơn thế. Công thức đơn giản cho bữa cơm gia đình.',
      keywords: [
          'món ngon từ trứng gà', 
          'công thức nấu trứng gà đơn giản', 
          'cách làm trứng gà nướng tại nhà', 
          'trứng cuộn rau củ', 
          'canh cà chua trứng gà', 
          'trứng gà sạch pinky egg'
      ],
    },
  },
  'an-trung-moi-ngay-dieu-gi-xay-ra-voi-co-the': {
    component: Content83,
    seo: {
      title: 'Lợi ích và lưu ý khi ăn trứng gà mỗi ngày | Mebi Farm',
      description: 'Ăn trứng mỗi ngày có tốt không? Tìm hiểu tác động của trứng gà đến cơ bắp, cân nặng và nồng độ cholesterol. Bảng thành phần dinh dưỡng chuẩn của một quả trứng.',
      keywords: [
          'ăn trứng mỗi ngày có tốt không', 
          'tác dụng của trứng gà với cơ bắp', 
          'ăn trứng gà giảm cân', 
          'cholesterol trong trứng gà', 
          'dinh dưỡng một quả trứng gà', 
          'trứng gà sạch pinky egg'
      ],
    },
  },
  '9-loi-ich-bat-ngo-khi-an-trung-vao-buoi-sang': {
    component: Content84,
    seo: {
      title: 'Lợi ích của việc ăn trứng gà vào bữa sáng | Mebi Farm',
      description: 'Khám phá 9 lợi ích sức khỏe tuyệt vời khi ăn trứng gà buổi sáng: tốt cho não bộ, thị lực, hỗ trợ giảm cân và bảo vệ gan. Thực phẩm hoàn hảo cho cả gia đình.',
      keywords: [
          'lợi ích ăn trứng buổi sáng', 
          'ăn trứng gà có tốt cho gan không', 
          'ăn trứng gà đẹp da', 
          'tăng cường thị lực với trứng gà', 
          'bữa sáng dinh dưỡng với trứng', 
          'trứng gà sạch pinky egg'
      ],
    },
  },
  'loi-ich-cua-trung-ga-sieu-thuc-pham-cho-suc-khoe': {
    component: Content85,
    seo: {
      title: 'Lợi ích của trứng gà - Siêu thực phẩm cho sức khỏe | Mebi Farm',
      description: 'Trứng gà chứa protein chất lượng cao, Omega-3 và vitamin thiết yếu. Tìm hiểu 6 lợi ích tuyệt vời của trứng gà đối với mắt, não bộ và hệ tim mạch.',
      keywords: [
          'lợi ích của trứng gà', 
          'dinh dưỡng trong trứng gà', 
          'trứng gà giàu omega-3', 
          'ăn trứng gà có tốt không', 
          'siêu thực phẩm trứng gà', 
          'trứng gà sạch pinky egg'
      ],
    },
  },
  'trung-pinky-nho-be-nhung-day-dinh-duong': {
    component: Content86,
    seo: {
      title: 'Dinh dưỡng trong trứng Pinky: Axit amin và khoáng chất | Mebi Farm',
      description: 'Tìm hiểu chi tiết các thành phần quý giá trong trứng Pinky như Crôm, Lysin, Tryptophan và bộ ba Isoleucin - Leucin - Valin giúp bảo vệ sức khỏe toàn diện.',
      keywords: [
          'dinh dưỡng trứng pinky', 
          'axit amin thiết yếu trong trứng gà', 
          'tác dụng của lysin trong trứng', 
          'trứng gà cho người tiểu đường', 
          'giải độc gan bằng methionin', 
          'trứng gà sạch mebi farm'
      ],
    },
  },
  'phat-hien-tin-vui-cho-nhung-nguoi-thich-an-trung': {
    component: Content87,

    seo: {
      title: 'Nghiên cứu mới: Ăn 2 quả trứng mỗi ngày giúp giảm cholesterol | Mebi Farm',
      description: 'Tin vui y khoa: Trứng không có hại cho tim như quan niệm cũ. Khám phá nghiên cứu giải oan cho trứng gà và tác động thực sự của nó đến mức cholesterol LDL.',
      keywords: [
          'nghiên cứu mới về trứng gà', 
          'ăn trứng gà có tăng cholesterol không', 
          'giảm cholesterol xấu bằng trứng gà', 
          'lợi ích của trứng với tim mạch', 
          'trứng gà sạch mebi farm', 
          'pinky egg'
      ],
    },
  },
  'trung-xao-nam-huong-mon-an-thom-ngon-thanh-nhe-va-de-lam-tai-nha': {
    component: Content88,
    seo: {
      title: 'Trứng xào nấm hương - Món ăn thơm ngon, thanh nhẹ dễ làm tại nhà',
      description: 'Trứng xào nấm hương là món ăn đơn giản, thơm ngon và dễ thực hiện. Khám phá cách làm trứng xào nấm hương mềm béo, đậm vị cho bữa cơm gia đình.',
      keywords: [
          'trứng xào nấm hương', 
          'món ăn dễ làm', 
          'dinh dưỡng từ trứng gà', 
          'nấm hương', 
          'Pinky Egg', 
          'bữa ăn gia đình'
      ],
    },
  },
  'banh-tart-trung-vo-gion-thom-nhan-mem-min-beo-ngay-de-lam': {
    component: Content89,
    seo: {
      title: 'Bánh tart trứng - Vỏ giòn thơm, nhân mềm mịn béo ngậy dễ làm',
      description: 'Bánh tart trứng với lớp vỏ giòn nhẹ, nhân trứng sữa mềm mịn và béo thơm. Tham khảo cách làm bánh tart trứng đơn giản tại nhà cực dễ thành công.',
      keywords: [
          'bánh tart trứng', 
          'công thức làm bánh tart trứng', 
          'vỏ bánh tart trứng giòn', 
          'nhân bánh tart trứng mịn',
          'trứng gà pinky egg',
          'làm bánh tại nhà'
      ],
    },
  },
  'sup-trung-pinky-egg-mon-an-nong-hoi-nhe-bung-cho-ca-gia-dinh': {
    component: Content90,
    seo: {
      title: 'Súp trứng Pinky Egg - Món ăn nóng hổi, nhẹ bụng cho cả gia đình',
      description: 'Súp trứng Pinky Egg là món ăn bổ dưỡng, thơm ngon và dễ thực hiện. Khám phá cách làm súp trứng Pinky Egg mềm béo, đậm vị cho bữa cơm gia đình.',
      keywords: [
          'súp trứng pinky egg', 
          'món ăn dễ làm', 
          'dinh dưỡng từ trứng gà', 
          'trứng gà pinky egg', 
          'bữa ăn gia đình'
      ],
    },
  },
  'cach-lam-trung-chien-nuoc-mam-sieu-hao-com': {
    component: Content91,
    seo: {
      title: 'Cách làm trứng chiên nước mắm Pinky Egg - Món ngon đơn giản nhưng cực hao cơm',
      description: 'Trứng chiên nước mắm Pinky Egg - món ăn đậm đà, bắt cơm với lớp sốt mặn ngọt hài hòa. Khám phá cách làm trứng chiên nước mắm đơn giản, nhanh gọn cho bữa cơm gia đình.',
      keywords: [
        'trứng chiên nước mắm',
        'cách làm trứng chiên nước mắm',
        'trứng chiên nước mắm pinky egg',
        'món trứng hao cơm',
        'trứng gà pinky egg',
        'món ăn đơn giản dễ làm',
      ],
    },
  },
  'cach-lam-pizza-trung-pinky-egg-don-gian-tai-nha': {
    component: Content92,
    seo: {
      title: 'Pizza làm từ trứng Pinky Egg - Món ăn mới lạ, đủ chất và cực bắt mắt',
      description: 'Pizza trứng Pinky Egg - món ăn sáng tạo với nền trứng vàng óng, topping rau củ và phô mai tan chảy. Khám phá cách làm pizza trứng đơn giản, nhanh gọn tại nhà.',
      keywords: [
        'pizza trứng',
        'cách làm pizza trứng',
        'pizza trứng pinky egg',
        'món ăn mới lạ từ trứng',
        'trứng gà pinky egg',
        'món ăn đơn giản tại nhà',
      ],
    },
  },
  'trung-nuong-pinky-egg-thom-beo-de-lam': {
    component: Content93,
    seo: {
      title: 'Trứng nướng Pinky Egg - Món ăn lạ miệng, thơm béo và dễ làm tại nhà',
      description: 'Trứng nướng Pinky Egg với kết cấu dẻo mềm, thơm nhẹ và lòng đỏ vàng ươm hấp dẫn. Khám phá cách làm trứng nướng độc đáo, đơn giản tại nhà để đổi vị thực đơn hằng ngày.',
      keywords: [
        'trứng nướng',
        'cách làm trứng nướng',
        'trứng nướng pinky egg',
        'món ăn lạ từ trứng',
        'trứng gà pinky egg',
        'món ăn đơn giản tại nhà',
      ],
    },
  },
  'trung-ga-nuong-chen-pinky-egg-thom-ngon-hap-dan': {
    component: Content94,
    seo: {
      title: 'Trứng gà nướng chén Pinky Egg - Món ăn vặt nóng hổi, béo thơm cực cuốn',
      description: 'Trứng gà nướng chén Pinky Egg béo ngậy, thơm lừng và nóng hổi. Tìm hiểu công thức làm món ăn vặt cực cuốn này với trứng sạch Pinky Egg ngay tại nhà.',
      keywords: [
        'trứng nướng chén',
        'trứng gà nướng chén',
        'cách làm trứng nướng chén',
        'trứng nướng chén pinky egg',
        'món ăn vặt từ trứng',
        'trứng gà pinky egg',
        'món ngon dễ làm tại nhà',
      ],
    },
  },
  'vi-sao-an-trung-giup-no-lau-hon': {
    component: Content95,
    seo: {
      title: 'Vì sao ăn trứng thường giúp no lâu và ít thèm ăn hơn?',
      description: 'Tìm hiểu lý do khoa học giúp trứng gà trở thành thực phẩm vàng hỗ trợ cảm giác no lâu, ổn định năng lượng và giảm cảm giác thèm ăn vặt giữa ngày.',
      keywords: [
        'ăn trứng no lâu',
        'giảm thèm ăn bằng trứng',
        'protein trong trứng',
        'chất lượng trứng gà',
        'trứng gà pinky egg',
        'thực đơn eat clean',
        'ăn kiêng giảm cân',
      ],
    },
  },
  'an-nhieu-trung-co-nong-khong': {
    component: Content96,
    seo: {
      title: 'Ăn nhiều trứng có nóng không? Hiểu đúng để ăn trứng an tâm hơn mỗi ngày',
      description: '“Ăn nhiều trứng bị nóng” là quan niệm khá quen thuộc. Tìm hiểu cơ chế khoa học thực sự để an tâm bổ sung trứng vào thực đơn cân bằng dinh dưỡng mỗi ngày.',
      keywords: [
        'ăn trứng bị nóng',
        'ăn trứng có nóng không',
        'ăn nhiều trứng nóng không',
        'dinh dưỡng trứng gà',
        'trứng gà pinky egg',
        'lối sống lành mạnh',
        'chế độ ăn cân bằng',
      ],
    },
  },
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const config = routeConfig[params.slug]

  if (!config) {
    try {
      const res = await getBlogBySlugCached(params.slug)
      if (res) {
        const title = res.seo?.metaTitle
        const description = res.seo?.metaDescription
        
        const image = getBlogImageUrl(res.blogUrl, siteConfig.ogImage)

        const pageUrl = res.seo?.canonicalUrl || `${siteConfig.url.base}/nutrition/${params.slug}`
        const isIndexed = res.seo?.isIndexed !== false

        return {
          title,
          description,
          keywords: [
            'MebiFarm',
            'Mebi',
            'dinh dưỡng mebifarm',
            title,
          ],
          alternates: {
            canonical: pageUrl,
          },
          robots: {
            index: isIndexed,
            follow: true,
            googleBot: {
              index: isIndexed,
              follow: true,
              'max-image-preview': 'large',
              'max-snippet': -1,
              'max-video-preview': -1,
            },
          },
          openGraph: {
            title: `${title} | MebiFarm`,
            description,
            url: pageUrl,
            siteName: siteConfig.name,
            type: 'article',
            images: [
              {
                url: image,
                width: 1200,
                height: 630,
                alt: title,
              },
            ],
          },
          twitter: {
            card: 'summary_large_image',
            title: `${title} | MebiFarm`,
            description,
            images: [image],
          },
        }
      }
    } catch (err) {
      console.error(err)
    }

    return {
      title: 'Dinh dưỡng',
      description: 'Dinh dưỡng và bài viết mới nhất từ MebiFarm.',
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const pageUrl = `${siteConfig.url.base}/nutrition/${params.slug}`
  const { title, description, keywords = [], image = siteConfig.ogImage } = config.seo

  return {
    title: `${title}`,
    description,
    keywords: [
      'MebiFarm',
      'Mebi',
      'dinh dưỡng mebifarm',
      'bài viết mebifarm',
      'trứng sạch',
      'nông sản sạch',
      ...keywords,
    ],
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: `${title} | MebiFarm`,
      description,
      url: pageUrl,
      siteName: siteConfig.name,
      type: 'article',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | MebiFarm`,
      description,
      images: [image],
    },
  }
}

export default async function MediaNews({ params }: PageProps) {
  const config = routeConfig[params.slug]

  if (!config) {
    let blogDetail = null
    try {
      blogDetail = await getBlogBySlugCached(params.slug)
    } catch (err) {
      console.error(err)
    }

    if (!blogDetail) {
      notFound()
    }

    return (
      <ArticleGestureBack>
        <DynamicBlogDetail initialData={blogDetail} slug={params.slug} blogType="Nutrition" />
      </ArticleGestureBack>
    )
  }

  const Component = config.component

  return (
    <ArticleGestureBack>
      <Component />
    </ArticleGestureBack>
  )
}