import PaymentSuccess from '@/views/PaymentSuccess/PaymentSuccess';
import { Metadata } from 'next';


export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Privacy Policy",
    description: 'MebiFarm Privacy',
    keywords: ["mebifarm, privacy, policy"],
  };
}

export default async function Home() {
  return (
    <PaymentSuccess />
  );
}
