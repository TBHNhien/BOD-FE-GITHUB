import DeliveryAddress from '@/views/DeliveryAddress/DeliveryAddress';
import { Metadata } from 'next';


export async function generateMetadata({ params }: { params: {slug: string} }): Promise<Metadata> {
  return {
    title: "Delivery Address",
    description: 'MebiFarm Delivery Address',
    keywords: [`mebifarm, delivery, ${params.slug}`],
  };
}

export default async function DeliveryAddressPage() {
  return (
    <DeliveryAddress />
  )
}
