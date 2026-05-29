'use client'

import Image from 'next/image'
import QRCode from 'react-qr-code'
import Lottie, { LottieRefCurrentProps } from 'lottie-react'
import { motion } from 'framer-motion'
import successAnimation from '@/public/images/animation/success.json'

import BankTransferInfo from './BankTransferInfo'
import PaymentExpiredOverlay from './PaymentExpiredOverlay'
import { useRef } from 'react'

interface QRCodeSectionProps {
  qrData: string
  isExpired: boolean
  isInvalid?: boolean
  isPaid?: boolean
  amount: number
  orderCode: string
}

export default function QRCodeSection({
  qrData,
  isExpired,
  isInvalid,
  isPaid,
  amount,
  orderCode,
}: QRCodeSectionProps) {
  const isDisabled = isExpired || isInvalid
  const qrValue = atob(qrData)
  const lottieRef = useRef<LottieRefCurrentProps>(null)

  return (
    <div className="rounded-[8px] border border-[#E5E5E5] bg-white">
      <h3 className="border-b border-[#E5E5E5] px-4 py-3 text-base font-bold text-[#0A0A0A]">
        Hướng dẫn thanh toán
      </h3>

      <div className="flex flex-col p-4">
        <p className="text-sm text-[#737373]">
          Vui lòng sử dụng app ngân hàng của bạn{' '}
          <span className="font-bold text-[#0A0A0A]">quét mã VietQR</span> hoặc{' '}
          <span className="font-bold text-[#0A0A0A]">
            chuyển khoản chính xác số tiền
          </span>{' '}
          theo thông tin ngân hàng bên dưới:
        </p>

        <div className="flex justify-center border-b border-[#E5E5E5] py-6">
          {isPaid ? (
            <motion.div
              className="flex w-full max-w-[320px] flex-col items-center rounded-[16px] bg-[#F0FFF4] p-6 sm:max-w-[360px]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <div className="hue-rotate-[80deg] saturate-150">
                <Lottie
                  lottieRef={lottieRef}
                  animationData={successAnimation}
                  loop={false}
                  autoPlay
                  onDOMLoaded={() => {
                    lottieRef.current?.setSpeed(2)
                  }}
                  style={{
                    width: 120,
                    height: 120,
                    margin: '0 auto',
                  }}
                  />
                </div>
              <h3 className="mt-3 text-lg font-bold text-[#16A34A]">
                Thanh toán thành công!
              </h3>
            </motion.div>
          ) : (
            <div className="relative">
              <div
                className={`transition-all duration-300 ${
                  isDisabled ? 'opacity-70 blur-sm' : ''
                }`}
              >
                <div className="w-full max-w-[320px] rounded-[16px] bg-[#C9ECFF] p-3 sm:max-w-[360px]">
                  <div className="flex w-full flex-col items-center rounded-[14px] bg-white px-4 py-5 sm:px-5">
                    <p className="mb-6 text-center text-sm font-bold text-[#006BA6] sm:text-base">
                      Quét mã QR để thanh toán
                    </p>

                    <div className="relative w-[min(58vw,190px)]">
                      <QRCode
                        value={qrValue}
                        size={190}
                        bgColor="#FFFFFF"
                        fgColor="#000000"
                        className="h-auto w-full"
                      />

                      <span className="absolute -left-3 -top-3 h-6 w-6 rounded-tl-[8px] border-l-2 border-t-2 border-[#737373]" />
                      <span className="absolute -right-3 -top-3 h-6 w-6 rounded-tr-[8px] border-r-2 border-t-2 border-[#737373]" />
                      <span className="absolute -bottom-3 -left-3 h-6 w-6 rounded-bl-[8px] border-b-2 border-l-2 border-[#737373]" />
                      <span className="absolute -bottom-3 -right-3 h-6 w-6 rounded-br-[8px] border-b-2 border-r-2 border-[#737373]" />
                    </div>

                    <div className="mt-5 flex items-center gap-2">
                      <Image
                        src="/images/icon-payment/napas.png"
                        alt="Napas"
                        width={60}
                        height={30}
                        className="h-auto w-[56px] object-contain sm:w-[60px]"
                      />

                      <span className="text-[#A3A3A3]">|</span>

                      <Image
                        src="/images/icon-payment/vietqr.png"
                        alt="VietQR"
                        width={60}
                        height={30}
                        className="h-auto w-[56px] object-contain sm:w-[60px]"
                      />
                    </div>
                  </div>

                  <div className="mt-2 flex justify-center">
                    <Image
                      src="/images/icon-payment/logo-vietinbank.png"
                      alt="VietinBank"
                      width={100}
                      height={20}
                      className="h-auto w-[100px] object-contain sm:w-[110px]"
                    />
                  </div>
                </div>
              </div>

              {isDisabled && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <PaymentExpiredOverlay
                    message={isInvalid ? 'URL thanh toán không hợp lệ' : undefined}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        <BankTransferInfo amount={amount} orderCode={orderCode} disabled={isPaid} />
      </div>
    </div>
  )
}