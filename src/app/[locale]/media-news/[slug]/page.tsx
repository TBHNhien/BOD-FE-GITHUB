import Content1 from '@/views/News/BlogPages/Content1';
import Content11 from '@/views/News/BlogPages/Content11';
import Content10 from '@/views/News/BlogPages/Content10';
import Content2 from '@/views/News/BlogPages/Content2';
import Content3 from '@/views/News/BlogPages/Content3';
import Content8 from '@/views/News/BlogPages/Content8';
import Content9 from '@/views/News/BlogPages/Content9';
import Content7 from '@/views/News/BlogPages/Content7';
import Content6 from '@/views/News/BlogPages/Content6';
import Content5 from '@/views/News/BlogPages/Content5';
import Content12 from '@/views/News/BlogPages/Content12';
import Content13 from '@/views/News/BlogPages/Content13';
import Content19 from '@/views/News/BlogPages/Content19';
import Content18 from '@/views/News/BlogPages/Content18';
import Content15 from '@/views/News/BlogPages/Content15';

import { Metadata } from 'next';
import Content17 from '@/views/News/BlogPages/Content17';
import Content16 from '@/views/News/BlogPages/Content16';
import Content14 from '@/views/News/BlogPages/Content14';
import Content20 from '@/views/News/BlogPages/Content20';
import Content4 from '@/views/News/BlogPages/Content4';
import Content21 from '@/views/News/BlogPages/Content21';
import ArticleGestureBack from '@/components/ArticleGestureBack/ArticleGestureBack';

const routeConfig: Record<
  string,
  {
    component: (props: any) => JSX.Element
  }
> = {
  'vcci-dong-bang-song-cuu-long-tham-va-lam-viec-tai-mebifarm': {
    component: Content1
  },
  'doanh-nghiep-truoc-bai-toan-chuyen-doi-xanh-ky-nguyen-moi': {
    component: Content2
  },
  'lam-ra-thuc-pham-sach-la-bon-phan-nha-san-xuat': {
    component: Content3
  },
  'mebi-group-hanh-trinh-tu-chuan-muc-den-he-sinh-thai-nong-nghiep-ben-vung': {
    component: Content4
  },
  'mebi-farm-khang-dinh-vi-the-tien-phong-trong-quan-ly-an-toan-thuc-pham-nganh-trung': {
    component: Content10
  },
  'doanh-nghiep-bat-tay-dua-trung-ga-thuan-chay-vao-he-thong-ban-le':{
    component: Content8
    // oke
  },
  'lan-toa-hop-tac-nang-tam-gia-tri-trung-viet': {
    component: Content9
  },
  'noi-ga-duoc-nghe-nhac-o-may-dieu-hoa-va-an-thuc-an-thuan-chay': {
    component: Content7
  },
  'khi-pinky-egg-buoc-vao-nha-bep-dang-cap-quoc-te': {
    component: Content6
    // oke
  },
  'mebi-farm-duoc-vinh-danh-doanh-nghiep-xanh-tp-hcm-2025-khang-dinh-gia-tri-real-farm-real-food-vi-cong-dong-ben-vung': {
    component: Content5
  },
  'mebi-farm-hanh-trinh-mang-trung-sach-den-moi-nha':{
    component: Content14
  },
  'trung-ga-chan-nuoi-chat-luong-cao-khac-biet-va-an-toan':{
    component: Content11
  },
  'trung-pinky-minh-bach-tu-nong-trai-den-ban-an': {
    component: Content12
  },
  '10-diem-khac-biet-noi-bat-giua-trung-pinky-cua-mebifarm-so-voi-cac-loai-trung-tren-thi-truong': {
    component: Content13
  },
  'trang-trai-nuoi-ga-mai-de-trung-mebi-farm-cong-nghe-nhat-ban-bat-dau-hoan-thien': {
    component: Content19,
  },
  'can-canh-khu-chan-nuoi-hon-1-trieu-ga-de-cua-mebi-farm': {
    component: Content17
  },
  'mebi-farm-khanh-thanh-khu-chan-nuoi-ga-de-trung-cong-nghe-cao': {
    component: Content18
  },
  'dua-dien-mat-troi-vao-trang-trai-ga-tiet-kiem-hang-ty-dong': {
    component: Content16
  },
  'mebi-farm-nong-trai-ga-de-trung-cong-nghe-cao-xanh-va-sach-hang-dau-viet-nam': {
    component: Content15,
  },
  'khoi-cong-xay-dung-tram-thuc-an-chan-nuoi-mebifarm': {
    component: Content20,
  },
  'qua-trung-cua-su-tu-te': {
    component: Content21,
  },
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Media News",
    description: 'MebiFarm News',
    keywords: ["mebifarm, media, news"],
  };
}

export default async function MediaNews({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const config = routeConfig[slug];
  const Component = config.component;

  return <ArticleGestureBack> <Component /> </ArticleGestureBack>;
}
