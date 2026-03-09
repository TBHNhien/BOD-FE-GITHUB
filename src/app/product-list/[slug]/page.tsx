import ProductList from '@/views/ProductList/ProductList';
import { Metadata } from 'next';


export async function generateMetadata({ params }: { params: {slug: string} }): Promise<Metadata> {
  return {
    title: "Product List",
    description: 'MebiFarm Product',
    keywords: [`mebifarm, product, ${params.slug}`],
  };
}

export default async function Home({ params }: { params: {slug: string} }) {
  return (
    <ProductList 
      slug={params.slug}
    />
  );
}
