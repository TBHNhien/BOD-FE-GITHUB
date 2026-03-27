import News from '@/views/News/News';
import { Metadata } from 'next';


export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Media News",
    description: 'MebiFarm News',
    keywords: ["mebifarm, media, news"],
  };
}

export default async function Home() {
  return (
    <News />
  );
}
