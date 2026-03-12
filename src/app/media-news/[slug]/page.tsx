import HomePage from '@/views/HomePage';
import Content1 from '@/views/News/BlogPages/Content1';
import Content2 from '@/views/News/BlogPages/Content2';
import Content3 from '@/views/News/BlogPages/Content3';
import Content4 from '@/views/News/BlogPages/Content4';
import Privacy from '@/views/Privacy/Privacy';
import { Metadata } from 'next';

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
  'mebigroup-hanh-trinh-tu-chuan-muc-den-he-sinh-thai-nong-nghiep-ben-vung': {
    component: Content4
  }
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

  return <Component />;
}
