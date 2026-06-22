'use client'

import React from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { useLocale, useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'

const Content3 = () => {
  const { isAppWebView } = useAppWebView()
  const router = useRouter()
  const searchParams = useSearchParams()
  const locale = useLocale()
  const currentQuery = searchParams.toString()
  const t = useTranslations('blogs_news.blog_4')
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
      <div className="relative hidden aspect-[16/9] w-full overflow-hidden lg:block">
        <Image
          src={appImages.blog3Banner}
          alt={'Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 1'}
          fill
          priority
        />
      </div>
      <div className="relative block aspect-[375/250] w-full overflow-hidden lg:hidden">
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
          src={appImages.blog3BannerMobi}
          alt={'Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 2'}
          fill
          priority
        />
      </div>

      <div className="flex flex-col gap-4 lg:gap-6">
        <div className="mx-auto flex w-full flex-col gap-2 px-4 py-4 text-justify lg:w-[640px] lg:gap-4 lg:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
            {t('p_1')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
            {t('p_2')}
          </p>
        </div>

        {/* content 1 done */}
        <div className="relative w-full overflow-hidden">
          <div className="absolute bottom-20 left-0 right-0 z-0">
            <Image src={appImages.blog3backgoud} alt="Background" />
          </div>

          <div className="relative z-10">
            {/* content 1.1 */}
            <h2 className="relative mb-4 flex w-full flex-col items-center justify-center gap-2 overflow-hidden md:gap-4 lg:mb-6">
              <div className="flex h-[53px] w-[53px] items-center justify-center rounded-full bg-gradient-to-b from-[#F7ED8B] to-[#DCD686] shadow-inner">
                <span className="block translate-y-[1px] transform font-oleoScript text-2xl font-bold leading-none text-[#431407] lg:text-[30px]">
                  01
                </span>
              </div>
              <span className="w-[230px] text-center font-phudu text-2xl font-bold leading-10 tracking-normal text-[#0D9488] lg:w-[760px] lg:text-4xl lg:leading-10">
                {t('section_1.title')}
              </span>
            </h2>

            {/* content 1.2 */}
            <div className="mx-auto flex w-full flex-col gap-2 px-4 text-justify md:gap-4 lg:mb-10 lg:w-[640px] lg:px-0">
              <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
                {t('section_1.p_3')}
              </p>
              <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
                {t('section_1.p_4')}
              </p>
            </div>

            <div className="mx-auto flex w-full max-w-[940px] pb-4 pt-10">
              <div
                className="relative flex flex-row items-center lg:rounded-[20px]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(250, 248, 190, 0.5) 0%, #F9E459 100%)',
                  boxShadow: '7px 6px 3.4px 0px #00000040',
                }}
              >
                <div className="relative h-[120px] w-[35%] shrink-0 lg:h-[290px] lg:w-[300px]">
                  <div className="absolute bottom-0 left-0 h-[118%] w-full">
                    <Image
                      src={appImages.blog3Container1}
                      alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 3"
                      fill
                      className="object-contain object-bottom"
                      sizes="(max-width: 768px) 35vw, 300px"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-[6px] pr-4 md:gap-2 lg:pr-10">
                  <h3 className="text-[10px] font-bold leading-tight text-[#0A0A0A] lg:mb-2 lg:text-[36px] lg:leading-[48px]">
                    {t('section_1.author')}
                  </h3>
                  <p className="text-justify text-[9px] leading-[13px] text-[#0A0A0A] lg:text-[20px] lg:leading-8">
                    {t('section_1.quote')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* content 2 */}
        <h2 className="relative flex w-full flex-col items-center justify-center gap-2 overflow-hidden md:gap-4">
          <div className="flex h-[53px] w-[53px] items-center justify-center rounded-full bg-gradient-to-b from-[#F7ED8B] to-[#DCD686] shadow-inner">
            <span className="block translate-y-[1px] transform font-oleoScript text-2xl font-bold leading-none text-[#431407] lg:text-[30px]">
              02
            </span>
          </div>
          <span className="w-[300px] px-1 text-center font-phudu text-2xl font-bold leading-10 tracking-normal text-[#0D9488] lg:w-[760px] lg:text-4xl lg:leading-10">
            {t('section_2.question')}
          </span>
        </h2>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify lg:w-[640px] lg:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
            {t('section_2.answer')}
          </p>
        </div>

        {/* ------------------ */}
        <div className="mx-auto mt-14 max-w-[1100px] px-2 lg:px-0">
          <div className="relative z-10 -mt-10 p-6 shadow-xl lg:-mt-8 lg:p-10">
            <div className="absolute -top-[23px] left-1/2 z-20 h-[47px] w-[64px] -translate-x-1/2">
              <Image
                src={appImages.blog3paper}
                alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 4"
                width={64}
                height={47}
              />
            </div>
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src={appImages.blog3bgcontent}
                alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 5"
                fill
                className="hidden sm:block"
              />
              <Image
                src={appImages.blog3bgcontent1}
                alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 6"
                fill
                className="block sm:hidden"
              />
            </div>

            {/* Văn bản bên trong */}
            <div className="relative z-10 text-center">
              <p className="text-xl font-bold leading-7 text-[#0A0A0A] lg:text-[30px] lg:leading-[36px]">
                {t('section_2.highlight_box')}
              </p>
            </div>
          </div>
        </div>

        <div className="flex w-full justify-center">
          <div className="relative isolate overflow-hidden rounded-[5px]">
            <Image
              src={appImages.blog3Container2}
              alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 7"
              className="h-auto"
              width={1024}
              height={780}
            />
          </div>
        </div>

        {/* content 3 */}
        <h2 className="elative flex w-full flex-col items-center justify-center gap-2 overflow-hidden md:gap-4">
          <div className="flex h-[53px] w-[53px] items-center justify-center rounded-full bg-gradient-to-b from-[#F7ED8B] to-[#DCD686] shadow-inner">
            <span className="block translate-y-[1px] transform font-oleoScript text-2xl font-bold leading-none text-[#431407] lg:text-[30px]">
              03
            </span>
          </div>
          <span className="px-1 text-center font-phudu text-2xl font-bold leading-10 tracking-normal text-[#0D9488] lg:w-[760px] lg:text-4xl lg:leading-10">
            {t('section_3.question')}
          </span>
        </h2>

        <div className="mx-auto flex w-full flex-col gap-2 px-4 text-justify md:gap-4 lg:w-[640px] lg:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
            {t('section_3.p_5')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
            {t('section_3.p_6')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
            {t('section_3.p_7')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
            {t('section_3.p_8')}
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:gap-0">
          {/* image 3 */}
          <div className="flex w-full justify-center">
            <div className="relative isolate overflow-hidden rounded-[5px]">
              <Image
                src={appImages.bannr14}
                alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 8"
                className="h-auto"
                width={715}
                height={555}
              />
            </div>
          </div>

          {/* ====================== */}

          <div className="mx-auto flex w-full ">
            <div
              className="relative w-full items-end justify-center lg:flex lg:flex-row lg:rounded-t-[80px]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255, 251, 251, 0.88) 0%, #F2E284 100%)',
                overflow: 'visible',
              }}
            >
              <div className="relative z-10 flex max-w-[780px] flex-col justify-center p-4 pb-28 lg:flex-1 lg:py-10 lg:pl-24 lg:pr-0">
                {/* 1: Xu hướng */}
                <div className="mb-4 flex flex-col items-center">
                  <h3 className="mb-2 w-[300px] text-center text-2xl font-bold leading-8 text-[#0A0A0A] lg:w-[700px] lg:text-4xl lg:leading-10">
                    <span className="text-[#DC2626]">
                      {t('section_4.trend_title1')}
                    </span>{' '}
                    {t('section_4.trend_title2')}
                  </h3>
                  <p className="mt-1 text-justify text-sm leading-5 text-[#0A0A0A] lg:mt-2 lg:text-base lg:leading-6">
                    {t('section_4.trend_p1')}
                  </p>
                  <p className="mt-1 text-justify text-sm leading-5 text-[#0A0A0A] lg:mt-2 lg:text-base lg:leading-6">
                    {t('section_4.trend_p2')}
                  </p>
                </div>

                <div className="mb-4 flex flex-col items-center lg:mb-0">
                  <h3 className="mb-2 w-[300px] text-center text-2xl font-bold leading-8 text-[#0A0A0A] md:w-[700px] lg:text-4xl lg:leading-10">
                    <span className="text-[#DC2626]">
                      {t('section_4.trend_title3')}
                    </span>{' '}
                    {t('section_4.trend_title4')}
                  </h3>
                  <p className="mt-1 text-justify text-sm leading-5 text-[#0A0A0A] lg:mt-2 lg:text-base lg:leading-6">
                    {t('section_4.direction_p')}
                  </p>
                </div>

                <p className="relative z-20 ml-10 mt-4 w-full text-[16px] leading-6 text-[#0A0A0A] lg:text-right">
                  {t('section_4.thank_you')}
                </p>
              </div>

              <div
                className="absolute bottom-0 right-0 z-0 h-[150px] w-[40%] max-w-[560px] flex-none
              overflow-visible lg:relative lg:h-[290px] lg:shrink-0"
              >
                <div className="absolute bottom-0 left-0 h-[100%] w-full lg:h-[200%]">
                  <Image
                    src={appImages.blog3Container3}
                    alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 9"
                    fill
                    className="object-contain object-bottom"
                    sizes="(max-width: 768px) 40vw, 559px"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ====================== */}
        </div>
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

export default Content3
