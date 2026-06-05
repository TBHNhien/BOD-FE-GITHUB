'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content98 = () => {
  const t = useTranslations('blogs_nutrition.blog_98')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 98)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container98.src}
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
                {tMonths('m6')} 5, 2026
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
          <div className="flex flex-col gap-2 md:gap-4">
            {/* Intro */}
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_1')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_2')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_3')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Section 1 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_1')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_4')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_5')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container98}
                alt="8 Điều Thú Vị Về Quả Trứng - Hình 1"
                width={576}
                height={383}
                className="rounded-lg"
                priority
                sizes="576px"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_6')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_7')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Section 2 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_2')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_8')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_9')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_10')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Section 3 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_3')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_11')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_12')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_13')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Section 4 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_4')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_14')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_15')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container98}
                alt="8 Điều Thú Vị Về Quả Trứng - Hình 2"
                width={576}
                height={383}
                className="rounded-lg"
                sizes="576px"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_16')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Section 5 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_5')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_17')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_18')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_19')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_20')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Section 6 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_6')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_21')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_22')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_23')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Section 7 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_7')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_24')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_25')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_26')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Section 8 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_8')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_27')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_28')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_29')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container98}
                alt="8 Điều Thú Vị Về Quả Trứng - Hình 3"
                width={576}
                height={323}
                className="rounded-lg"
                sizes="576px"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Section 9 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_9')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_30')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_31')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_32')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Conclusion */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_10')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_33')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_34')}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('references_title')}
            </h3>
            <ul className="ml-2 flex list-inside list-disc flex-col gap-1 text-sm italic leading-5 text-[#737373] md:text-base md:leading-6">
              <li>
                <a
                  href="https://extension.unl.edu/statewide/lincolnmcpherson/egg-floats-still-fresh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0066cc] underline hover:text-blue-800"
                >
                  {t('ref_1')}
                </a>
              </li>
              <li>
                <a
                  href="https://www.sciencedirect.com/topics/agricultural-and-biological-sciences/egg-yolk-color"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0066cc] underline hover:text-blue-800"
                >
                  {t('ref_2')}
                </a>
              </li>
              <li>
                <a
                  href="https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/eggs/shell-eggs-farm-table"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0066cc] underline hover:text-blue-800"
                >
                  {t('ref_3')}
                </a>
              </li>
              <li>
                <a
                  href="https://food.unl.edu/how-avoid-green-ring-hard-boiled-egg-yolks/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0066cc] underline hover:text-blue-800"
                >
                  {t('ref_4')}
                </a>
              </li>
              <li>
                <a
                  href="https://www.epicurious.com/expert-advice/how-to-tell-if-an-egg-is-bad-or-good"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0066cc] underline hover:text-blue-800"
                >
                  {t('ref_5')}
                </a>
              </li>
              <li>
                <a
                  href="https://www.ams.usda.gov/publications/qa-shell-eggs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0066cc] underline hover:text-blue-800"
                >
                  {t('ref_6')}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content98
