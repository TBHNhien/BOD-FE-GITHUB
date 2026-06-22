'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { AFFILIATE_MODAL_CLOSED, POPUP_STORAGE_KEY } from '@/constants/type'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store/store'
import { COLLABORATOR_STATUS } from '@/constants/account.constant'
import { useAppWebView } from '@/hook/useAppWebView'

export default function GlobalPopup() {
  const { isAppWebView } = useAppWebView()
  const [isOpen, setIsOpen] = useState(false)

  const user = useSelector((state: RootState) => state.auth.user)
  const affiliateStatus = useSelector((state: RootState) => state.auth.affiliate?.status)
  const isAffiliateModalClosed = useSelector((state: RootState) => state.auth.isAffiliateModalClosed)
  
  const isActiveAffiliate = user && affiliateStatus === COLLABORATOR_STATUS.ACTIVE

  useEffect(() => {
    if (isAppWebView) return
    if (typeof window === 'undefined') 
      return

    const hasSeenPopup = window.sessionStorage.getItem(POPUP_STORAGE_KEY) === 'true'
    if (hasSeenPopup) 
      return

    let timer: number | undefined;

    if (isActiveAffiliate) {
      const isAffiliatePopupClosedSession = window.sessionStorage.getItem(AFFILIATE_MODAL_CLOSED) === 'true'
      
      if (isAffiliateModalClosed || isAffiliatePopupClosedSession) {
        const delay = isAffiliateModalClosed ? 3000 : 8000
        timer = window.setTimeout(() => {
          window.sessionStorage.setItem(POPUP_STORAGE_KEY, 'true')
          setIsOpen(true)
        }, delay)
      }
      return () => {
        if (timer) window.clearTimeout(timer)
      }
    }

    timer = window.setTimeout(() => {
      window.sessionStorage.setItem(POPUP_STORAGE_KEY, 'true')
      setIsOpen(true)
    }, 8000)

    return () => {
      if (timer) window.clearTimeout(timer)
    }
  }, [isActiveAffiliate, isAffiliateModalClosed, isAppWebView])

  useEffect(() => {
    if (isAppWebView) return
    if (typeof document === 'undefined') 
      return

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
  }, [isOpen, isAppWebView])

  const handleClose = () => {
    setIsOpen(false)
  }

  if (isAppWebView) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="bg-black/40 fixed inset-0 z-[90] bg-[rgba(0,0,0,0.5)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
          />

          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 md:p-4"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div
              className="relative h-[calc(100dvh-1.5rem)] max-h-[450px] w-full max-w-[600px] overflow-hidden rounded-[28px] bg-white shadow-[0_30px_90px_rgba(0,0,0,0.25)] md:h-[352px] md:max-h-[calc(100dvh-2rem)] md:w-[90%] md:max-w-[760px] md:rounded-[16px]"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={handleClose}
                className="hover:bg-black/5 absolute right-4 top-4 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1F2937] transition md:right-3 md:top-3 md:backdrop-blur-sm md:hover:bg-white/50"
                aria-label="Đóng popup"
              >
                <X className="h-5 w-5 md:h-3 md:w-3" />
              </button>

              <div className="relative h-full">
                <div className="absolute inset-x-0 bottom-0 top-[245px] overflow-hidden bg-[#FFF8F5] md:inset-0">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_22%,rgba(235,94,37,0.42)_0,rgba(235,94,37,0.16)_26%,transparent_54%),radial-gradient(circle_at_84%_86%,rgba(235,94,37,0.72)_0,rgba(235,94,37,0.28)_30%,transparent_62%),linear-gradient(145deg,#FFFFFF_0%,#FFF8F5_42%,rgba(235,94,37,0.72)_100%)]" />
                  <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFFFFF]/80 blur-3xl" />
                  <div className="absolute bottom-[-140px] right-[-80px] h-96 w-96 rounded-full bg-[#EB5E25]/65 blur-3xl" />
                  <div className="absolute right-[22%] top-[16%] h-56 w-56 rounded-full bg-[#EB5E25]/20 blur-3xl" />
                  <div className="absolute inset-0 bg-[#FFFFFF]/15 backdrop-blur-[22px]" />

                  <div className="pointer-events-none absolute left-1/2 top-4 h-auto w-[150px] -translate-x-1/2 overflow-hidden rounded-[24px] border-[6px] border-[#0a0a0a] bg-transparent shadow-[0_20px_40px_rgba(0,0,0,0.35)] md:bottom-0 md:left-auto md:right-16 md:top-auto md:w-[170px] md:translate-x-[10px] md:rounded-[24px] md:border-[7px]">
                    <Image
                      src={appImages.wrapperApp}
                      alt="Mebifarm app preview"
                      priority
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="absolute inset-x-0 top-0 z-10 flex h-[245px] flex-col justify-center bg-white px-5 pb-4 pt-6 md:inset-y-0 md:left-0 md:right-auto md:h-auto md:w-[62%] md:p-10 md:pr-20 md:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]">
                  <div className="mx-auto flex w-full max-w-[360px] flex-col items-center gap-3 md:h-[300px] md:gap-5">
                    <Image
                      src={appImages.logoMebiFarm}
                      alt="Mebi Farm"
                      width={60}
                      height={60}
                      className="h-[60px] w-[60px] md:h-20 md:w-20"
                    />
                    <h3 className="max-w-[320px] text-center text-sm font-normal leading-5 text-[#737373] md:text-sm md:leading-normal">
                      Tải ứng dụng Mebi Farm để nhận ưu đãi độc quyền, tích điểm đổi quà và mua sắm tiện lợi hơn
                    </h3>
                    <div className="relative flex w-full max-w-[300px] items-center gap-3 after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:z-10 after:w-1/4 after:animate-cta-shine after:bg-gradient-to-r after:from-transparent after:via-white/30 after:to-transparent after:[animation-delay:1s] md:max-w-[330px] motion-reduce:after:hidden">
                      <a
                        className="relative block min-w-0 flex-1 cursor-pointer overflow-hidden rounded-[7px]"
                        href="https://apps.apple.com/vn/app/mebifarm/id6759996714"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Image
                          src={appImages.appStoreDark}
                          alt="Tải trên App Store"
                          width={160}
                          height={48}
                          className="h-auto w-full"
                        />
                      </a>
                      <a
                        className="relative block min-w-0 flex-1 cursor-pointer overflow-hidden rounded-[7px]"
                        href="https://play.google.com/store/apps/details?id=com.mebisoft.mebifarm&hl=vi"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Image
                          src={appImages.googlePlayDark}
                          alt="Tải trên Google Play"
                          width={160}
                          height={48}
                          className="h-auto w-full"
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
