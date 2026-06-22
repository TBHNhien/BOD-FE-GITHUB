'use client'

import React from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { useLocale, useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'

const Content9 = () => {
  const { isAppWebView } = useAppWebView()
  const router = useRouter()
  const searchParams = useSearchParams()
  const locale = useLocale()
  const currentQuery = searchParams.toString()
  const t = useTranslations('blogs_news.blog_10')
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
      <h1 className="sr-only">{t('sr_only')}</h1>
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
          src={appImages.banenr9blog}
          alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 1'}
          fill
          priority
        />
      </div>

      <div className="mx-auto flex w-full flex-col gap-2 px-4 py-4 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:p-8 md:px-0 md:text-base md:leading-6">
        <p className="font-normal text-[#0A0A0A]">{t('p_1')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('p_2')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('p_3')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('p_4')}</p>
      </div>

      <div className="relative aspect-[48/25] w-full overflow-hidden p-4 md:py-4">
        <Image
          src={appImages.blog9Container1}
          alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 2'}
          fill
          priority
        />
      </div>

      <div className="mx-auto flex w-full max-w-[1000px] flex-col gap-2 px-4 pt-4 text-center md:pt-8">
        <h2 className="flex flex-col text-2xl leading-8 md:text-[60px] md:leading-[80px]">
          <span className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga uppercase text-transparent">
            {t('section_1.num')}
          </span>

          <span className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga uppercase text-transparent">
            {t('section_1.title')}
          </span>
        </h2>
      </div>

      <div className="mx-auto flex w-full flex-col gap-2 p-4 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:px-0 md:py-8 md:text-base md:leading-6">
        <p className="font-normal text-[#0A0A0A]">{t('section_1.p_5')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('section_1.p_6')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('section_1.p_7')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('section_1.p_8')}</p>
      </div>

      <div className="relative aspect-[72/37] w-full overflow-hidden">
        <Image
          src={appImages.blog9Container2}
          alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 3'}
          fill
        />
      </div>

      <div className="flex w-full flex-col gap-2 px-4 pt-4 text-center md:pt-8">
        <h2 className="flex flex-col items-center text-2xl leading-8 md:text-[60px] md:leading-[80px]">
          <span className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga uppercase text-transparent">
            {t('section_2.num')}
          </span>

          <span className="max-w-[1160px] bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga uppercase text-transparent">
            {t('section_2.title')}
          </span>
        </h2>
      </div>

      <div className="mx-auto flex w-full flex-col gap-2 p-4 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:px-0 md:py-8 md:text-base md:leading-6">
        <p className="font-normal text-[#0A0A0A]">{t('section_2.p_9')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('section_2.p_10')}</p>
      </div>

      <div className="mx-auto flex flex-col items-center  md:relative lg:flex-row lg:items-stretch lg:justify-between">
        <div className="md:pointer-events-none md:absolute md:left-0 md:top-0 md:z-20 md:h-[80px] md:w-full md:bg-gradient-to-b md:from-white md:to-transparent" />
        <div className="relative w-full max-w-[536px] overflow-hidden lg:flex-1">
          <Image
            src={appImages.blog9Container3}
            alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 4'}
            width={536}
            height={400}
            sizes="(max-width: 536px) 100vw, 536px"
          />
        </div>

        <div
          className="relative m-4 max-w-[330px] overflow-hidden rounded-t-[32px] 
             bg-[linear-gradient(180deg,#5ECC51_0%,#D2FFDE_100%)] lg:flex-1"
        >
          <div
            className="flex h-full w-full flex-col justify-center rounded-[inherit] bg-[linear-gradient(179.98deg,#75E579_0%,rgba(225,249,255,0.2)_50%)] p-6
               text-center"
          >
            <p className="bg-gradient-to-t from-[#295D17] to-[#0E761E] bg-clip-text text-base font-semibold italic leading-relaxed text-transparent lg:text-lg">
              {t('highlight_quote1')}{' '}
              <span className="font-extrabold">{t('highlight_quote2')}</span>{' '}
              {t('highlight_quote3')}
            </p>
            <p className="mt-4 bg-gradient-to-t from-[#295D17] to-[#15992A] bg-clip-text text-base font-bold tracking-wider text-transparent md:text-lg">
              {t('author')}
            </p>
          </div>
        </div>

        <div className="relative w-full max-w-[536px] overflow-hidden lg:flex-1">
          <Image
            src={appImages.blog9Container4}
            alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 5'}
            width={536}
            height={400}
            sizes="(max-width: 536px) 100vw, 536px"
          />
        </div>
        <div className="md:pointer-events-none md:absolute md:bottom-0 md:left-0 md:z-20 md:h-[80px] md:w-full md:bg-gradient-to-t md:from-white md:to-transparent" />
      </div>

      <div className="mx-auto flex w-full flex-col gap-2 p-4 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:px-0 md:py-8 md:text-base md:leading-6">
        <p className="font-normal text-[#0A0A0A]">{t('p_11')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('p_12')}</p>
      </div>

      <div className="mx-auto flex w-full max-w-[700px] flex-col gap-2 p-4 text-center md:pb-8">
        <h2 className="flex flex-col  text-2xl leading-8 md:text-[60px] md:leading-[80px]">
          <span className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga uppercase text-transparent">
            {t('section_3.num')}
          </span>

          <span className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga uppercase text-transparent">
            {t('section_3.title')}
          </span>
        </h2>
      </div>

      <div className="flex w-full flex-col gap-4">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 lg:flex-row lg:items-stretch">
          <div className="relative w-full max-w-[675px] overflow-hidden lg:flex-1">
            <Image
              src={appImages.blog9Container5}
              alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 6'}
              width={675}
              height={520}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex w-full flex-col gap-4 lg:flex-1">
            <div className="flex flex-col justify-center p-6 text-justify lg:flex-1">
              <p className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-avo text-[40px] font-bold leading-[55px] text-transparent md:text-[100px]">
                &ldquo;
              </p>
              <p className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-avo text-base uppercase leading-6 text-transparent md:text-[23px] md:leading-9">
                {t('section_3.quote_3')}
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:flex-row">
              <div className="relative flex-1 overflow-hidden px-4 lg:px-0">
                <Image
                  src={appImages.blog9Container6}
                  alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 7'}
                  width={370}
                  height={277}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative flex-1 overflow-hidden px-4 lg:px-0">
                <Image
                  src={appImages.blog9Container7}
                  alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 8'}
                  width={370}
                  height={277}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-4 lg:flex-row">
          <div className="relative w-full max-w-[472px] overflow-hidden px-4 lg:flex-1 lg:px-0">
            <Image
              src={appImages.blog9Container8}
              alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 9'}
              width={472}
              height={354}
            />
          </div>

          <div className="relative w-full max-w-[472px] overflow-hidden px-4 lg:flex-1 lg:px-0">
            <Image
              src={appImages.blog9Container9}
              alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 10'}
              width={472}
              height={354}
            />
          </div>

          <div className="relative w-full max-w-[472px] px-4 lg:flex-1 lg:px-0">
            <div className="relative mt-[-70px] lg:mt-[-100px]">
              <Image
                src={appImages.blog9Container10}
                alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 11'}
                width={472}
                height={462}
                className="w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full flex-col gap-2 p-4 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:px-0 md:py-8 md:text-base md:leading-6">
        <p className="font-normal text-[#0A0A0A]">{t('section_3.p_13')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('section_3.p_14')}</p>
        <p className="font-normal text-[#0A0A0A]">{t('section_3.p_15')}</p>
      </div>

      <div className="relative aspect-[120/67] w-full overflow-hidden">
        <Image
          src={appImages.blog9Container11}
          alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 12'}
          fill
        />
      </div>

      <div className="mx-auto flex w-full flex-col gap-2 p-4 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:px-0 md:py-8 md:text-base md:leading-6">
        <h3 className="font-normal text-[#0A0A0A]">{t('section_3.h3_sub')}</h3>
        <p className="font-normal text-[#0A0A0A]">{t('section_3.p_16')}</p>
      </div>

      <div className="mx-auto flex w-full flex-col gap-3 px-4 pb-4 text-center md:w-[1160px] md:px-0 md:pb-8">
        <p className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga text-base font-normal leading-6 text-transparent md:text-[40px] md:leading-[56px]">
          {t('section_3.p_footer')}
        </p>
      </div>

      <div className="relative aspect-[144/95] w-full overflow-hidden">
        <Image
          src={appImages.blog9Container12}
          alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 13'}
          fill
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

export default Content9
