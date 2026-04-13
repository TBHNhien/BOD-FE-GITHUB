import CongratulationsAffiliate from '@/views/CongratulationsAffiliate/CongratulationsAffiliate';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Đăng ký Tiếp thị Liên kết - MebiFarm",
    description: 'Đăng ký trở thành đối tác tiếp thị liên kết của MebiFarm',
    keywords: [`mebifarm, affiliate`],
  };
}

export default function Congratulations() {
  return <CongratulationsAffiliate />;
}
