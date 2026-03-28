import HomePageAffiliate from '@/views/HomePageAffiliate/HomePageAffiliate';
import { Metadata } from 'next';


export async function generateMetadata(): Promise<Metadata> {
  // const cookieStore = cookies();
  // const lang = cookieStore.get(LOCALE_COOKIE)?.value || 'en';
  // const res = await getHomepageData(lang);
  // const data = res.items[0];
  // const title = data?.title;
  // const slug = [data?.meta.slug];
  return {
    title: "Home Affiliate",
    description: 'MebiFarm',
    keywords: "",
  };
}

export default async function Home() {
  return (
    <HomePageAffiliate />
  );
}
