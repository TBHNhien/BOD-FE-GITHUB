'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockData } from '../data'

const Content20 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_news.blog_21')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 20)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.bannr20i.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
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

        <div className="flex flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="flex flex-col gap-4 text-justify">
            <p className="text-base font-bold leading-6 text-[#0A0A0A] md:text-lg md:leading-7">
              {t('p_1')}
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_2')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_3')}
            </p>
          </div>

          <div>
            <Image
              src={appImages.bannr201}
              alt="Mebi Farm feed mill groundbreaking"
              className="rounded-[8px] object-cover"
            />
          </div>

          <div className="rounded-[8px] bg-[#FFF8F5] p-4">
            <div className="mx-auto">
              <h3 className="mb-4 text-center text-xs font-bold uppercase leading-4 text-[#EB5E25] md:text-lg md:leading-7">
                {t('section_title')}
              </h3>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                <div className="flex flex-col items-center justify-center gap-[2px] rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 md:gap-1">
                  <span className="text-center text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
                    {t('stat_1_val')}
                  </span>
                  <p className="text-center text-xs leading-4 text-[#0A0A0A] md:text-sm md:leading-5">
                    {t('stat_1_lbl')}
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-[2px] rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 md:gap-1">
                  <span className="text-center text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
                    {t('stat_2_val')}
                  </span>
                  <p className="text-center text-xs text-[#0A0A0A] md:text-sm md:leading-5">
                    {t('stat_2_lbl')}
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-[2px] rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 md:gap-1">
                  <span className="text-center text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
                    {t('stat_3_val')}
                  </span>
                  <p className="text-center text-xs text-[#0A0A0A] md:text-sm md:leading-5">
                    {t('stat_3_lbl')}
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-[2px] rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 md:gap-1">
                  <span className="text-center text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
                    {t('stat_4_val')}
                  </span>
                  <p className="text-center text-xs text-[#0A0A0A] md:text-sm md:leading-5">
                    {t('stat_4_lbl')}
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-[2px] rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 md:gap-1">
                  <span className="text-center text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
                    {t('stat_5_val')}
                  </span>
                  <p className="text-center text-xs text-[#0A0A0A] md:text-sm md:leading-5">
                    {t('stat_5_lbl')}
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-[2px] rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 md:gap-1">
                  <span className="text-center text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
                    {t('stat_6_val')}
                  </span>
                  <p className="text-center text-xs text-[#4A4A4A] md:text-sm md:leading-5">
                    {t('stat_6_lbl')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-l-2 border-[#EB5E25] p-4 md:border-l-4 md:p-0 md:pl-6">
            <p className="text-justify text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
              {t('quote')}
            </p>
          </div>

          <div>
            <Image
              src={appImages.bannr202}
              alt="Mebi Farm feed formulation"
              className="rounded-[8px] object-cover"
            />
          </div>

          <div className="flex gap-3">
            <Image
              src={appImages.iconHoac}
              alt="quote icon"
              width={16}
              height={16}
              className="h-[16px] w-[16px] flex-shrink-0"
            />
            <div className="gap-2 md:gap-4">
              <p className="text-sm font-normal leading-5 md:text-base md:leading-6">
                {t('p_4')}
              </p>
              <p className="mt-2 text-sm font-normal italic leading-5 md:mt-4 md:text-base md:leading-6">
                {t('quote_author')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content20
