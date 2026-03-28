import { Metadata } from 'next'
import ProductCollection from '@/views/ProductCollection'
import { getPromotionsDetail } from '@/actions/promotion';


export async function generateMetadata({params}): Promise<Metadata> {
  const { slug } = params;
  return {
    title: `Collection - Mebifarm`,
    description: `Xem chi tiết sản phẩm ${slug} tại Mebifarm`,
    keywords: [slug, "mebifarm"],
  }
}

export default async function ProductDetailPage({ params }: { params: {slug: string} }) {
  const slug = Number(params.slug);
  const res = await getPromotionsDetail(slug)
  const data = res.data;
  return (
    <ProductCollection data={data}/>
  )
}
