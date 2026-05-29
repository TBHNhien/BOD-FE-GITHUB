'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content86 = () => {
  const t = useTranslations('blogs_nutrition.blog_86')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 86)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container62.src}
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
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_1', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">{t('h3_1')}</h3>
              <p className="text-sm md:text-base">{t('p_2')}</p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">{t('h3_2')}</h3>
              <p className="text-sm md:text-base">{t('p_3')}</p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">{t('h3_3')}</h3>
              <p className="text-sm md:text-base">{t('p_4')}</p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">{t('h3_4')}</h3>
              <p className="text-sm md:text-base">{t('p_5')}</p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">{t('h3_5')}</h3>
              <p className="text-sm md:text-base">{t('p_6')}</p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">{t('h3_6')}</h3>
              <p className="text-sm md:text-base">{t('p_7')}</p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">{t('h3_7')}</h3>
              <p className="text-sm md:text-base">{t('p_8')}</p>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-orange-100 p-4 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-[#EB5E25]">{t('h3_8')}</h3>
              <p className="text-sm md:text-base">{t('p_9')}</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Image
              src={appImages.nutri1Container62}
              alt="Sản phẩm trứng gà Pinky Egg dinh dưỡng"
              width={600}
              height={400}
              className="rounded-lg"
            />
            <p className="text-xs italic text-gray-500">{t('p_10')}</p>
          </div>

          <div className="rounded-lg bg-orange-50 p-6 text-center">
            <p className="text-base font-bold text-[#EB5E25] md:text-xl">{t('p_11')}</p>
            <div className="mt-4 flex justify-center gap-2 text-sm text-gray-400">
              <span>#dinhduong</span>
              <span>#loiich</span>
              <span>#trungga</span>
              <span>#pinkyegg</span>
            </div>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content86
