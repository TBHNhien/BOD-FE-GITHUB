'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content67 = () => {
  const t = useTranslations('blogs_nutrition.blog_67')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 67)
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
                {tMonths('m10')} 15, 2025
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
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_1', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t.rich('h3_1', { bold: (chunks) => <strong>{chunks}</strong> })}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_2', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t.rich('h3_2', { bold: (chunks) => <strong>{chunks}</strong> })}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_3', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t.rich('h3_3', { bold: (chunks) => <strong>{chunks}</strong> })}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_4', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t.rich('h3_4', { bold: (chunks) => <strong>{chunks}</strong> })}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_5', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t.rich('h3_5', { bold: (chunks) => <strong>{chunks}</strong> })}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_6', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t.rich('h3_6', { bold: (chunks) => <strong>{chunks}</strong> })}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_7', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri1Container62}
              alt="Ăn Trứng Có Thể Hỗ Trợ Điều Trị Và Phòng Ngừa Những Bệnh Gì? - Hình 1"
              width={576}
              height={324}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <p className="whitespace-pre-line text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_8', {
                bold: (chunks) => <strong>{chunks}</strong>,
                br: () => <br />,
              })}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content67
