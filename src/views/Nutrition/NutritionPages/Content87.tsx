'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content87 = () => {
  const t = useTranslations('blogs_nutrition.blog_87')
  const tMonths = useTranslations('months')
  const { isAppWebView } = useAppWebView()
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 87)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri3Container32.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            {t('title')}
          </h1>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconCalendarDays}
                alt="time"
                width={20}
                height={20}
                className="h-[14px] w-[14px] md:h-[20px] md:w-[20px]"
              />
              <span className="text-xs text-[#737373] md:text-sm">
                {tMonths('m8')} 27, 2025
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconUser}
                alt="role"
                width={20}
                height={20}
                className="h-[14px] w-[14px] md:h-[20px] md:w-[20px]"
              />
              <span className="text-xs text-[#737373] md:text-sm">Admin</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4 text-justify md:gap-8 md:p-8">
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_1')}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_2')}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_3')}</p>
          </div>

          <div className="flex flex-col gap-4 rounded-xl bg-blue-50 p-4 md:p-6">
            <h3 className="text-lg font-bold text-blue-800 md:text-xl">{t('h3_1')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_4', { bold: (chunks) => <strong>{chunks}</strong> })}</p>

            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container32}
                alt="Nghiên cứu về lợi ích của trứng"
                width={600}
                height={400}
                className="rounded-lg border-4 border-white shadow-md"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_5')}</p>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">{t('p_6')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_1', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_2', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_3', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
            </ul>

            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">{t('p_7')}</p>
          </div>

          {!isAppWebView && (
            <div className="text-xs italic text-gray-500 md:text-sm">
              <p>{t('p_8')}</p>
              <p>{t('p_9')}</p>
            </div>
          )}
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content87
