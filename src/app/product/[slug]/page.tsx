import { getProductDetail } from '@/actions/product';
import ProductDetail from '@/views/ProductDetail/ProductDetail';
import { Metadata } from 'next';


export async function generateMetadata({ params }: { params: {slug: string} }): Promise<Metadata> {
  return {
    title: "Product",
    description: 'MebiFarm Product',
    keywords: [`mebifarm, product, ${params.slug}`],
  };
}


/**
 * 
 * @param param0 
 * slug = params.slug
 * gọi qua getProductDetail (src/actions/product.ts)
 * lấy data truyền lên prop component và bind data ra
 * @returns 
 */

export default async function Home({ params }: { params: {slug: string} }) {
  const data = await getProductDetail(params.slug)
  return (
    <ProductDetail data={data?.data} />
  );
}
