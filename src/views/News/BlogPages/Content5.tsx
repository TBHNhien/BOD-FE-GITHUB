'use client'

import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { useLocale, useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'

const Content5 = () => {
  const { isAppWebView } = useAppWebView()
  const router = useRouter()
  const searchParams = useSearchParams()
  const locale = useLocale()
  const currentQuery = searchParams.toString()
  const t = useTranslations('blogs_news.blog_6')
  const back = useTranslations('common')

  const handleBackToList = () => {
    sessionStorage.setItem('news_list_back_loading', '1')
    const listUrl = `/${locale}/news${currentQuery ? `?${currentQuery}` : ''}`
    router.push(listUrl)
  }

  return (
    <div
      className={`flex flex-col ${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'}`}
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
        <Image
          src={appImages.bannerBlog5}
          alt={'Mebifarm'}
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div className="relative flex flex-col justify-start bg-cover bg-no-repeat md:h-[776px] md:justify-between md:pt-[63px]">
        <Image
          src={appImages.bg1Blog5}
          alt="Background Mebi Farm"
          fill
          priority
          sizes="100vw"
          className="z-0 object-cover"
          style={{ objectPosition: 'center -50px' }}
        />
        <div className="z-10 mx-auto p-4 xl:max-w-[1026px]">
          <p className="text-center text-base font-bold leading-6 md:text-center md:text-[30px] md:leading-[36px] ">
            {t('banner_quote')}
          </p>
        </div>

        <Image
          src={appImages.image1Blog5}
          alt="Mebi Farm"
          priority
          className="z-10  hidden object-cover md:block"
          sizes="100vw"
        />
        <Image
          src={appImages.image4Blog5}
          alt="Mebi Farm"
          priority
          className="z-10 block object-cover md:hidden"
          sizes="100vw"
        />
      </div>

      <div className="p-4 md:py-6">
        <h2 className="text-justify text-2xl font-bold leading-8 md:text-center md:text-4xl  md:leading-10">
          {t('section_1_title')}
        </h2>
      </div>

      <div className="flex items-center justify-center px-4 text-sm leading-5 md:py-6 md:text-base md:leading-6">
        <div className="flex max-w-[640px] flex-col gap-2 text-justify md:gap-4">
          <p>{t('p_1')}</p>
          <p>{t('p_2')}</p>
        </div>
      </div>

      <div className="p-4 xl:py-6">
        <h2 className="text-justify text-2xl font-bold leading-8 md:text-center md:text-4xl md:leading-10">
          {t('section_2_title')}
        </h2>
      </div>

      <div className="flex flex-col items-center justify-center md:py-6">
        <div className="hidden flex-col items-start gap-4 text-sm leading-5 md:text-base md:leading-6 xl:flex">
          <div className="flex max-w-[640px] flex-col gap-4 text-justify">
            <p>{t('p_3')}</p>
          </div>
          <div className="flex max-w-[460px] justify-start gap-4 text-justify">
            <div className="relative flex gap-4">
              <div className="absolute right-[calc(100%+16px)] top-[-50%] w-[244px] overflow-hidden rounded-[16px]">
                <Image
                  src={appImages.image2Blog5}
                  alt="Mebi Farm"
                  className="h-full w-full object-cover"
                  sizes="100vw"
                />
              </div>
              <div className="flex flex-col items-start gap-2 md:gap-4">
                <p>{t('p_4')}</p>
                <p>{t('p_5')}</p>
              </div>
              <div className="absolute left-[calc(100%+16px)] top-0 h-full w-[332px]">
                <Image
                  src={appImages.image3Blog5}
                  alt="Mebi Farm"
                  className="h-full w-full object-cover"
                  sizes="100vw"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="block max-w-[640px] text-justify text-sm leading-5 md:text-base md:leading-6 xl:hidden">
          <div className="py-4">
            <p>{t('p_3')}</p>
          </div>

          <div className="mx-auto max-w-[460px] px-4">
            <Image
              src={appImages.image2Blog5}
              alt="Mebi Farm"
              className="h-full w-full object-cover"
              sizes="100vw"
            />
          </div>

          <div className="py-4">
            <p>{t('p_4')}</p>
          </div>

          <div className="py-4">
            <p>{t('p_5')}</p>
          </div>

          <div className="mx-auto max-w-[460px] p-4">
            <Image
              src={appImages.image3Blog5}
              alt="Mebi Farm"
              className="h-full w-full object-cover"
              sizes="100vw"
              quality={50}
            />
          </div>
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

export default Content5
