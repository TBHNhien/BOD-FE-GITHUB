import About from '@/views/About/About';
import { Metadata } from 'next';


export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Nông trại Mebifarm",
    description: 'MebiFarm About',
    keywords: ["mebifarm, about, ve-chung-toi, gioi-thieu, kham-pha-mebifarm"],
  };
}

export default async function Home() {
  return (
    <About />
  );
}
