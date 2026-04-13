import Checkout from '@/views/Checkout/Checkout';
import { Metadata } from 'next';


export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Checkout",
    description: 'MebiFarm Checkout',
    keywords: ["mebifarm, checkout, cart"],
  };
}

export default async function Home() {
  return (
    <Checkout />
  );
}
