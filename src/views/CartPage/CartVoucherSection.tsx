'use client';

interface CartVoucherSectionProps {
  value: string;
  onChange: (value: string) => void;
  onApply: () => void;
  error: string | null;
  success: { code: string; discountAmount: number } | null;
  onDismissSuccess: () => void;
  formatVnd: (value: number) => string;
}

export function CartVoucherSection({
  value,
  onChange,
  onApply,
  error,
  success,
  onDismissSuccess,
  formatVnd,
}: CartVoucherSectionProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      <h3 className="font-sans font-medium text-[#0A0A0A] text-sm pb-3 mb-3 border-b border-gray-200">
        Mã giảm giá
      </h3>
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Nhập mã voucher (nếu có)"
            className={`flex-1 rounded-lg border px-3 py-2 text-sm font-sans placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#EB5E25]/30 focus:border-[#EB5E25] ${
              error ? 'border-red-500' : 'border-gray-200'
            }`}
          />
          <button
            type="button"
            onClick={onApply}
            className="rounded-lg bg-white text-[#EB5E25] border border-[#EB5E25] font-sans text-sm font-medium px-4 py-2 whitespace-nowrap hover:bg-[#EB5E25]/5"
          >
            Áp dụng
          </button>
        </div>
        {error && <p className="text-red-500 text-sm font-sans">{error}</p>}
        {success && (
          <div className="flex gap-2 rounded-lg bg-green-50 border border-green-200 px-3 py-2 text-sm text-green-800">
            <span className="font-sans">
              {success.code} — Đã áp dụng giảm {formatVnd(success.discountAmount)}
            </span>
            <button
              type="button"
              onClick={onDismissSuccess}
              className="shrink-0 p-0.5 text-gray-600 hover:text-gray-900"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
