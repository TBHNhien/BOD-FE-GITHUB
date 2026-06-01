'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content84 = () => {
  const t = useTranslations('blogs_nutrition.blog_84')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 84)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container84.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        {/* Tiêu đề & Thông tin chung */}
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
                {tMonths('m9')} 17, 2025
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

            <div className="flex w-full justify-center py-2">
              <Image
                src={appImages.nutri1Container84}
                alt="9 Lợi Ích Bất Ngờ Khi Ăn Trứng Vào Buổi Sáng - Hình 1"
                width={400}
                height={400}
                className="rounded-lg shadow-md"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_1')}</h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">{t.rich('p_2', { bold: (chunks) => <span className="font-semibold">{chunks}</span>, semibold: (chunks) => <span className="font-semibold">{chunks}</span> })}</p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_2')}</h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">{t('p_3')}</p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_3')}</h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">{t('p_4')}</p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_4')}</h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">{t.rich('p_5', { bold: (chunks) => <span className="font-semibold">{chunks}</span>, semibold: (chunks) => <span className="font-semibold">{chunks}</span> })}</p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_5')}</h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">{t('p_6')}</p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_6')}</h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">{t('p_7')}</p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_7')}</h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">{t('p_8')}</p>
              <div className="flex w-full flex-col items-center gap-2 py-4">
                <Image
                  src={appImages.nutri2Container84}
                  alt="Nhân viên Mebi Farm đang thực hiện đóng gói trứng gà Pinky Egg - Hình 2"
                  width={300}
                  height={450}
                  className="rounded-lg shadow-sm"
                />
                <span className="text-xs italic text-gray-500">{t('caption_1')}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_8')}</h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">{t('p_9')}</p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_9')}</h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">{t('p_10')}</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_1')}</h2>
            <p className="text-sm font-medium leading-5 md:text-base md:leading-6">{t('p_11')}</p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content84
