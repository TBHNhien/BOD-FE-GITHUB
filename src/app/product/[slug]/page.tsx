import { getProductDetail } from '@/actions/product';
import ProductDetail from '@/views/ProductDetail/ProductDetail';
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: {slug: string} }): Promise<Metadata> {
    const res = await getProductDetail(params.slug);
    const productName = res?.data?.basicInfo?.name?.trim();

    return {
      title: productName ? `${productName} | MEBIFARM` : 'Product | MEBIFARM',
      description: productName ? `${productName} - MEBIFARM` : 'MebiFarm Product',
      keywords: [`mebifarm, product, ${params.slug}`],
    };
}

export default async function Home({ params }: { params: {slug: string} }) {
  const res = await getProductDetail(params.slug);
  const data = res.data;
  return (
    <ProductDetail  
      data={data}
    />
  );
}
