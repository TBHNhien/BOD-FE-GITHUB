import CartPage from '@/views/CartPage';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Giỏ hàng",
    description: 'MebiFarm Cart',
    keywords: ["mebifarm, cart, product"],
  };
}

export default function CartRoute() {
  return <CartPage />;
}
