'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockData } from '../data'

const Content13 = () => {
  const t = useTranslations('blogs_news.blog_14')
  const tMonths = useTranslations('months')

  const pinkyFeatures = [
    {
      id: 1,
      icon: appImages.iconEggblog,
      title: t('features.item_1.title'),
      description: t('features.item_1.desc'),
    },
    {
      id: 2,
      icon: appImages.iconEggFried,
      title: t('features.item_2.title'),
      description: t('features.item_2.desc'),
    },
    {
      id: 3,
      icon: appImages.iconLeaf,
      title: t('features.item_3.title'),
      description: t('features.item_3.desc'),
    },
    {
      id: 4,
      icon: appImages.iconDroplets,
      title: t('features.item_4.title'),
      description: t('features.item_4.desc'),
    },
    {
      id: 5,
      icon: appImages.iconPanFrying,
      title: t('features.item_5.title'),
      description: t('features.item_5.desc'),
    },
    {
      id: 6,
      icon: appImages.iconShieldblog,
      title: t('features.item_6.title'),
      description: t('features.item_6.desc'),
    },
    {
      id: 7,
      icon: appImages.iconThermometerSun,
      title: t('features.item_7.title'),
      description: t('features.item_7.desc'),
    },
    {
      id: 8,
      icon: appImages.iconChartblog,
      title: t('features.item_8.title'),
      description: t('features.item_8.desc'),
    },
    {
      id: 9,
      icon: appImages.iconHourglassblog,
      title: t('features.item_9.title'),
      description: t('features.item_9.desc'),
    },
    {
      id: 10,
      icon: appImages.iconCrown,
      title: t('features.item_10.title'),
      description: t('features.item_10.desc'),
    },
  ]

  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 13)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.blog13Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div>
        <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
          <h1 className="text-[20px] font-extrabold leading-7 text-[#0A0A0A] md:text-[32px] md:leading-10">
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
            <div>
              <Image
                src={appImages.blog13Container}
                alt="Mebi Farm container"
                className="object-cover"
              />
            </div>

            <div className="flex flex-row items-start gap-2 md:flex-col">
              <div className="h-4 w-4 shrink-0 md:h-6 md:w-6">
                <Image
                  src={appImages.iconIgf}
                  alt="Icon Quote"
                  className="h-full w-full"
                />
              </div>

              <p className="text-sm font-bold leading-5 md:text-lg md:leading-7">
                {t('quote')}
              </p>
            </div>
          </div>

          <div className="rounded-[8px] bg-[#FFF8F5] p-4">
            <div className="mx-auto">
              <h2 className="px-4 pb-4 text-center text-lg font-bold leading-7 text-[#EB5E25] md:text-[30px] md:leading-9">
                {t('section_title')}
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
                {pinkyFeatures.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-3 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4"
                  >
                    <div className="flex flex-col items-start gap-4 text-center">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <Image
                          src={item.icon}
                          alt={item.title}
                          width={20}
                          height={20}
                        />
                        <h3 className="text-sm font-bold leading-5 text-[#EB5E25] md:text-base md:leading-6">
                          {item.title}
                        </h3>
                      </div>
                      <div className="flex flex-col gap-1">
                        <p className="text-sm leading-5 text-[#0A0A0A] md:text-base md:leading-6">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content13
