import { Metadata } from 'next'
import ProductCollection from '@/views/ProductCollection'


export async function generateMetadata({params}): Promise<Metadata> {
  const { slug } = params;
  return {
    title: `${slug} - Mebifarm`,
    description: `Xem chi tiết sản phẩm ${slug} tại Mebifarm`,
    keywords: [slug, "mebifarm"],
  }
}

export default async function ProductDetailPage() {
  return (
    <ProductCollection />
  )
}
