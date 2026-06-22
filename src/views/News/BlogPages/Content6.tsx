'use client'

import React from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { useLocale, useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'

const Content6 = () => {
  const t = useTranslations('blogs_news.blog_7')
  const back = useTranslations('common')

  const textPinky = [
    {
      id: 1,
      icons: appImages.iconEggblog,
      title: t('features.item_1.title'),
      description: t('features.item_1.description'),
    },
    {
      id: 2,
      icons: appImages.iconChartblog,
      title: t('features.item_2.title'),
      description: t('features.item_2.description'),
    },
    {
      id: 3,
      icons: appImages.iconShieldblog,
      title: t('features.item_3.title'),
      description: t('features.item_3.description'),
    },
    {
      id: 4,
      icons: appImages.iconHourglassblog,
      title: t('features.item_4.title'),
      description: t('features.item_4.description'),
    },
  ]
  const { isAppWebView } = useAppWebView()
  const router = useRouter()
  const searchParams = useSearchParams()
  const locale = useLocale()
  const currentQuery = searchParams.toString()

  const handleBackToList = () => {
    sessionStorage.setItem('news_list_back_loading', '1')
    const listUrl = `/${locale}/news${currentQuery ? `?${currentQuery}` : ''}`
    router.push(listUrl)
  }

  return (
    <div
      className={`flex flex-col ${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'}`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden">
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
          src={appImages.blog6Banner}
          alt={'Khi pinky egg bước vào nhà bếp đẳng cấp quốc tế'}
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div className="flex flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="elative flex w-full flex-col items-center justify-center gap-4 overflow-hidden">
          <h1 className="max-w-[860px] text-center text-2xl font-extrabold leading-8 md:text-4xl md:leading-10 ">
            {t('title_michelin')}
          </h1>
        </div>

        <div className="mx-auto flex w-full flex-col gap-2 text-justify md:w-[640px] md:gap-4 md:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_1')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            <span className="font-bold">{t('p_2_bold')}</span> {t('p_2')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_3')}
          </p>
        </div>

        <div className="relative flex w-full items-center justify-center">
          <Image
            src={appImages.blog6Container1}
            alt="Pinky Egg Kitchen"
            priority
            width={795}
            height={306}
            sizes="100vw"
            className="rounded-xl shadow-[0px_16px_40px_0px_#4285F426]"
          />
        </div>

        <div className="mx-auto flex w-full flex-col gap-2 text-justify md:w-[600px] md:px-0">
          <h1 className="text-center text-2xl font-bold leading-8 text-[#0A0A0A] md:text-[30px]  md:leading-9">
            {t('heading_eval')}
          </h1>
        </div>

        <div className="flex w-full flex-col items-center justify-center">
          <div className="mx-auto grid max-w-[810px] grid-cols-1 gap-3 md:grid-cols-2">
            {textPinky.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-2 rounded-xl border border-dashed border-[#EB5E25] p-4"
              >
                <div className="text-[#EB5E25]">
                  <Image src={item.icons} alt="cart" width={20} height={20} />
                </div>
                <h4 className="text-sm font-bold leading-[20px] text-[#EB5E25]">
                  {item.title}
                </h4>
                <p className="text-xs leading-[16px] text-[#0A0A0A]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex w-full items-center justify-center overflow-hidden">
          <Image
            src={appImages.blog6Container2}
            alt={t('title_michelin')}
            priority
            width={795}
            height={335}
            sizes="100vw"
          />
        </div>
        <div className="relative flex w-full items-center justify-center overflow-hidden">
          <Image
            src={appImages.blog6Container3}
            alt={t('p_4')}
            priority
            width={928}
            height={674}
            className="hidden sm:block"
            sizes="100vw"
          />
          <Image
            src={appImages.blog6Container4}
            alt={t('p_4')}
            priority
            width={928}
            height={674}
            className="block sm:hidden"
            sizes="100vw"
          />
          <div className="from-black/80 absolute bottom-0 left-0 right-0 flex max-w-full items-end justify-center bg-gradient-to-t to-transparent p-2 sm:p-4 md:p-6 lg:p-12">
            <p className="max-w-[720px] text-xs font-medium leading-relaxed text-[#0A0A0A] md:text-2xl md:font-bold md:leading-8">
              {t('highlight_quote')}
            </p>
          </div>
        </div>

        <div className="mx-auto flex w-full flex-col gap-2 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:px-0 md:text-base md:leading-6">
          <p className="whitespace-pre-line font-normal text-[#0A0A0A]">
            {t('p_4')}
          </p>
          <p className="font-normal text-[#0A0A0A]">{t('p_5')}</p>
          <p className="font-normal text-[#0A0A0A]">{t('p_6')}</p>
          <p className="font-normal text-[#0A0A0A]">{t('p_7')}</p>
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

export default Content6
