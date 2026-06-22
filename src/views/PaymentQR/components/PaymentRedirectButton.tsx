'use client';
type Props = {
    isPaid?: boolean
    redirectCountdown: number
    onRedirect: () => void
    onBack: () => void
    className?: string
}

export default function PaymentRedirectButton(props: Props) {
    const {
        isPaid,
        redirectCountdown,
        onRedirect,
        onBack,
        className = '',
    } = props;
    return (
        <button
            type="button"
            onClick={isPaid ? onRedirect : onBack}
            className={`text-sm font-medium text-[#EB5E25] hover:underline ${className}`}
        >
            {isPaid ? `Sẽ điều hướng sau: ${redirectCountdown} giây` : 'Quay về'}
        </button>
    )
}