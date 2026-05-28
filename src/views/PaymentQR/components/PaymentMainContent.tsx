'use client';
import QRCodeSection from './QRCodeSection'
import PaymentRedirectButton from './PaymentRedirectButton'

type Props = {
    qrData: string
    isExpired: boolean
    isInvalid: boolean
    isPaid?: boolean
    amount: number
    orderCode: string
    redirectCountdown: number
    onRedirect: () => void
    onBack: () => void
}

export default function PaymentMainContent(props: Props) {
    const {
    qrData,
        isExpired,
        isInvalid,
        isPaid,
        amount,
        orderCode,
        redirectCountdown,
        onRedirect,
        onBack,
    } = props;
    return (
        <div className="flex flex-1 flex-col gap-4">
            <QRCodeSection
                qrData={qrData}
                isExpired={isExpired}
                isInvalid={isInvalid}
                isPaid={isPaid}
                amount={amount}
                orderCode={orderCode}
            />

            <div className="block md:hidden">
                <PaymentRedirectButton
                    isPaid={isPaid}
                    redirectCountdown={redirectCountdown}
                    onRedirect={onRedirect}
                    onBack={onBack}
                    className="p-2.5"
                />
            </div>
        </div>
    )
}   