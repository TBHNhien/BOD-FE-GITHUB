'use client'

import { useTranslations } from "next-intl"

interface Props {
  style?: string
  onChange: (value: number) => void
  selected: number
  tourOptions: number[]
}

export const TourTabs = ({ selected, onChange, style, tourOptions }: Props) => {
  const isSingleOption = tourOptions.length === 1
  const t = useTranslations("tour-detail")
  const getLabel = (value: number) => {
    return value === 1 ? `1 ${t('day')} ${t("tour")}` : `${value} ${t("days")} ${t("tour")}`
  }

  return (
    <div
      className={`inline-flex px-3 py-1 rounded-full bg-[#FAF4F1] ${isSingleOption ? 'justify-center' : 'gap-5'} ${style} w-auto min-w-min`}
    >
      {tourOptions.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`py-2 text-sm rounded-full transition-all duration-200 whitespace-nowrap
            ${selected === option && !isSingleOption
              ? 'bg-white text-black shadow-sm p-2'
              : 'text-gray-600 hover:text-black'}`}
        >
          {getLabel(option)}
        </button>
      ))}
    </div>
  )
}