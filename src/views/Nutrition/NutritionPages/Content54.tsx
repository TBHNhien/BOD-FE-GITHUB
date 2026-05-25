'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content54 = () => {
  const t = useTranslations('blogs_nutrition.blog_54')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 54)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container54.src}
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
            {/* Phần 1 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_1')}</h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_2')}</p>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_1')}</h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_1')}</li>
              <li>{t('li_2')}</li>
              <li>{t('li_3')}</li>
              <li>{t('li_4')}</li>
            </ul>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_2')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_3', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_3')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_4')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_5')}</li>
              <li>{t('li_6')}</li>
              <li>{t('li_7')}</li>
              <li>{t('li_8')}</li>
              <li>{t('li_9')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_5', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>

            {/* Phần 2 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_2')}</h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_6')}</p>

            {/* Mẹo 1 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_4')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_7', { italic: (chunks) => <span className="italic">{chunks}</span> })}</p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container54}
                alt="Bí Quyết Chọn Trứng Gà Tươi Ngon - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 2 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_5')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_8')}</p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container54}
                alt="Bí Quyết Chọn Trứng Gà Tươi Ngon - Hình 2"
                width={385}
                height={400}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 3 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_6')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_9')}</p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container54}
                alt="Bí Quyết Chọn Trứng Gà Tươi Ngon - Hình 3"
                width={385}
                height={400}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 4 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_7')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_10')}</p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri4Container54}
                alt="Bí Quyết Chọn Trứng Gà Tươi Ngon - Hình 4"
                width={385}
                height={400}
                className="rounded-lg"
              />
            </div>

            {/* Phần 3 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_3')}</h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_11')}</p>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_8')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_12')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_10')}</li>
              <li>{t('li_11')}</li>
            </ul>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_9')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_13', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_12')}</li>
              <li>{t('li_13')}</li>
              <li>{t('li_14')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_14', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content54
