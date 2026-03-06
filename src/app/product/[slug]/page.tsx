import ProductDetail from '@/views/ProductDetail/ProductDetail';
import { Metadata } from 'next';


export async function generateMetadata({ params }: { params: {slug: string} }): Promise<Metadata> {
  return {
    title: "Product",
    description: 'MebiFarm Product',
    keywords: [`mebifarm, product, ${params.slug}`],
  };
}

export default async function Home() {
  return (
    <ProductDetail />
  );
}
