'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content52 = () => {
  const t = useTranslations('blogs_nutrition.blog_52')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 52)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.imgNutrition52.src}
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
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_1', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
          </div>

          {/* Nguyên liệu & Dụng cụ */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_1')}</h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_1', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
              <li>{t.rich('li_2', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
              <li>{t('li_3')}</li>
            </ul>
          </div>

          {/* Hướng dẫn */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_2')}</h2>

            {/* Bước 1 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_1')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_2')}</p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container52}
                alt="Hướng Dẫn 5 Bước Ủ Nước Nóng Làm Trứng Gà Lacoste - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 2 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_2')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_3')}</p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container52}
                alt="Hướng Dẫn 5 Bước Ủ Nước Nóng Làm Trứng Gà Lacoste - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 3 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_3')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_4')}</p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container52}
                alt="Hướng Dẫn 5 Bước Ủ Nước Nóng Làm Trứng Gà Lacoste - Hình 3"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 4 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_4')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_5', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri4Container52}
                alt="Hướng Dẫn 5 Bước Ủ Nước Nóng Làm Trứng Gà Lacoste - Hình 4"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 5 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_5')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_6', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri5Container52}
                alt="Hướng Dẫn 5 Bước Ủ Nước Nóng Làm Trứng Gà Lacoste - Hình 5"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_7')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_4')}</li>
              <li>{t('li_5')}</li>
              <li>{t('li_6')}</li>
              <li>{t('li_7')}</li>
            </ul>

            {/* Mẹo */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_6')}</h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_8')}</li>
              <li>{t('li_9')}</li>
              <li>{t('li_10')}</li>
              <li>{t('li_11')}</li>
            </ul>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content52
