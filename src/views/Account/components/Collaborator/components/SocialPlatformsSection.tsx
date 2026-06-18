'use client'

import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Platform } from '@/views/HomePageAffiliate/contants/platforms'
import Link from 'next/link'

interface SocialPlatformsSectionProps {
  platforms: Platform[]
}

const SocialPlatformsSection = ({
  platforms,
}: SocialPlatformsSectionProps) => {
  const [collapsedPlatforms, setCollapsedPlatforms] = useState<Record<string, boolean>>({})

  const togglePlatform = (platformId: string) => {
    setCollapsedPlatforms((prev) => ({
      ...prev,
      [platformId]: !prev[platformId],
    }))
  }

  if (!platforms || platforms.length === 0) {
    return (
      <div className="w-full">
        <div className="flex w-full items-center gap-2 p-4">
          <h2 className="text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Nền tảng liên kết
          </h2>
        </div>
        <hr className="h-[1px] w-full bg-[#E5E5E5]" />
        <div className="p-4 text-sm italic text-[#737373]">
          Chưa liên kết nền tảng nào.
        </div>
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex w-full items-center gap-2 px-4 py-3">
        <h2 className="text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
          Nền tảng liên kết
        </h2>
      </div>
      <hr className="h-[1px] w-full bg-[#E5E5E5]" />

      <div className="flex w-full flex-col gap-4 p-4">
        {platforms.map((platform) => {
          const isExpanded = !collapsedPlatforms[platform.id]
          return (
            <div
              key={platform.id}
              className="rounded-xl bg-white transition-all duration-200 shadow-md"
            >
              <button
                type="button"
                onClick={() => togglePlatform(platform.id)}
                className={`flex w-full items-center justify-between focus:outline-none px-4 py-3`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center">
                    {platform.icon}
                  </div>
                  <span className="text-sm font-semibold text-[#0A0A0A] md:text-base">
                    {platform.name}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-[#737373]"
                >
                  <ChevronDown className="h-5 w-5" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 flex flex-col gap-2">
                      {platform.links.map((link) => (
                        <Link
                          key={link.id}
                          href={link.url}
                          className="text-sm font-medium text-[#3B82F6] underline leading-5 truncate"
                        >
                          {link.url}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default SocialPlatformsSection


