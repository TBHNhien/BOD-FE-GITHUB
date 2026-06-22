'use client'

import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { useLocale, useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'

const Content2 = () => {
  const { isAppWebView } = useAppWebView()
  const router = useRouter()
  const searchParams = useSearchParams()
  const locale = useLocale()
  const currentQuery = searchParams.toString()
  const t = useTranslations('blogs_news.blog_3')
  const back = useTranslations('common')

  const handleBackToList = () => {
    sessionStorage.setItem('news_list_back_loading', '1')
    const listUrl = `/${locale}/news${currentQuery ? `?${currentQuery}` : ''}`
    router.push(listUrl)
  }

  return (
    <div
      className={`${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'} flex flex-col text-justify`}
    >
      <div className="relative aspect-[16/9] w-full ">
        <Button
          onClick={handleBackToList}
          className="absolute left-4 top-4 z-20 flex items-center justify-center rounded-full border border-[#E5E5E5] bg-white/50 p-[10px] hover:bg-white md:hidden"
        >
          <Image
            src={appImages.iconBack}
            alt="icon-back"
            width={20}
            height={20}
            // className="object-cover"
          />
        </Button>
        <Image src={appImages.bannerBlog2} alt={'Mebifarm'} fill priority />
      </div>

      <div className="flex justify-center bg-gradient-to-b from-[#FFFFFF] to-[#EEFCF3] p-4 md:py-[80px]">
        <p className="max-w-[1240px] text-center font-bebas text-sm uppercase leading-[18px] text-[#1E3A8A] md:text-[40px] md:leading-none">
          {t('banner_quote')}
        </p>
      </div>

      <div className="flex items-center justify-center md:pt-[24px]">
        <Image
          src={appImages.iconSparkle}
          alt="Mebi Farm"
          className="h-[38px] w-[32px] object-cover md:h-[62px] md:w-[52px]"
        />
      </div>

      <h2
        className="md:leading-12 flex flex-col items-center justify-center gap-2 p-4 text-center 
            font-calistoga text-2xl font-bold leading-8 md:py-6 md:text-4xl"
      >
        <p className="font-calistoga text-[#1E3A8A]">01</p>
        <p className="bg-[linear-gradient(0deg,_#028037_-14.49%,_#FFDF77_197.83%)] bg-clip-text font-calistoga text-transparent md:leading-snug">
          {t('section_1.title')}
        </p>
      </h2>

      <div className="flex items-center justify-center p-4 text-sm leading-5 md:p-0 md:text-base md:leading-6">
        <div className="flex w-full max-w-[640px] flex-col gap-2 md:gap-4">
          <p>{t('section_1.p_1')}</p>
          <p>{t('section_1.p_2')}</p>
          <p>{t('section_1.p_3')}</p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center px-4 py-6 md:px-[100px]">
        <Image
          src={appImages.quotaRight}
          alt="Mebi Farm"
          className="h-[20px] w-[30px] object-contain"
        />
        <p
          className="max-w-[920px] bg-[linear-gradient(0deg,_#028037_-14.49%,_#FFDF77_197.83%)] bg-clip-text text-center font-calistoga text-lg 
                    font-bold leading-8 text-transparent md:text-4xl md:leading-[48px]"
        >
          {t('section_1.highlight_quote')}
        </p>
        <Image
          src={appImages.quotaLeft}
          alt="Mebi Farm"
          className="mt-2 h-[20px] w-[30px] object-contain"
        />
      </div>

      <div className="w-full">
        <Image
          src={appImages.image1Blog2}
          alt="Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới - Hình 1"
          className="w-full object-cover"
        />
      </div>

      <div className="flex items-center justify-center p-4 md:py-6">
        <div className="flex w-full max-w-[640px] flex-col gap-2 text-sm leading-5 md:gap-4 md:text-base md:leading-6">
          <p>{t('section_1.p_4')}</p>
          <p>{t('section_1.p_5')}</p>
        </div>
      </div>

      <div className="md:mt-[-50px]">
        <Image
          src={appImages.image2Blog2}
          alt="Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới - Hình 2"
          className="w-full object-cover"
        />
      </div>

      <div className="flex items-center justify-center pt-4 md:pt-6">
        <Image
          src={appImages.iconSparkle}
          alt="Mebi Farm"
          className="h-[38px] w-[32px] object-cover md:h-[62px] md:w-[52px]"
        />
      </div>

      <h2
        className="flex flex-col items-center justify-center gap-2 p-4 font-calistoga 
        text-2xl font-bold leading-8 md:py-6 md:text-4xl md:leading-[48px]"
      >
        <p className="font-calistoga text-[#1E3A8A]">02</p>
        <p
          className="bg-[linear-gradient(0deg,_#028037_-14.49%,_#FFDF77_197.83%)] bg-clip-text text-center font-calistoga text-transparent
        "
        >
          {t('section_2.title')}
        </p>
      </h2>

      <div className="flex items-center justify-center p-4 md:py-6 ">
        <div className="flex w-full max-w-[640px] flex-col gap-2 text-sm leading-5 md:gap-4 md:text-base md:leading-6">
          <p>{t('section_2.p_6')}</p>
          <p className="block md:hidden">{t('section_2.p_7')}</p>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div className="relative hidden h-[692px] w-full max-w-[1050px] p-4 lg:block xl:p-0">
          <div className="absolute right-[16px] top-0 z-20 flex items-start justify-end gap-3 xl:right-0">
            <p className="w-full max-w-[315px]">{t('section_2.p_7')}</p>
            <Image
              src={appImages.image3Blog2}
              alt="Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới - Hình 3"
              className="h-auto w-[515px] object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-[16px] z-10 h-[436px] w-full max-w-[665px] xl:left-0">
            <Image
              src={appImages.image4Blog2}
              alt="Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới - Hình 4"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 px-4 lg:hidden">
          <Image
            src={appImages.image3Blog2}
            alt="Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới - Hình 3"
            className="h-full w-full object-cover"
          />

          <Image
            src={appImages.image4Blog2}
            alt="Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới - Hình 4"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="flex items-center justify-center p-4 md:py-6">
        <div className="flex w-full max-w-[640px] flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
          <p>{t('section_2.p_8')}</p>
        </div>
      </div>

      <Button
        className="shadow-xs mx-4 mb-4 flex w-[225px] gap-2 rounded-[8px] bg-[#F5F5F5] px-2 py-4 hover:bg-[#F5F5F5] md:hidden"
        onClick={handleBackToList}
      >
        <Image
          src={appImages.iconBack}
          alt="icon-back"
          width={16}
          height={16}
        />
        <p className="text-sm font-medium text-[#171717]">
          {back('back_button')}
        </p>
      </Button>
    </div>
  )
}

export default Content2
