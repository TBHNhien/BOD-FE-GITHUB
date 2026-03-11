import HomePage from '@/views/HomePage';
import Content1 from '@/views/News/BlogPages/Content1';
import Content2 from '@/views/News/BlogPages/Content2';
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
