'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/redux/store/store'
import { Loader } from '@/components/loading/loading'
import { usePaymentPolling } from '@/hook/usePaymentPolling'
import { useIsMobile } from '@/hook/useIsMobile'
import { useCountdown } from '@/hook/useCountdown'
import { clearCart, clearBuyNowItem } from '@/redux/store/slices/cart/cat.reducer'
import { RemoveCart, RemoveCartByNow } from '@/lib/helper'

import { parseAndValidatePaymentParams } from './payment.utils'

import CountdownTimer from './components/CountdownTimer'
import OrderInfoCard from './components/OrderInfoCard'
import QRCodeSection from './components/QRCodeSection'
import InvalidPaymentPage from './components/InvalidPaymentPage'
import TokenExpiredPage from './components/TokenExpiredPage'
import PaymentExpiredPage from './components/PaymentExpiredPage'

const COUNTDOWN_DURATION = 10 * 60

export default function PaymentQR() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const qrCodeFromRedux = useSelector((state: RootState) => state.cart.qrCode)

  const validationResult = useMemo(
    () => parseAndValidatePaymentParams(searchParams),
    [searchParams]
  )

  if (
    validationResult.status === 'missing_params' ||
    validationResult.status === 'invalid_amount' ||
    validationResult.status === 'invalid_token'
  ) {
    return (
      <InvalidPaymentPage
        message="Đường dẫn thanh toán không hợp lệ"
        description="Vui lòng kiểm tra lại hoặc tạo đơn hàng mới."
        onBack={() => router.push('/')}
      />
    )
  }

  if (validationResult.status === 'token_expired') {
    return <TokenExpiredPage />
  }

  const { params } = validationResult
  const { qr, code, amount, token } = params
  const isTokenMismatch = validationResult.status === 'token_mismatch'

  return (
    <ActivePaymentPage
      qr={qr}
      code={code}
      amount={amount}
      token={token}
      qrCodeFromRedux={qrCodeFromRedux}
      isTokenMismatch={isTokenMismatch}
    />
  )
}

function ActivePaymentPage({
  qr,
  code,
  amount,
  token,
  qrCodeFromRedux,
  isTokenMismatch,
}: {
  qr: string
  code: string
  amount: number
  token: string
  qrCodeFromRedux: string
  isTokenMismatch: boolean
}) {
  const router = useRouter()
  const dispatch = useDispatch()
  const qrData = qrCodeFromRedux || qr
  const countdown = useCountdown(COUNTDOWN_DURATION)
  const isMobile = useIsMobile(768);
  const user = useSelector((state: RootState) => state.auth.user)

  const { data: pollingData } = usePaymentPolling(
    isTokenMismatch ? undefined : code,
    isTokenMismatch ? undefined : token,
  )

  const isLoading = !isTokenMismatch && pollingData === null
  const isPaid = pollingData?.isPaid;
  const isServerExpired = pollingData?.isExpired;

  const REDIRECT_SECONDS = 5
  const [redirectCountdown, setRedirectCountdown] = useState(REDIRECT_SECONDS)
  const redirectTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const getRedirectUrl = useCallback(() => {
    if (user) {
      return `/account?tab=orders&orderCode=${code}`
    }
    return `/tracking-order?orderCode=${code}`
  }, [user, code])

  const handleRedirect = useCallback(() => {
    router.replace(getRedirectUrl())
  }, [router, getRedirectUrl])

  const checkoutSource = useSelector((state: RootState) => state.cart.checkoutSource)

  useEffect(() => {
    if (!isPaid) return
    if (checkoutSource === 'buy_now') {
      dispatch(clearBuyNowItem())
      RemoveCartByNow()
    } else {
      dispatch(clearCart())
      RemoveCart()
    }
  }, [isPaid, dispatch, checkoutSource])

  useEffect(() => {
    if (!isPaid) return

    setRedirectCountdown(REDIRECT_SECONDS)

    redirectTimerRef.current = setInterval(() => {
      setRedirectCountdown((prev) => {
        if (prev <= 1) {
          if (redirectTimerRef.current) {
            clearInterval(redirectTimerRef.current)
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => {
      if (redirectTimerRef.current) {
        clearInterval(redirectTimerRef.current)
      }
    }
  }, [isPaid])

  useEffect(() => {
    if (isPaid && redirectCountdown === 0) {
      handleRedirect()
    }
  }, [isPaid, redirectCountdown, handleRedirect])

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader />
      </div>
    )
  }

  if (isServerExpired) {
    return (
      <PaymentExpiredPage
        orderCode={code}
        onBack={() => router.push('/')}
      />
    )
  }

  const isCountdownExpired = countdown.isExpired

  return (
    <div className="bg-[#FFF8F5] w-full py-3">
      <div className="container-page py-3">
        <div className="flex flex-col gap-4 md:flex-row md:gap-6">
          <div className="flex w-full flex-col gap-4 md:w-[320px]">
            <CountdownTimer
              minutes={countdown.minutes}
              seconds={countdown.seconds}
              isExpired={isCountdownExpired}
            />

            <OrderInfoCard orderCode={code} amount={amount} />

            {!isMobile && (
              isPaid ? (
                <button
                  type="button"
                  onClick={handleRedirect}
                  className="text-sm font-medium text-[#EB5E25] hover:underline"
                >
                  {`Sẽ điều hướng sau: ${redirectCountdown} giây`}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => router.push('/')}
                  className="text-sm font-medium text-[#EB5E25] hover:underline"
                >
                  Quay về
                </button>
              )
            )}
          </div>

          <div className="flex flex-1 flex-col gap-4">
                <QRCodeSection
                  qrData={qrData}
                  isExpired={isCountdownExpired}
                  isInvalid={isTokenMismatch}
                  isPaid={isPaid}
                  amount={amount}
                  orderCode={code}
                />
                {isMobile && (
                  isPaid ? (
                    <button
                      type="button"
                      onClick={handleRedirect}
                      className="text-sm font-medium text-[#EB5E25] hover:underline p-2.5"
                    >
                      {`Sẽ điều hướng sau: ${redirectCountdown} giây`}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => router.push('/checkout')}
                      className="text-sm font-medium text-[#EB5E25] hover:underline p-2.5"
                    >
                      Quay về
                    </button>
                  )
                )}
          </div>
        </div>
      </div>
    </div>
  )
}
