import { cache } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getBlogBySlug } from '@/actions/blog'
import Content1 from '@/views/News/BlogPages/Content1'
import Content2 from '@/views/News/BlogPages/Content2'
import Content3 from '@/views/News/BlogPages/Content3'
import Content4 from '@/views/News/BlogPages/Content4'
import Content5 from '@/views/News/BlogPages/Content5'
import Content6 from '@/views/News/BlogPages/Content6'
import Content7 from '@/views/News/BlogPages/Content7'
import Content8 from '@/views/News/BlogPages/Content8'
import Content9 from '@/views/News/BlogPages/Content9'
import Content10 from '@/views/News/BlogPages/Content10'
import Content11 from '@/views/News/BlogPages/Content11'
import Content12 from '@/views/News/BlogPages/Content12'
import Content13 from '@/views/News/BlogPages/Content13'
import Content14 from '@/views/News/BlogPages/Content14'
import Content15 from '@/views/News/BlogPages/Content15'
import Content16 from '@/views/News/BlogPages/Content16'
import Content17 from '@/views/News/BlogPages/Content17'
import Content18 from '@/views/News/BlogPages/Content18'
import Content19 from '@/views/News/BlogPages/Content19'
import Content20 from '@/views/News/BlogPages/Content20'
import Content21 from '@/views/News/BlogPages/Content21'
import DynamicBlogDetail from '@/views/News/BlogPages/DynamicBlogDetail'

import { siteConfig } from '@/config/site'
import { getBlogImageUrl } from '@/lib/helper'
import ArticleGestureBack from '@/components/ArticleGestureBack/ArticleGestureBack'

type PageProps = {
  params: {
    locale: string
    slug: string
  }
}

const getBlogBySlugCached = cache(async (slug: string) => {
  return await getBlogBySlug(slug)
})

type RouteItem = {
  component: (props: any) => JSX.Element
  seo: {
    title: string
    description: string
    keywords?: string[]
    image?: string
  }
}

const routeConfig: Record<string, RouteItem> = {
  'vcci-dong-bang-song-cuu-long-tham-va-lam-viec-tai-mebifarm': {
    component: Content1,
    seo: {
      title: 'VCCI Đồng bằng sông Cửu Long thăm và làm việc tại MebiFarm',
      description:
        'Thông tin về chuyến thăm và làm việc của VCCI Đồng bằng sông Cửu Long tại MebiFarm, cùng định hướng phát triển nông nghiệp bền vững.',
      keywords: [
        'MebiFarm',
        'VCCI',
        'đồng bằng sông cửu long',
        'tin tức mebifarm',
        'nông nghiệp bền vững',
      ],
    },
  },
  'doanh-nghiep-truoc-bai-toan-chuyen-doi-xanh-ky-nguyen-moi': {
    component: Content2,
    seo: {
      title: 'Doanh nghiệp trước bài toán chuyển đổi xanh trong kỷ nguyên mới',
      description:
        'Góc nhìn về chuyển đổi xanh, phát triển bền vững và vai trò của doanh nghiệp trong bối cảnh mới.',
      keywords: [
        'MebiFarm',
        'chuyển đổi xanh',
        'doanh nghiệp xanh',
        'phát triển bền vững',
      ],
    },
  },
  'lam-ra-thuc-pham-sach-la-bon-phan-nha-san-xuat': {
    component: Content3,
    seo: {
      title: 'Làm ra thực phẩm sạch là bổn phận của nhà sản xuất',
      description:
        'Bài viết về trách nhiệm của nhà sản xuất trong việc tạo ra thực phẩm sạch, an toàn và minh bạch cho người tiêu dùng.',
      keywords: [
        'MebiFarm',
        'thực phẩm sạch',
        'an toàn thực phẩm',
        'nhà sản xuất',
      ],
    },
  },
  'mebi-group-hanh-trinh-tu-chuan-muc-den-he-sinh-thai-nong-nghiep-ben-vung': {
    component: Content4,
    seo: {
      title:
        'Mebi Group: Hành trình từ chuẩn mực đến hệ sinh thái nông nghiệp bền vững',
      description:
        'Khám phá hành trình xây dựng hệ sinh thái nông nghiệp bền vững của Mebi Group và định hướng phát triển dài hạn.',
      keywords: [
        'Mebi Group',
        'MebiFarm',
        'hệ sinh thái nông nghiệp',
        'nông nghiệp bền vững',
      ],
    },
  },
  'mebi-farm-duoc-vinh-danh-doanh-nghiep-xanh-tp-hcm-2025-khang-dinh-gia-tri-real-farm-real-food-vi-cong-dong-ben-vung':
    {
      component: Content5,
      seo: {
        title: 'Mebi Farm được vinh danh Doanh nghiệp Xanh TP.HCM 2025',
        description:
          'Mebi Farm được vinh danh Doanh nghiệp Xanh TP.HCM 2025, khẳng định giá trị Real Farm Real Food vì cộng đồng bền vững.',
        keywords: [
          'MebiFarm',
          'doanh nghiệp xanh',
          'TP.HCM 2025',
          'Real Farm Real Food',
        ],
      },
    },
  'khi-pinky-egg-buoc-vao-nha-bep-dang-cap-quoc-te': {
    component: Content6,
    seo: {
      title: 'Khi Pinky Egg bước vào nhà bếp đẳng cấp quốc tế',
      description:
        'Câu chuyện về Pinky Egg và hành trình chinh phục tiêu chuẩn cao trong ẩm thực và nhà bếp đẳng cấp.',
      keywords: ['Pinky Egg', 'MebiFarm', 'trứng sạch', 'ẩm thực', 'nhà bếp'],
    },
  },
  'noi-ga-duoc-nghe-nhac-o-may-dieu-hoa-va-an-thuc-an-thuan-chay': {
    component: Content7,
    seo: {
      title: 'Nơi gà được nghe nhạc, ở máy điều hòa và ăn thức ăn thuần chay',
      description:
        'Khám phá mô hình chăn nuôi hiện đại tại MebiFarm với môi trường chăm sóc đặc biệt và tiêu chuẩn cao.',
      keywords: [
        'MebiFarm',
        'chăn nuôi hiện đại',
        'trứng sạch',
        'gà đẻ',
        'nông nghiệp công nghệ cao',
      ],
    },
  },
  'doanh-nghiep-bat-tay-dua-trung-ga-thuan-chay-vao-he-thong-ban-le': {
    component: Content8,
    seo: {
      title: 'Doanh nghiệp bắt tay đưa trứng gà thuần chay vào hệ thống bán lẻ',
      description:
        'Thông tin về xu hướng hợp tác đưa trứng gà thuần chay vào hệ thống bán lẻ và giá trị mới cho thị trường.',
      keywords: [
        'MebiFarm',
        'trứng gà thuần chay',
        'bán lẻ',
        'hệ thống phân phối',
      ],
    },
  },
  'lan-toa-hop-tac-nang-tam-gia-tri-trung-viet': {
    component: Content9,
    seo: {
      title: 'Lan tỏa hợp tác, nâng tầm giá trị trứng Việt',
      description:
        'Bài viết về hợp tác chiến lược nhằm nâng tầm giá trị trứng Việt và thúc đẩy phát triển bền vững.',
      keywords: ['MebiFarm', 'trứng Việt', 'hợp tác', 'giá trị nông sản'],
    },
  },
  'mebi-farm-khang-dinh-vi-the-tien-phong-trong-quan-ly-an-toan-thuc-pham-nganh-trung':
    {
      component: Content10,
      seo: {
        title:
          'Mebi Farm khẳng định vị thế tiên phong trong quản lý an toàn thực phẩm ngành trứng',
        description:
          'Mebi Farm khẳng định vị thế tiên phong trong quản lý an toàn thực phẩm, hướng đến ngành trứng minh bạch và bền vững.',
        keywords: [
          'MebiFarm',
          'an toàn thực phẩm',
          'ngành trứng',
          'tiên phong',
        ],
      },
    },
  'trung-ga-chan-nuoi-chat-luong-cao-khac-biet-va-an-toan': {
    component: Content11,
    seo: {
      title: 'Trứng gà chăn nuôi chất lượng cao: khác biệt và an toàn',
      description:
        'Tìm hiểu những yếu tố tạo nên trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn cho người tiêu dùng.',
      keywords: ['MebiFarm', 'trứng gà', 'chất lượng cao', 'an toàn thực phẩm'],
    },
  },
  'trung-pinky-minh-bach-tu-nong-trai-den-ban-an': {
    component: Content12,
    seo: {
      title: 'Trứng Pinky: minh bạch từ nông trại đến bàn ăn',
      description:
        'Hành trình minh bạch của trứng Pinky từ nông trại đến bàn ăn, mang đến sự an tâm cho người tiêu dùng.',
      keywords: ['Pinky Egg', 'MebiFarm', 'minh bạch', 'trứng sạch'],
    },
  },
  '10-diem-khac-biet-noi-bat-giua-trung-pinky-cua-mebifarm-so-voi-cac-loai-trung-tren-thi-truong':
    {
      component: Content13,
      seo: {
        title: '10 điểm khác biệt nổi bật của trứng Pinky MebiFarm',
        description:
          'Khám phá 10 điểm khác biệt nổi bật giữa trứng Pinky của MebiFarm và các loại trứng trên thị trường.',
        keywords: [
          'Pinky Egg',
          'MebiFarm',
          'trứng Pinky',
          'trứng sạch',
          'so sánh',
        ],
      },
    },
  'mebi-farm-hanh-trinh-mang-trung-sach-den-moi-nha': {
    component: Content14,
    seo: {
      title: 'Mebi Farm: Hành trình mang trứng sạch đến mọi nhà',
      description:
        'Câu chuyện về hành trình đưa trứng sạch, an toàn và chất lượng từ MebiFarm đến với nhiều gia đình.',
      keywords: ['MebiFarm', 'trứng sạch', 'hành trình thương hiệu'],
    },
  },
  'mebi-farm-nong-trai-ga-de-trung-cong-nghe-cao-xanh-va-sach-hang-dau-viet-nam':
    {
      component: Content15,
      seo: {
        title:
          'Mebi Farm: Nông trại gà đẻ trứng công nghệ cao xanh và sạch hàng đầu Việt Nam',
        description:
          'Khám phá nông trại gà đẻ trứng công nghệ cao xanh và sạch của Mebi Farm với định hướng phát triển bền vững.',
        keywords: [
          'MebiFarm',
          'nông trại công nghệ cao',
          'gà đẻ trứng',
          'nông nghiệp xanh',
        ],
      },
    },
  'dua-dien-mat-troi-vao-trang-trai-ga-tiet-kiem-hang-ty-dong': {
    component: Content16,
    seo: {
      title: 'Đưa điện mặt trời vào trang trại gà, tiết kiệm hàng tỷ đồng',
      description:
        'Giải pháp ứng dụng điện mặt trời trong trang trại gà tại MebiFarm và hiệu quả kinh tế bền vững.',
      keywords: [
        'MebiFarm',
        'điện mặt trời',
        'trang trại gà',
        'tiết kiệm năng lượng',
      ],
    },
  },
  'can-canh-khu-chan-nuoi-hon-1-trieu-ga-de-cua-mebi-farm': {
    component: Content17,
    seo: {
      title: 'Cận cảnh khu chăn nuôi hơn 1 triệu gà đẻ của Mebi Farm',
      description:
        'Cận cảnh khu chăn nuôi hơn 1 triệu gà đẻ của Mebi Farm với quy mô lớn và công nghệ hiện đại.',
      keywords: ['MebiFarm', '1 triệu gà đẻ', 'chăn nuôi', 'công nghệ cao'],
    },
  },
  'mebi-farm-khanh-thanh-khu-chan-nuoi-ga-de-trung-cong-nghe-cao': {
    component: Content18,
    seo: {
      title: 'Mebi Farm khánh thành khu chăn nuôi gà đẻ trứng công nghệ cao',
      description:
        'Thông tin về lễ khánh thành khu chăn nuôi gà đẻ trứng công nghệ cao của Mebi Farm.',
      keywords: ['MebiFarm', 'khánh thành', 'gà đẻ trứng', 'công nghệ cao'],
    },
  },
  'trang-trai-nuoi-ga-mai-de-trung-mebi-farm-cong-nghe-nhat-ban-bat-dau-hoan-thien':
    {
      component: Content19,
      seo: {
        title:
          'Trang trại nuôi gà mái đẻ trứng Mebi Farm công nghệ Nhật Bản bắt đầu hoàn thiện',
        description:
          'Trang trại nuôi gà mái đẻ trứng Mebi Farm ứng dụng công nghệ Nhật Bản đang dần hoàn thiện.',
        keywords: [
          'MebiFarm',
          'công nghệ Nhật Bản',
          'gà mái đẻ trứng',
          'trang trại',
        ],
      },
    },
  'khoi-cong-xay-dung-tram-thuc-an-chan-nuoi-mebifarm': {
    component: Content20,
    seo: {
      title: 'Khởi công xây dựng trạm thức ăn chăn nuôi MebiFarm',
      description:
        'Thông tin về dự án khởi công xây dựng trạm thức ăn chăn nuôi MebiFarm trong hệ sinh thái nông nghiệp bền vững.',
      keywords: ['MebiFarm', 'thức ăn chăn nuôi', 'khởi công', 'nông nghiệp'],
    },
  },
  'qua-trung-cua-su-tu-te': {
    component: Content21,
    seo: {
      title: 'Quả trứng của sự tử tế',
      description:
        'Câu chuyện về giá trị tử tế, minh bạch và chất lượng phía sau mỗi quả trứng từ MebiFarm.',
      keywords: ['MebiFarm', 'quả trứng', 'sự tử tế', 'trứng sạch'],
    },
  },
}

function buildBlogMetadata({
  title,
  description,
  keywords,
  image,
  pageUrl,
  isIndexed = true,
}: {
  title: string
  description: string
  keywords: string[]
  image: string
  pageUrl: string
  isIndexed?: boolean
}): Metadata {
  return {
    title: `${title}`,
    description,
    keywords: [
      'MebiFarm',
      'Mebi',
      'tin tức mebifarm',
      'bài viết mebifarm',
      'trứng sạch',
      'nông sản sạch',
      ...keywords,
    ],
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: isIndexed,
      follow: true,
      googleBot: {
        index: isIndexed,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: `${title} | MebiFarm`,
      description,
      url: pageUrl,
      siteName: siteConfig.name,
      type: 'article',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | MebiFarm`,
      description,
      images: [image],
    },
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const config = routeConfig[params.slug]

  if (config) {
    const pageUrl = `${siteConfig.url.base}/${params.locale}/news/${params.slug}`
    const {
      title,
      description,
      keywords = [],
      image = siteConfig.ogImage,
    } = config.seo

    return buildBlogMetadata({
      title,
      description,
      keywords,
      image,
      pageUrl,
    })
  }

  try {
    const res = await getBlogBySlugCached(params.slug)
    if (res) {
      const title = res.seo?.metaTitle || res.name
      const description = res.seo?.metaDescription || res.description
      const keywords = res.seo?.metaKeywords || []
      const image = getBlogImageUrl(res.blogUrl, siteConfig.ogImage)

      let pageUrl =
        res.seo?.canonicalUrl ||
        `${siteConfig.url.base}/${params.locale}/news/${params.slug}`

      if (pageUrl.startsWith('/')) {
        pageUrl = `${siteConfig.url.base}${pageUrl}`
      }

      if (
        pageUrl.startsWith(siteConfig.url.base) &&
        !pageUrl.includes(`/${params.locale}/`)
      ) {
        pageUrl = pageUrl.replace(
          `${siteConfig.url.base}/news/`,
          `${siteConfig.url.base}/${params.locale}/news/`
        )
      }

      const isIndexed = res.seo?.isIndexed !== false

      return buildBlogMetadata({
        title,
        description,
        keywords,
        image,
        pageUrl,
        isIndexed,
      })
    }
  } catch (err) {
    console.error(err)
  }

  return {
    title: 'Tin tức',
    description: 'Tin tức và bài viết mới nhất từ MebiFarm.',
    robots: {
      index: false,
      follow: false,
    },
  }
}

export default async function MediaNews({ params }: PageProps) {
  const config = routeConfig[params.slug]

  if (!config) {
    let blogDetail = null
    try {
      blogDetail = await getBlogBySlugCached(params.slug)
    } catch (err) {
      console.error(err)
    }

    if (!blogDetail) {
      notFound()
    }

    return (
      <ArticleGestureBack>
        <DynamicBlogDetail
          initialData={blogDetail}
          slug={params.slug}
          blogType="News"
        />
      </ArticleGestureBack>
    )
  }

  const Component = config.component

  return (
    <ArticleGestureBack>
      <Component />
    </ArticleGestureBack>
  )
}
