'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content83 = () => {
  const t = useTranslations('blogs_nutrition.blog_83')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 83)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container65.src}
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
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_1', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_1')}</h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_2', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_1')}</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_2')}</h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_3', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_2')}</li>
              <li>{t('li_3')}</li>
              <li>{t('li_4')}</li>
            </ul>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">{t('p_4')}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_3')}</h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_5', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_4')}</h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_6', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_7')}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_5')}</h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_8', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">{t('p_9')}</p>

            <div className="flex w-full justify-center py-4">
              <Image
                src={appImages.nutri1Container65}
                alt="Trứng gà Pinky Egg dinh dưỡng cao - Hình 1"
                width={533}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_6')}</h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_10', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_5', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
              <li>{t.rich('li_6', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_7')}</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 text-sm md:text-base">
                <thead>
                  <tr className="bg-orange-100">
                    <th className="border border-gray-300 p-2 text-left md:p-3">
                      Thành phần
                    </th>
                    <th className="border border-gray-300 p-2 text-left md:p-3">
                      Hàm lượng
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Năng lượng
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">
                      74 kcal
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Protein
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">6g</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Chất béo
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">5g</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Cholesterol
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">
                      207 mg
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">Canxi</td>
                    <td className="border border-gray-300 p-2 md:p-3">24 mg</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Choline
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">
                      169 mg
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Vitamin A
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">
                      91 mcg
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Vitamin D
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">
                      50 mcg
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-xl border-l-4 border-[#EB5E25] bg-[#F8F9FA] p-6 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-xl">{t('h2_8')}</h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_11')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_7')}</li>
              <li>{t('li_8')}</li>
              <li>{t('li_9')}</li>
            </ul>
            <p className="mt-2 text-sm italic leading-5 text-gray-600 md:text-base md:leading-6">{t('p_12')}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">{t('p_13')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_10')}</li>
              <li>{t('li_11')}</li>
              <li>{t('li_12')}</li>
            </ul>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content83
