'use client'

import React from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { useLocale, useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'

const Content7 = () => {
  const { isAppWebView } = useAppWebView()
  const router = useRouter()
  const searchParams = useSearchParams()
  const locale = useLocale()
  const currentQuery = searchParams.toString()
  const t = useTranslations('blogs_news.blog_8')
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
          src={appImages.blog7Banner}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 1"
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="relative aspect-[180/136] w-full overflow-hidden">
        <Image
          src={appImages.blog7Container1}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 2"
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div className="p-4 md:px-0 md:py-6">
        <div className="mx-auto flex w-full flex-col gap-2 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:text-base md:leading-6">
          <p className="font-normal text-[#0A0A0A]">{t('p_1')}</p>
          <p className="font-normal text-[#0A0A0A]">{t('p_2')}</p>
          <p className="font-normal text-[#0A0A0A]">{t('p_3')}</p>
        </div>

        <div className="mx-auto flex w-full flex-col gap-2 text-center">
          <div className="flex flex-col">
            <p className="inline-block bg-[linear-gradient(to_top,#FFFFFF_0%,#FE7B2A_40%,#EF4444_60%)] bg-clip-text font-avo text-[30px] font-bold  uppercase text-transparent md:text-[60px]">
              {t('section_1.num')}
            </p>
            <p className="font-avo text-2xl font-normal uppercase leading-7  text-[#028037] md:text-[36px] md:leading-[60px]">
              {t('section_1.title_green')}
            </p>
            <p className="font-avo text-2xl font-normal uppercase leading-7 text-[#EF4444] md:text-[36px] md:leading-[60px]">
              {t('section_1.title_red')}
            </p>
          </div>
        </div>
      </div>
      <div className="relative aspect-[36/25] w-full overflow-hidden">
        <Image
          src={appImages.blog7Container2}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 3"
          fill
          sizes="100vw"
        />
      </div>

      <div className="mx-auto flex w-full flex-col gap-2 px-4 py-4 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:px-0 md:py-8 md:text-base md:leading-6">
        <p className="font-normal text-[#0A0A0A]">{t('section_1.p_4')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('section_1.p_5')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('section_1.p_6')}</p>
      </div>

      <div className="relative aspect-[36/17] w-full overflow-hidden">
        <Image
          src={appImages.blog7Container3}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 4"
          fill
          sizes="100vw"
        />
      </div>

      <div className="flex flex-col gap-4 p-4 md:gap-8 md:px-0 md:pb-8">
        <div className="mx-auto flex w-full flex-col gap-2 text-center">
          <div className="flex flex-col">
            <p className="inline-block bg-[linear-gradient(to_top,#FFFFFF_0%,#FE7B2A_40%,#EF4444_60%)] bg-clip-text font-avo text-[30px] font-bold  uppercase text-transparent md:text-[60px]">
              {t('section_2.num')}
            </p>
            <p className="font-avo text-2xl font-normal uppercase leading-7  text-[#028037] md:text-[36px] md:leading-[60px]">
              {t('section_2.title_green')}
            </p>
            <p className="font-avo text-2xl font-normal uppercase leading-7  text-[#EF4444] md:text-[36px] md:leading-[60px]">
              {t('section_2.title_red')}
            </p>
          </div>
        </div>

        <div className="mx-auto flex w-full flex-col gap-2 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:text-base md:leading-6">
          <p className="font-normal text-[#0A0A0A]">{t('section_2.p_7')}</p>
          <p className="font-normal text-[#0A0A0A]">{t('section_2.p_8')}</p>
          <p className="font-normal text-[#0A0A0A]">{t('section_2.p_9')}</p>
          <p className="font-normal text-[#0A0A0A]">{t('section_2.p_10')}</p>
        </div>
      </div>

      <div className="relative aspect-[120/67] w-full overflow-hidden">
        <Image
          src={appImages.blog7Container4}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 5"
          fill
          sizes="100vw"
        />
      </div>
      <div className="mx-auto flex w-full flex-col gap-2 p-4 text-center md:px-0 md:pb-8">
        <div className="flex flex-col">
          <p className="inline-block bg-[linear-gradient(to_top,#FFFFFF_0%,#FE7B2A_40%,#EF4444_60%)] bg-clip-text font-avo text-[30px] font-bold  uppercase text-transparent md:text-[60px]">
            {t('section_3.num')}
          </p>
          <p className="font-avo text-2xl font-normal uppercase leading-7 text-[#028037] md:text-[36px] md:leading-[60px]">
            {t('section_3.title_green')}
          </p>
          <p className="font-avo text-2xl font-normal uppercase leading-7 text-[#EF4444] md:text-[36px] md:leading-[60px]">
            {t('section_3.title_red')}
          </p>
        </div>
      </div>
      <div className="relative aspect-[2/1] w-full overflow-hidden">
        <Image
          src={appImages.blog7Container5}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 6"
          fill
          sizes="100vw"
        />
      </div>

      <div className="mx-auto flex w-full flex-col gap-2 px-4 py-4 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:px-0 md:py-8 md:text-base md:leading-6">
        <p className="font-normal text-[#0A0A0A]">{t('section_3.p_11')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('section_3.p_12')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('section_3.p_13')}</p>
      </div>

      <div className="relative aspect-[180/133] w-full overflow-hidden bg-gradient-to-t from-white to-red-600">
        <Image
          src={appImages.blog7Container6}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 7"
          fill
          sizes="100vw"
        />
      </div>

      <div className="mx-auto flex w-full flex-col gap-2 px-4 py-4 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:px-0 md:py-8 md:text-base md:leading-6">
        <p className="font-normal text-[#0A0A0A]">{t('section_3.p_14')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('section_3.p_15')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('section_3.p_16')}</p>
      </div>

      <div className="mx-auto flex w-full flex-col gap-4 px-4 py-4 text-center md:w-[1220px] md:px-0 md:py-8">
        <p
          className="bg-clip-text font-avo text-base font-normal uppercase leading-6 text-transparent md:text-[36px] md:leading-[45px]"
          style={{
            backgroundImage:
              'linear-gradient(180deg, #EF4444 26.33%, #FE7B2A 98.87%)',
          }}
        >
          {t('footer_quote')}
        </p>
      </div>

      <div className="relative aspect-[16/7] w-full overflow-hidden">
        <Image
          src={appImages.blog7Container7}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 8"
          fill
          sizes="100vw"
        />
      </div>

      <Button
        className="shadow-xs m-4 flex w-[225px] gap-2 rounded-[8px] bg-[#F5F5F5] px-2 py-4 hover:bg-[#F5F5F5] md:hidden"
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

export default Content7
