'use client'

import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { useLocale, useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'

const Content1 = () => {
  const { isAppWebView } = useAppWebView()
  const router = useRouter()
  const searchParams = useSearchParams()
  const locale = useLocale()
  const currentQuery = searchParams.toString()
  const t = useTranslations('blogs_news.blog_1.content')
  const back = useTranslations('common')

  const handleBackToList = () => {
    sessionStorage.setItem('news_list_back_loading', '1')
    const listUrl = `/${locale}/news${currentQuery ? `?${currentQuery}` : ''}`
    router.push(listUrl)
  }

  return (
    <div
      className={`flex flex-col gap-0 md:gap-8 md:pb-8 ${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'} text-justify`}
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
          src={appImages.bannerBlog1}
          alt={'VCCI đồng bằnd sông Cửu Long'}
          fill
          className="absolute z-10"
          priority
          sizes="(min-width: 1440px) 1440px, 100vw"
        />
      </div>

      <div
        className={`flex min-h-[100vh] flex-col items-center gap-0 md:gap-8 md:p-0`}
      >
        <div className="flex flex-col gap-4">
          <p className="max-w-[640px] p-4 text-sm font-bold italic leading-5  md:p-0 md:text-base  md:leading-6">
            {t('p_1')}
          </p>
          <p className="max-w-[640px] p-4 pt-0 text-sm font-normal leading-5 md:p-0 md:text-base md:leading-6">
            {t('p_2')}
          </p>
        </div>

        <div className="flex flex-col items-center gap-8 overflow-visible md:gap-0">
          <div className="relative flex w-full flex-col items-center justify-center overflow-visible lg:flex-row">
            <div className="flex max-w-[640px] flex-col gap-4 p-4 xl:p-0">
              <h3 className="bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text text-start text-2xl font-bold leading-8  text-transparent md:whitespace-pre-line md:text-[36px] md:leading-10">
                {t('heading_1')}
              </h3>
              <div>
                <p className="text-sm font-normal leading-5 md:text-base md:leading-6">
                  {t('p_3')}
                </p>
                <ul className="ml-6 list-disc text-justify text-sm leading-5 md:text-base md:leading-6">
                  <li>
                    <span className="font-bold">
                      {t('pillars.item_1.label')}
                    </span>{' '}
                    {t('pillars.item_1.desc')}
                  </li>
                  <li>
                    <span className="font-bold">
                      {t('pillars.item_2.label')}
                    </span>{' '}
                    {t('pillars.item_2.desc')}
                  </li>
                  <li>
                    <span className="font-bold">
                      {t('pillars.item_3.label')}
                    </span>{' '}
                    {t('pillars.item_3.desc')}
                  </li>
                  <li>
                    <span className="font-bold">
                      {t('pillars.item_4.label')}
                    </span>{' '}
                    {t('pillars.item_4.desc')}
                  </li>
                </ul>
              </div>
            </div>

            <div className="block max-w-[346px] overflow-hidden lg:hidden">
              <Image
                src={appImages.image1Blog1}
                alt="VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại Mebi Farm - Hình 1"
                className="h-full w-full object-contain"
                sizes="100vw"
                quality={20}
              />
            </div>

            <div className="absolute right-0 hidden aspect-[400/380] overflow-hidden lg:-top-14 lg:block lg:w-[346px] xl:-top-28">
              <Image
                src={appImages.image1Blog1}
                alt="VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại Mebi Farm - Hình 1.1"
                fill
                className="object-contain"
                sizes="(min-width: 1024px) 346px, 0px"
              />
            </div>
          </div>
          <div className="mt-4 w-full md:mt-6">
            <Image
              src={appImages.image2Blog1}
              alt="VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại Mebi Farm - Hình 2"
              className="w-full object-cover"
              sizes="(min-width: 1440px) 1440px, 100vw"
            />
          </div>
          <div className="flex max-w-[640px] flex-col gap-4 p-4 md:mt-8 md:px-0 md:py-0">
            <div className="border-l-4 border-[#EB5E25] pl-6 text-lg font-bold text-[#EB5E25] md:text-xl">
              <p className="leading-7">{t('quote_1')}</p>
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_4')}
            </p>
          </div>
        </div>

        <div className="w-full">
          <Image
            src={appImages.image3Blog1}
            alt="VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại Mebi Farm - Hình 3"
            className="w-full object-cover"
            sizes="(min-width: 1440px) 1440px, 100vw"
          />
        </div>

        <div className="w-full">
          <div className="relative">
            <div className="inset-0 z-40 flex flex-col items-center justify-start gap-4 p-4 md:absolute md:p-0">
              <div className="flex w-full max-w-[640px] flex-col gap-4 pt-4">
                <h3 className="bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text pt-4 text-start text-2xl font-bold leading-8 text-transparent md:pt-0 md:text-[36px] md:leading-10">
                  {t('heading_2')}
                </h3>
                <div>
                  <p className="text-start text-sm font-normal leading-5 md:text-base md:leading-6 ">
                    {t('p_5')}
                  </p>
                  <ul className="ml-6 list-disc text-justify text-sm leading-5 md:text-base md:leading-6">
                    <li>
                      <span className="font-bold">
                        {t('dialogue.item_1.label')}
                      </span>{' '}
                      {t('dialogue.item_1.desc')}
                    </li>
                    <li>
                      <span className="font-bold">
                        {t('dialogue.item_2.label')}
                      </span>{' '}
                      {t('dialogue.item_2.desc')}
                    </li>
                    <li>
                      <span className="font-bold">
                        {t('dialogue.item_3.label')}
                      </span>{' '}
                      {t('dialogue.item_3.desc')}
                    </li>
                    <li>
                      <span className="font-bold">
                        {t('dialogue.item_4.label')}
                      </span>{' '}
                      {t('dialogue.item_4.desc')}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <Image
              src={appImages.image4Blog1}
              alt="VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại Mebi Farm - Hình 4"
              className="h-full w-full object-cover"
              sizes="(min-width: 1440px) 1440px, 100vw"
            />
          </div>
        </div>

        <div className="flex max-w-[640px] flex-col gap-2 p-4 text-sm leading-5 md:gap-4 md:p-0 md:text-base md:leading-6">
          <p>{t('p_6')}</p>
          <p>{t('p_7')}</p>
          <p>{t('p_8')}</p>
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

export default Content1
