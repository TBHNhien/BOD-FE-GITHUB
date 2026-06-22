export interface BannerInterface {
  id: number
  title: string
  titleEn: string
  imageUrl: string
  mobileImageUrl: string
  mobileAppImageUrl: string
  linkUrl: string
  imageUrlEn: string
  mobileImageUrlEn: string
  mobileAppImageUrlEn: string
  deepLink: string
  code: string
  promotionSlug: any
  description: string
  clickCount: number
  order: number
  bannerType: BannerType
  approve: boolean
}

export interface BannerType {
  id: number
  name: string
  imageAspect: string
  mobileImageAspect: string
  approve: boolean
}
