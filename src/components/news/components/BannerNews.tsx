'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useLocale } from 'next-intl'

import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

interface BannerNewsProps {
  image: string
  title: string
  time: string
  role: string
  urlPath?: string
}

const BannerNews = ({ image, title, time, role, urlPath }: BannerNewsProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const locale = useLocale()
  const currentQuery = searchParams.toString()
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(false)
  }, [image])

  const handleBackToList = () => {
    sessionStorage.setItem('news_list_back_loading', '1')
    const listUrl = `/${locale}/${urlPath}${currentQuery ? `?${currentQuery}` : ''}`
    router.push(listUrl)
  }
  const imageRef = (node: HTMLImageElement | null) => {
    if (node && node.complete) {
      setIsLoaded(true)
    }
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E5E5E5] md:hidden">
      <Button
        onClick={handleBackToList}
        className="absolute left-4 top-4 z-20 flex items-center justify-center rounded-full border border-[#E5E5E5] bg-white/50 p-[10px] hover:bg-white md:hidden"
      >
        <Image
          src={appImages.iconBack}
          alt="icon-back"
          width={20}
          height={20}
          // className="object-cover"
        />
      </Button>
      {!isLoaded && (
        <Skeleton className="absolute inset-0 h-full w-full animate-pulse bg-[#E5E5E5]" />
      )}
      <Image
        ref={imageRef}
        src={image}
        alt={title}
        fill
        priority
        className={`object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  )
}

export default BannerNews
