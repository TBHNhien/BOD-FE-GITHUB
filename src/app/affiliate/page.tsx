import AffiliateLanding from '@/views/Affiliate/Landing';
import AffiliateMain from '@/views/Affiliate/Main';

import { Metadata } from 'next';


export async function generateMetadata(): Promise<Metadata> {
  // const cookieStore = cookies();
  // const lang = cookieStore.get(LOCALE_COOKIE)?.value || 'en';
  // const res = await getHomepageData(lang);
  // const data = res.items[0];
  // const title = data?.title;
  // const slug = [data?.meta.slug];
  return {
    title: "",
    description: 'MebiFarm',
    keywords: "",
  };
}

export default async function AffiliatePage() {
    // const { isAuthenticated } = useAuth();
    const bu = false;
    // Luồng rẽ nhánh: 
    // - Nếu chưa đăng nhập -> Hiển thị UI Landing giới thiệu
    // - Nếu đã đăng nhập -> Hiển thị thẳng Form đăng ký
    if (!bu) {
        return <AffiliateLanding />;
    }

    return <AffiliateMain />;
}