'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockData } from '../data'

const Content10 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_news.blog_11')
  const tMonths = useTranslations('months')
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 10)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog10.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
          <h1 className="text-xl font-[700] leading-7 text-[#0A0A0A] md:text-[32px] md:font-extrabold md:leading-10">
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
          <div className="flex flex-col gap-4">
            <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px] ">
              {t('p_1')}
            </p>
            <Image
              src={appImages.image3Blog10}
              alt="Mebi Farm tại sự kiện"
              className="rounded-[8px] object-cover"
            />

            <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px] ">
              {t('p_2')}
            </p>

            <Image
              src={appImages.image1Blog10}
              alt="Mebi Farm tại sự kiện"
              className="rounded-[8px] object-cover"
            />

            <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px] ">
              {t('p_3')}
            </p>

            <Image
              src={appImages.image4Blog10}
              alt="Mebi Farm tại sự kiện"
              className="rounded-[8px] object-cover"
            />

            <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px] ">
              {t('p_4')}
            </p>
          </div>

          <div>
            <Image
              src={appImages.image2Blog10}
              alt="Mebi Farm tại sự kiện"
              className="rounded-[8px] object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col gap-2 md:gap-4">
            <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
              {t('p_5')}
            </p>

            <ul className="flex flex-col">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <div className="text-sm leading-5 md:text-base md:leading-6">
                  <p className="font-bold text-[#EB5E25]">
                    {t('core_contents.item_1.label')}
                  </p>
                  <p className="leading-[24px]">
                    {t('core_contents.item_1.desc')}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <div className="text-sm leading-5 md:text-base md:leading-6">
                  <p className="font-bold text-[#EB5E25]">
                    {t('core_contents.item_2.label')}
                  </p>
                  <p className="leading-[24px]">
                    {t('core_contents.item_2.desc')}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <div className="text-sm leading-5 md:text-base md:leading-6">
                  <p className="font-bold text-[#EB5E25]">
                    {t('core_contents.item_3.label')}
                  </p>
                  <p className="leading-[24px]">
                    {t('core_contents.item_4.desc')}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <div className="text-sm leading-5 md:text-base md:leading-6">
                  <p className="font-bold text-[#EB5E25]">
                    {t('core_contents.item_4.label')}
                  </p>
                  <p className="leading-[24px]">
                    {t('core_contents.item_4.desc')}
                  </p>
                </div>
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_6')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-lg font-bold uppercase leading-7 text-[#EB5E25] md:text-2xl md:leading-8">
              {t('event_info.heading')}
            </h3>

            <ul className="flex flex-col gap-2">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <p className="text-sm font-normal leading-5 md:text-[16px] md:leading-[24px]">
                  <span className="font-bold text-[#EB5E25]">
                    {t('event_info.time_label')}
                  </span>{' '}
                  <span className="font-bold">
                    {t('event_info.time_value')}
                  </span>
                </p>
              </li>

              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <p className="text-sm font-normal leading-5 md:text-[16px] md:leading-[24px]">
                  <span className="font-bold text-[#EB5E25]">
                    {t('event_info.location_label')}{' '}
                  </span>
                  <span className="font-bold">
                    {t('event_info.location_value')}
                  </span>
                </p>
              </li>

              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <p className="text-sm font-normal leading-5 md:text-[16px] md:leading-[24px]">
                  <span className="font-bold text-[#EB5E25]">
                    {t('event_info.area_label')}{' '}
                  </span>
                  <span className="font-bold">
                    {t('event_info.area_value')}
                  </span>
                </p>
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_7')}
            </p>

            <div>
              <p className="flex justify-center text-center text-sm font-bold leading-5 text-[#EB5E25] md:text-base md:leading-6">
                {t('p_footer')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content10
