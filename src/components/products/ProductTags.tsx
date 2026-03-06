'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { getCategories } from '@/views/HomePage/service/category.service'
import { Category } from '@/views/HomePage/types/category'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'

export default function ProductTags() {
  const [active, setActive] = useState<string | number>('all')
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true)
        const data = await getCategories()
        setCategories(data)
        if (data.length > 0) {
          setActive(data[0].id)
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load categories')
        console.error('Error fetching categories:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  const renderTag = (tag: Category | { id: string; name: string }) => {
    const isActive = active === tag.id

    return (
      <button
        key={tag.id}
        onClick={() => setActive(tag.id)}
        className={`relative flex h-[32px] items-center justify-center gap-2 whitespace-nowrap rounded-[8px] border px-6 font-medium transition
                    ${
                      isActive
                        ? 'border-[#EB5E25] bg-white text-[#EB5E25]'
                        : 'border-[#E5E5E5] bg-white text-[#737373] hover:border-[#EB5E25]'
                    }`}
      >
        {isActive && (
          <>
            <span className="absolute left-0 top-0 h-0 w-0 rounded-tl-[5px] border-r-[25px] border-t-[23px] border-r-transparent border-t-[#EB5E25]" />
            <span className="absolute left-[4px] top-[4px]">
              <Image
                src={appImages.iconCheck}
                alt="icon-check"
                width={9}
                height={6}
              />
            </span>
          </>
        )}

        {tag.name}
      </button>
    )
  }

  if (loading) {
    return <div className="flex h-[32px] items-center">Loading...</div>
  }

  if (error) {
    return (
      <div className="flex h-[32px] items-center text-red-500">{error}</div>
    )
  }

  const allCategories = [{ id: 'all', name: 'Tất cả' }, ...categories]

  return (
    <>
      <div className="md:hidden">
        <Swiper spaceBetween={10} slidesPerView="auto">
          {allCategories.map((tag) => (
            <SwiperSlide key={tag.id} style={{ width: 'auto' }}>
              {renderTag(tag)}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="hidden gap-4 overflow-x-auto md:flex 
                [&::-webkit-scrollbar]:display-none 
                [-ms-overflow-style:none] 
                [scrollbar-width:none]">
        {allCategories.map((tag) => renderTag(tag))}
      </div>
    </>
  )
}
