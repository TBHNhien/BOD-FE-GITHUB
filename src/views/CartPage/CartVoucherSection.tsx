'use client';

interface CartVoucherSectionProps {
  value: string;
  onChange: (value: string) => void;
  onApply: () => void;
}

export function CartVoucherSection({ value, onChange, onApply }: CartVoucherSectionProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      <h3 className="font-sans font-medium text-[#0A0A0A] text-sm pb-3 mb-3 border-b border-gray-200">
        Mã giảm giá
      </h3>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Nhập mã voucher (nếu có)"
          className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-sans placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#EB5E25]/30 focus:border-[#EB5E25]"
        />
        <button
          type="button"
          onClick={onApply}
          className="rounded-lg bg-white text-[#EB5E25] border border-[#EB5E25] font-sans text-sm font-medium px-4 py-2 whitespace-nowrap hover:bg-[#EB5E25]/5"
        >
          Áp dụng
        </button>
      </div>
    </div>
  );
}
