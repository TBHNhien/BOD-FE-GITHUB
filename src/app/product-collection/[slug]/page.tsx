import type { Metadata } from 'next'
import ProductCollection from '@/views/ProductCollection'
import { getPromotionsDetail } from '@/actions/promotion'
import { siteConfig } from '@/config/site'
import { getProductList } from '@/actions/product'
import { PromotionCondition, PromotionProduct, PromotionRule, PromotionSpecification } from '@/interface/promotion'

type PageProps = {
  params: {
    slug: string
  }
}

const formatSlug = (slug: string) => {
  if (!slug) 
    return 'Collection'

  return decodeURIComponent(slug)
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = params.slug
  const slugLabel = formatSlug(slug)
  const pageUrl = `${siteConfig.url.base}/collection/${slug}`

  try {
    const res = await getPromotionsDetail(slug)
    const data = res?.data

    const collectionName = data?.name || slugLabel
    const collectionDescription = data?.description || `Khám phá bộ sưu tập ${collectionName} tại MebiFarm với các sản phẩm trứng sạch, nông sản chất lượng và ưu đãi hấp dẫn.`

    const image = data?.image || siteConfig.ogImage

    return {
      title: `${collectionName} | Collection MebiFarm`,
      description: collectionDescription,
      keywords: [
        'MebiFarm',
        'Mebi',
        'Pinky Egg',
        'trứng sạch',
        'nông sản sạch',
        'collection mebifarm',
        'khuyến mãi mebifarm',
        collectionName,
        slug,
      ],
      alternates: {
        canonical: pageUrl,
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
          'max-video-preview': -1,
        },
      },
      openGraph: {
        title: `${collectionName} | Collection MebiFarm`,
        description: collectionDescription,
        url: pageUrl,
        siteName: siteConfig.name,
        type: 'website',
        images: [
          {
            url: image,
            width: 1200,
            height: 630,
            alt: collectionName,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${collectionName} | Collection MebiFarm`,
        description: collectionDescription,
        images: [image],
      },
    }
  } catch {
    return {
      title: `${slugLabel} | Collection MebiFarm`,
      description: `Khám phá collection ${slugLabel} tại MebiFarm với các sản phẩm trứng sạch, nông sản chất lượng và ưu đãi hấp dẫn.`,
      keywords: [
        'MebiFarm',
        'Mebi',
        'Pinky Egg',
        'trứng sạch',
        'nông nghiệp',
        'collection',
        slug,
        slugLabel,
      ],
      alternates: {
        canonical: pageUrl,
      },
      robots: {
        index: true,
        follow: true,
      },
      openGraph: {
        title: `${slugLabel} | Collection MebiFarm`,
        description: `Khám phá collection ${slugLabel} tại MebiFarm với các sản phẩm trứng sạch, nông sản chất lượng và ưu đãi hấp dẫn.`,
        url: pageUrl,
        siteName: siteConfig.name,
        type: 'website',
        images: [
          {
            url: siteConfig.ogImage,
            width: 1200,
            height: 630,
            alt: slugLabel,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${slugLabel} | Collection MebiFarm`,
        description: `Khám phá collection ${slugLabel} tại MebiFarm với các sản phẩm trứng sạch, nông sản chất lượng và ưu đãi hấp dẫn.`,
        images: [siteConfig.ogImage],
      },
    }
  }
}

export default async function ProductDetailPage({ params }: PageProps) {
  const res = await getPromotionsDetail(params.slug)
  const productList = await getProductList(1, 12, undefined, params.slug)
  const data = res.data

  const giftProducts: any[] = [];
  
  data?.specifications?.forEach((spec: PromotionSpecification) => {
    const isGift = spec.operations?.[0]?.type === 'Gift';
    if (isGift) {
      spec.conditions?.forEach((cond: PromotionCondition) => {
        cond.rules?.forEach((rule: PromotionRule) => {
          const items = rule.products || rule.comboProducts;
          if (!items) return;
          const mappedProducts = items.map((p: PromotionProduct) => {
            const { productId, ...rest } = p;
            return {
              ...rest,
              id: productId,
            };
          });
          giftProducts.push(...mappedProducts);
        });
      });
    }
  });

  if (giftProducts.length > 0 && productList?.data?.items) {
    productList.data.items = [...productList.data.items, ...giftProducts];
  }

  return <ProductCollection data={data} productList={productList?.data?.items || []} />
}