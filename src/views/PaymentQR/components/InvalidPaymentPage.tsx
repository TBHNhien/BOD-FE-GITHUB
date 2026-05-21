'use client'

interface InvalidPaymentPageProps {
  message: string
  description: string
  onBack: () => void
}

export default function InvalidPaymentPage({ message, description, onBack }: InvalidPaymentPageProps) {
  return (
    <div className="bg-[#FFF8F5] w-full py-3">
      <div className="container-page flex min-h-[50vh] flex-col items-center justify-center gap-4 py-3">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FEE2E2]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-[#DC2626]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>

        <h2 className="text-lg font-bold text-[#0A0A0A]">
          {message}
        </h2>

        <p className="text-center text-sm text-[#737373]">
          {description}
        </p>

        <button
          type="button"
          onClick={onBack}
          className="mt-2 rounded-[8px] bg-[#EB5E25] px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Quay về trang chủ
        </button>
      </div>
    </div>
  )
}
