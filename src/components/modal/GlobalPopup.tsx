'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

import { appImages } from '@/constants/appInfo'

const POPUP_DELAY_MS = 8000
const POPUP_STORAGE_KEY = 'mebifarm-global-popup-seen'
const LEFT_PANEL_CLIP_PATH = 'polygon(0 0, 100% 0, 88% 100%, 0 100%)'

export default function GlobalPopup() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const hasSeenPopup = window.sessionStorage.getItem(POPUP_STORAGE_KEY) === 'true'
    if (hasSeenPopup) return

    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem(POPUP_STORAGE_KEY, 'true')
      setIsOpen(true)
    }, POPUP_DELAY_MS)

    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (typeof document === 'undefined') return

    const { body, documentElement } = document
    const previousBodyOverflow = body.style.overflow
    const previousHtmlOverflow = documentElement.style.overflow
    const previousBodyOverscroll = body.style.overscrollBehavior
    const previousHtmlOverscroll = documentElement.style.overscrollBehavior

    if (isOpen) {
      body.style.overflow = 'hidden'
      documentElement.style.overflow = 'hidden'
      body.style.overscrollBehavior = 'none'
      documentElement.style.overscrollBehavior = 'none'
    }

    return () => {
      body.style.overflow = previousBodyOverflow
      documentElement.style.overflow = previousHtmlOverflow
      body.style.overscrollBehavior = previousBodyOverscroll
      documentElement.style.overscrollBehavior = previousHtmlOverscroll
    }
  }, [isOpen])

  const handleClose = () => {
    setIsOpen(false)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[90] bg-black/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
          />

          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div
              className="relative h-[352px] max-h-[calc(100dvh-2rem)] w-[90%] max-w-[760px] overflow-hidden rounded-[16px] bg-white shadow-[0_30px_90px_rgba(0,0,0,0.25)]"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={handleClose}
                className="absolute right-3 top-3 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/50 text-[#1F2937] backdrop-blur-sm transition"
                aria-label="Đóng popup"
              >
                <X className="h-3 w-3" />
              </button>

              <div className="relative h-full">
                <div className="absolute inset-0 overflow-hidden bg-[#FFF8F5]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_22%,rgba(235,94,37,0.42)_0,rgba(235,94,37,0.16)_26%,transparent_54%),radial-gradient(circle_at_84%_86%,rgba(235,94,37,0.72)_0,rgba(235,94,37,0.28)_30%,transparent_62%),linear-gradient(145deg,#FFFFFF_0%,#FFF8F5_42%,rgba(235,94,37,0.72)_100%)]" />
                  <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFFFFF]/80 blur-3xl" />
                  <div className="absolute bottom-[-140px] right-[-80px] h-96 w-96 rounded-full bg-[#EB5E25]/65 blur-3xl" />
                  <div className="absolute right-[22%] top-[16%] h-56 w-56 rounded-full bg-[#EB5E25]/20 blur-3xl" />
                  <div className="absolute inset-0 bg-[#FFFFFF]/15 backdrop-blur-[22px]" />

                  <div className="pointer-events-none absolute bottom-0 right-16 h-[180px] w-[130px] translate-x-[10px] overflow-hidden rounded-t-[22px] border-[6px] border-b-0 border-[#0a0a0a] bg-transparent shadow-[0_20px_40px_rgba(0,0,0,0.35)] md:h-auto md:w-[170px] md:rounded-[24px] md:border-[7px]">
                    <Image
                      src={appImages.wrapperApp}
                      alt="Mebifarm app preview"
                      priority
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div
                  className="absolute inset-y-0 left-0 flex flex-col justify-center bg-white p-10 pr-20"
                  style={{ clipPath: LEFT_PANEL_CLIP_PATH }}
                >
                  <div className="max-w-[360px] h-[300px] flex flex-col gap-5 items-center">
                    <Image 
                      src={appImages.logoMebiFarm}
                      alt='logo'
                      width={80}
                      height={80}
                    />
                    <h3 className='text-center text-sm font-normal text-[#737373]'>Tải ứng dụng Mebi Farm để nhận ưu đãi độc quyền, tích điểm đổi quà và mua sắm tiện lợi hơn</h3>
                    <div className='flex w-full items-center gap-3'>
                      <a className='block flex-1 cursor-pointer' href='https://apps.apple.com/vn/app/mebifarm/id6759996714' target='_blank'>
                        <Image
                          src={appImages.appStoreDark}
                          alt='app-store'
                          width={160}
                          height={48}
                          className='h-auto w-full'
                        />
                      </a>
                      <a className='block flex-1 cursor-pointer' href='https://play.google.com/store/apps/details?id=com.mebisoft.mebifarm&hl=vi' target='_blank'>
                        <Image
                          src={appImages.googlePlayDark}
                          alt='google-play'
                          width={160}
                          height={48}
                          className='h-auto w-full'
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
