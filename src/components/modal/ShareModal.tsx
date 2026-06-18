import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Copy, Share2 } from 'lucide-react'
import Image from 'next/image'

import { Separator } from '../ui/separator'
import { appImages } from '@/constants/appInfo'
import { showCustomToast } from '@/components/toast/CustomToast'

interface ShareModalProps {
  isOpen: boolean
  onClose: () => void
  productSlug?: string
  codeCollaborator?: string
}

const ShareModal = ({ isOpen, onClose, productSlug, codeCollaborator }: ShareModalProps) => {
  const [shareUrl, setShareUrl] = useState('')

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const origin = window.location.origin
      if (productSlug) {
        setShareUrl(`${origin}/product/${productSlug}${codeCollaborator ? `?collaborators=${codeCollaborator}` : ''}`)
      } else {
        setShareUrl(window.location.href)
      }
    }
  }, [productSlug, codeCollaborator, isOpen])

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      showCustomToast({
        message: 'Đã copy link chia sẻ',
        type: 'success',
      })
    } catch (error) {
      showCustomToast({
        message: 'Copy thất bại',
        type: 'error',
      })
    }
  }

  const socials = [
    {
      name: 'Facebook',
      icon: appImages.iconFacebook,
      onClick: () => {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank', 'noopener,noreferrer')
      }
    },
    {
      name: 'Youtube',
      icon: appImages.iconYoutube,
      onClick: () => {
        handleCopyLink()
      }
    },
    {
      name: 'Instagram',
      icon: appImages.iconInstagram,
      onClick: () => {
        handleCopyLink()
      }
    },
    {
      name: 'Tiktok',
      icon: appImages.iconTiktok,
      onClick: () => {
        handleCopyLink()
      }
    }
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="bg-black/40 fixed inset-0 z-[100] bg-[rgba(0,0,0,0.5)]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />

          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative w-[90%] rounded-[8px] bg-white p-6 md:w-[450px]">
              <button
                className="absolute right-4 top-4 h-4 w-4 text-gray-600"
                onClick={onClose}
              >
                ✕
              </button>

              <div className="flex flex-col items-center justify-center gap-3">
                <div className="w-[42px] h-[42px] bg-[#FFF8F5] rounded-xl flex items-center justify-center">
                  <Share2 className="text-[#EB5E25]" size={22} />
                </div>

                <h2 className="text-center text-xl leading-7 font-bold">
                  Chia sẻ sản phẩm
                </h2>

                <p className="text-center text-base leading-6 text-[#737373]">
                  Chia sẻ với bạn bè và gia đình
                </p>
              </div>

              <Separator className="my-4 h-[2px]" />

              <div className="grid grid-cols-4 gap-4 justify-items-center w-full my-6">
                {socials.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={item.onClick}
                    className="flex flex-col items-center gap-2 group focus:outline-none"
                  >
                    <div className="w-[42px] h-[42px] relative overflow-hidden transition-transform duration-200 group-hover:scale-105 active:scale-95">
                      <Image
                        src={item.icon?.src || item.icon}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="text-sm leading-4 md:text-base md:leading-6 text-[#737373] text-center group-hover:text-[#EB5E25] transition-colors">
                      {item.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5 w-full mt-4">
                <div className="flex items-center gap-2 border border-[#E5E5E5] rounded-[8px] bg-[#F5F5F5] py-4 px-2 flex-1 min-w-0">
                  <Image
                    src={appImages.LinkIcon?.src || appImages.LinkIcon}
                    alt="link-icon"
                    width={16}
                    height={16}
                    className="shrink-0 opacity-60"
                  />
                  <span className="text-sm leading-5 text-[#737373] truncate select-all flex-1">
                    {shareUrl}
                  </span>
                </div>
                <button
                  onClick={handleCopyLink}
                  className="h-9 w-9 shrink-0 bg-[#EB5E25] hover:opacity-90 text-white rounded-lg flex items-center justify-center transition-colors shadow-sm active:scale-95 duration-100"
                >
                  <Copy className="text-white" size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default ShareModal
