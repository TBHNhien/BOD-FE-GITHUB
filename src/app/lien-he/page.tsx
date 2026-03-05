import Contact from '@/views/Contact/Contact';
import { Metadata } from 'next';


export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Contact",
    description: 'MebiFarm Contact',
    keywords: ["mebifarm, conact, lien-he"],
  };
}

export default async function Home() {
  return (
    <Contact />
  );
}
