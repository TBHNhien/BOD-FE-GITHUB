'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useLocale, useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content29 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_nutrition.blog_29')
  const tMonths = useTranslations('months')
  const locale = useLocale()
  const isVi = locale === 'vi'

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 29)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container29.src}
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
                {tMonths('m1')} 23, 2026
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
          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri2Container29}
              alt={t('title')}
              width={400}
              height={400}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_1', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_2', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_1')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_3', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_1', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_2', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
            </ul>

            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container29}
                alt={t('title')}
                width={576}
                height={204}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_4', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_2')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_5')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_3', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_4', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_5', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_6', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_7')}
            </p>
            <div className="overflow-hidden overflow-x-auto rounded-lg border border-gray-300">
              <table className="w-full border-collapse text-sm md:text-base ">
                <thead>
                  <tr className="bg-[#EB5E25] text-white">
                    <th className="w-1/3  p-2 text-center md:p-3"></th>
                    <th className="border-x-2 border-gray-300 p-2 text-center font-bold md:p-3">
                      {t('t1_th1')}
                    </th>
                    <th className=" p-2 text-center font-bold md:p-3">
                      {t('t1_th2')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: t('t1_tr1'), ga: '185', trung: '143' },
                    {
                      label: t('t1_tr2'),
                      ga: isVi ? '5,72 gam (g)' : '5.72 grams (g)',
                      trung: isVi ? '9,52g' : '9.52 g',
                    },
                    {
                      label: t('t1_tr3'),
                      ga: isVi ? '101 miligam (mg)' : '101 mg',
                      trung: isVi ? '372mg' : '372 mg',
                    },
                    {
                      label: t('t1_tr4'),
                      ga: isVi ? '31,1 g' : '31.1 g',
                      trung: isVi ? '12,56 g' : '12.56 g',
                    },
                    {
                      label: t('t1_tr5'),
                      ga: isVi
                        ? '9,45 microgam (mcg) hoặc 1% DV'
                        : '9.45 mcg or 1% DV',
                      trung: isVi ? '160 mcg hoặc 18% DV' : '160 mcg or 18% DV',
                    },
                    {
                      label: t('t1_tr6'),
                      ga: isVi ? '10,6 mg hoặc 66% DV' : '10.6 mg or 66% DV',
                      trung: isVi ? '0,06 mg hoặc 0% DV' : '0.06 mg or 0% DV',
                    },
                    {
                      label: t('t1_tr7'),
                      ga: isVi ? '0,189 mg hoặc 8% DV' : '0.189 mg or 8% DV',
                      trung: isVi ? '0,71 mg hoặc 30% DV' : '0.71 mg or 30% DV',
                    },
                    {
                      label: t('t1_tr8'),
                      ga: isVi ? '0,462 mg hoặc 3% DV' : '0.462 mg or 3% DV',
                      trung: isVi ? '1,75 mg hoặc 10% DV' : '1.75 mg or 10% DV',
                    },
                    {
                      label: t('t1_tr9'),
                      ga: isVi ? '0,945 mg hoặc 9% DV' : '0.945 mg or 9% DV',
                      trung: isVi ? '1,29 mg hoặc 12% DV' : '1.29 mg or 12% DV',
                    },
                    {
                      label: t('t1_tr10'),
                      ga: isVi ? '31,5 mcg hoặc 57% DV' : '31.5 mcg or 57% DV',
                      trung: isVi
                        ? '30,8 mcg hoặc 56% DV'
                        : '30.8 mcg or 56% DV',
                    },
                  ].map((row, index) => (
                    <tr
                      key={index}
                      className={index % 2 === 0 ? 'bg-white' : 'bg-orange-50'}
                    >
                      <td className="border-x-0 border-gray-300 p-2 font-medium md:p-3">
                        {row.label}
                      </td>
                      <td className="border-x-2 border-gray-300 p-2 text-center md:p-3">
                        {row.ga}
                      </td>
                      <td className="border-x-0 border-gray-300 p-2 text-center md:p-3">
                        {row.trung}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_3')}
            </h2>
            <div className="overflow-hidden overflow-x-auto rounded-lg border border-gray-300">
              <table className="w-full border-collapse text-sm md:text-base">
                <thead>
                  <tr className="bg-[#EB5E25] text-white">
                    <th className="p-2 text-center font-bold md:p-3">
                      {t('t2_th1')}
                    </th>
                    <th className="border-x-2 border-gray-300 p-2 text-center font-bold md:p-3">
                      {t('t2_th2')}
                    </th>
                    <th className="border-x-2 border-gray-300 p-2 text-center font-bold md:p-3">
                      {t('t2_th3')}
                    </th>
                    <th className="border-x-2 border-gray-300 p-2 text-center font-bold md:p-3">
                      {t('t2_th4')}
                    </th>
                    <th className="p-2 text-center font-bold md:p-3">
                      {t('t2_th5')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      label: t('t2_tr1'),
                      hamLuong: isVi ? '~12,5 g' : '~12.5 g',
                      chatLuong: isVi
                        ? 'Rất đầy đủ (protein hoàn chỉnh)'
                        : 'Very complete (complete protein)',
                      tyLe: '~94–100%',
                      ghiChu: t('p_8'),
                    },
                    {
                      label: t('t2_tr2'),
                      hamLuong: '~20–21 g',
                      chatLuong: isVi ? 'Rất đầy đủ' : 'Very complete',
                      tyLe: '~75–80%',
                      ghiChu: t('p_9'),
                    },
                    {
                      label: t('t2_tr3'),
                      hamLuong: '~21–22 g',
                      chatLuong: isVi ? 'Rất đầy đủ' : 'Very complete',
                      tyLe: '~75–80%',
                      ghiChu: t('p_10'),
                    },
                    {
                      label: t('t2_tr4'),
                      hamLuong: '~35–40 g',
                      chatLuong: isVi ? 'Gần đầy đủ' : 'Almost complete',
                      tyLe: '~65–70%',
                      ghiChu: t('p_11'),
                    },
                    {
                      label: t('t2_tr5'),
                      hamLuong: '~21–22 g',
                      chatLuong: isVi ? 'Thiếu lysine' : 'Deficient in lysine',
                      tyLe: '~70%',
                      ghiChu: t('p_12'),
                    },
                    {
                      label: t('t2_tr6'),
                      hamLuong: '~10–12 g',
                      chatLuong: isVi ? 'Gần đầy đủ' : 'Almost complete',
                      tyLe: '~80–85%',
                      ghiChu: t('p_13'),
                    },
                  ].map((row, index) => (
                    <tr
                      key={index}
                      className={index % 2 === 0 ? 'bg-white' : 'bg-orange-50'}
                    >
                      <td className="p-2 font-bold md:p-3">{row.label}</td>
                      <td className="border-x-2 border-gray-300 p-2 text-center md:p-3">
                        {row.hamLuong}
                      </td>
                      <td className="border-x-2 border-gray-300 p-2 md:p-3">
                        {row.chatLuong}
                      </td>
                      <td className="border-x-2 border-gray-300 p-2 text-center md:p-3">
                        {row.tyLe}
                      </td>
                      <td className="p-2 text-left md:p-3">{row.ghiChu}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_6', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_7', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_8', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_14')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_4')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_15', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_9', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>{t('li_10')}</li>
              <li>
                {t.rich('li_11', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
            </ul>
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              {t('p_16')}
            </p>
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              {t('p_17')}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content29
