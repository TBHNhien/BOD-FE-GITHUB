'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content53 = () => {
  const t = useTranslations('blogs_nutrition.blog_53')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 53)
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
        {/* Header Section */}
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
                {tMonths('m12')} 20, 2025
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

        {/* Content Section */}
        <div className="flex flex-col gap-4 p-4 text-justify md:gap-8 md:p-8">
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_1', { bold: (chunks) => <strong>{chunks}</strong> })}</p>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_2', { bold: (chunks) => <strong>{chunks}</strong> })}</p>

            <div className="flex flex-col items-center gap-2">
              <div className="flex w-full justify-center overflow-hidden rounded-lg">
                <Image
                  src={appImages.nutri3Container32}
                  alt="Trứng gà – Thực phẩm vàng cho thị lực - Hình 1"
                  width={576}
                  height={324}
                />
              </div>
              <span className="text-xs italic text-[#737373] md:text-sm">{t('caption_1')}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_1')}</h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_3')}</p>

            <ul className="list-outside list-disc pl-5 text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_1')}</li>
              <li>{t('li_2')}</li>
              <li>{t('li_3')}</li>
            </ul>

            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">{t('p_4')}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_2')}</h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_5')}</p>

            <ul className="list-outside list-disc pl-5 text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_4', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_5', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_6', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_7', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_6')}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_3')}</h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_7')}</p>

            <ul className="list-outside list-disc pl-5 text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_8')}</li>
              <li>{t('li_9')}</li>
              <li>{t('li_10')}</li>
              <li>{t('li_11')}</li>
            </ul>

            <div className="flex flex-col items-center gap-2">
              <div className="flex w-full justify-center overflow-hidden rounded-lg">
                <Image
                  src={appImages.nutri4Container35}
                  alt="Trứng gà – Thực phẩm vàng cho thị lực - Hình 2"
                  width={576}
                  height={324}
                />
              </div>
              <span className="text-xs italic text-[#737373] md:text-sm">{t('caption_2')}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_4')}</h2>

            <ul className="list-outside list-disc pl-5 text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_12', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_13', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_14', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_15', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_16', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
            </ul>

            <div className="flex flex-col items-center gap-2">
              <div className="flex w-full justify-center overflow-hidden rounded-lg">
                <Image
                  src={appImages.nutri3Container35}
                  alt="Trứng gà – Thực phẩm vàng cho thị lực - Hình 3"
                  width={576}
                  height={324}
                />
              </div>
              <span className="text-xs italic text-[#737373] md:text-sm">{t('caption_3')}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_8', { bold: (chunks) => <strong>{chunks}</strong> })}</p>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_9', { bold: (chunks) => <strong>{chunks}</strong> })}</p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content53
