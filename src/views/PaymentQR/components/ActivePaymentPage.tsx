'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { Loader } from '@/components/loading/loading'
import DirectModal from '@/components/modal/directModal'
import { useCountdown } from '@/hook/useCountdown'
import { useIsMobile } from '@/hook/useIsMobile'
import { usePaymentPolling } from '@/hook/usePaymentPolling'
import { RemoveCart, RemoveCartByNow } from '@/lib/helper'
import {
    clearBuyNowItem,
    clearCart,
} from '@/redux/store/slices/cart/cat.reducer'
import { RootState } from '@/redux/store/store'

import PaymentExpiredPage from './PaymentExpiredPage'
import PaymentMainContent from './PaymentMainContent'
import PaymentSidebar from './PaymentSidebar'

const COUNTDOWN_DURATION = 10 * 60
const REDIRECT_SECONDS = 5

type ActivePaymentPageProps = {
  qr: string
  code: string
  amount: number
  token: string
  qrCodeFromRedux: string
  isTokenMismatch: boolean
}

export default function ActivePaymentPage(props: ActivePaymentPageProps) {
    const {
        qr,
        code,
        amount,
        token,
        qrCodeFromRedux,
        isTokenMismatch,
    } = props;
    const router = useRouter()
    const dispatch = useDispatch()

    const isMobile = useIsMobile(768)
    const countdown = useCountdown(COUNTDOWN_DURATION)

    const user = useSelector((state: RootState) => state.auth.user)
    const checkoutSource = useSelector((state: RootState) => state.cart.checkoutSource)

    const [showModal, setShowModal] = useState(false)
    const [redirectCountdown, setRedirectCountdown] = useState(REDIRECT_SECONDS)

    const redirectTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)

    const { data: pollingData } = usePaymentPolling(isTokenMismatch ? undefined : code, isTokenMismatch ? undefined : token)

    const qrData = qrCodeFromRedux || qr
    const isPaid = pollingData?.isPaid
    const isServerExpired = pollingData?.isExpired
    const isLoading = !isTokenMismatch && pollingData === null
    const isCountdownExpired = countdown.isExpired

    const redirectUrl = user ? `/account?tab=orders&orderCode=${code}` : `/tracking-order?orderCode=${code}`

    const handleRedirect = useCallback(() => {
        router.replace(redirectUrl)
    }, [router, redirectUrl])

    const handleOpenModal = () => {
        setShowModal(true)
    }

    const handleCloseModal = () => {
        setShowModal(false)
    }

    const handleBack = () => {
        if (isPaid) {
            router.replace(redirectUrl)
        } else if (user) {
            router.push(`/account?tab=orders&orderCode=${code}`)
        } else {
            router.push('/cart')
        }

        setShowModal(false)
    }

    useEffect(() => {
        if (!isPaid) 
            return

        if (checkoutSource === 'buy_now') {
            dispatch(clearBuyNowItem())
            RemoveCartByNow()
            return
        }

        dispatch(clearCart())
        RemoveCart()
    }, [isPaid, checkoutSource, dispatch])

    useEffect(() => {
        if (!isPaid) 
            return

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

    return (
        <>
            <div className="w-full bg-[#FFF8F5] py-3">
                <div className="container-page py-3">
                <div className="flex flex-col gap-4 md:flex-row md:gap-6">
                    <PaymentSidebar
                        minutes={countdown.minutes}
                        seconds={countdown.seconds}
                        isExpired={isCountdownExpired}
                        orderCode={code}
                        amount={amount}
                        isPaid={isPaid}
                        redirectCountdown={redirectCountdown}
                        onRedirect={handleRedirect}
                        onBack={handleOpenModal}
                    />

                    <PaymentMainContent
                        qrData={qrData}
                        isExpired={isCountdownExpired}
                        isInvalid={isTokenMismatch}
                        isPaid={isPaid}
                        amount={amount}
                        orderCode={code}
                        redirectCountdown={redirectCountdown}
                        onRedirect={handleRedirect}
                        onBack={() => handleOpenModal}
                    />
                </div>
                </div>
            </div>

            <DirectModal
                isOpen={showModal}
                isUser={Boolean(user)}
                onClose={handleCloseModal}
                onBack={handleBack}
            />
        </>
  )
}