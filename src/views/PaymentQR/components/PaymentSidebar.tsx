'use client';
import CountdownTimer from './CountdownTimer'
import OrderInfoCard from './OrderInfoCard'
import PaymentRedirectButton from './PaymentRedirectButton'

type Props = {
    minutes: number
    seconds: number
    isExpired: boolean
    orderCode: string
    amount: number
    isPaid?: boolean
    redirectCountdown: number
    onRedirect: () => void
    onBack: () => void
}

export default function PaymentSidebar(props: Props) {
    const {
        minutes,
        seconds,
        isExpired,
        orderCode,
        amount,
        isPaid,
        redirectCountdown,
        onRedirect,
        onBack,
    } = props
    return (
        <div className="flex w-full flex-col gap-4 md:w-[320px]">
            <CountdownTimer
                minutes={minutes}
                seconds={seconds}
                isExpired={isExpired}
            />

            <OrderInfoCard orderCode={orderCode} amount={amount} />

            <div className="hidden md:block">
                <PaymentRedirectButton
                    isPaid={isPaid}
                    redirectCountdown={redirectCountdown}
                    onRedirect={onRedirect}
                    onBack={onBack}
                />
            </div>
        </div>
    )
    }