'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content56 = () => {
  const t = useTranslations('blogs_nutrition.blog_56')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 56)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container56.src}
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
                {tMonths('m12')} 30, 2025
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
          {/* Intro */}
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_1')}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Lợi ích */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_1')}</h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_2')}</p>

            {/* Buổi sáng */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_1')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_3')}</p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container56}
                alt="Nên Ăn Trứng Vào Lúc Nào - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Buổi tối */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_2')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_4')}</p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container56}
                alt="Nên Ăn Trứng Vào Lúc Nào - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Ăn bao nhiêu */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_3')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_5')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_1', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
              <li>{t.rich('li_2', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
              <li>{t.rich('li_3', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
              <li>{t.rich('li_4', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
            </ul>

            {/* Lưu ý */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_4')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_6')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_5', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
              <li>{t.rich('li_6', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
              <li>{t.rich('li_7', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
            </ul>

            {/* Kết luận */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_2')}</h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_7', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content56
