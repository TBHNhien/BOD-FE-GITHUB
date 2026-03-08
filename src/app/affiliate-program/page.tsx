import AffiliateLanding from '@/views/LandingPageAffiliate';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Chương trình Tiếp thị Liên kết - MebiFarm",
    description: 'Trở thành đối tác tiếp thị liên kết của MebiFarm',
    keywords: [`mebifarm, affiliate`],
  };
}

export default function AffiliatePage() {
  return <AffiliateLanding />;
}
