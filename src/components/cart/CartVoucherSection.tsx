'use client';

import { useState } from 'react';
import { Ticket, ChevronDown, X } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

interface CartVoucherSectionProps {
  value: string;
  onChange: (value: string) => void;
  onApply: () => void;
  onApplyWithCode: (code: string) => void;
  error: string | null;
  success: { code: string; discountAmount: number } | null;
  onDismissSuccess: () => void;
  formatVnd: (value: number) => string;
}

const AVAILABLE_VOUCHERS = [
  { code: 'GIAM20%', description: 'Giảm ngay 20% cho đơn hàng từ 100.000đ' },
];

export function CartVoucherSection({
  value,
  onChange,
  onApply,
  onApplyWithCode,
  error,
  success,
  onDismissSuccess,
  formatVnd,
}: CartVoucherSectionProps) {
  const [voucherOpen, setVoucherOpen] = useState(false);

  const handleSelectVoucher = (code: string) => {
    if (onApplyWithCode) {
      onApplyWithCode(code);
      setVoucherOpen(false);
    } else {
      onChange(code);
      onApply();
      setVoucherOpen(false);
    }
  };

  return (
    <div className="bg-white !rounded-[8px] border border-gray-200 shadow-sm p-4">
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
          <div className="flex gap-2 items-center rounded-lg bg-green-50 border border-green-200 px-3 py-2.5 text-sm">
            <div className="font-sans flex-1">
              <p className="font-semibold text-green-800">{success.code}</p>
              <p className="text-gray-600 mt-0.5">
                Giảm ngay 20% cho đơn hàng từ 100.000₫
              </p>
            </div>
            <button
              type="button"
              onClick={onDismissSuccess}
              className="shrink-0 p-1 rounded hover:bg-green-100 transition-colors"
              aria-label="Bỏ áp dụng voucher"
            >
              <X className="w-4 h-4 text-[#0A0A0A]" />
            </button>
          </div>
        )}

        <Collapsible open={voucherOpen} onOpenChange={setVoucherOpen}>
          <CollapsibleTrigger
            className={cn(
              'w-full flex items-center gap-2 rounded-lg px-3 py-3 text-left font-sans text-sm font-medium',
              'bg-[#FFF8F5] text-[#EB5E25] hover:bg-[#EB5E25]/15 transition-colors'
            )}
          >
            <Ticket className="w-4 h-4 shrink-0 text-[#EB5E25]" />
            <span className="flex-1">
              Có {AVAILABLE_VOUCHERS.length} voucher có thể sử dụng
            </span>
            <ChevronDown
              className={cn(
                'w-4 h-4 shrink-0 text-[#EB5E25] transition-transform',
                voucherOpen && 'rotate-180'
              )}
            />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="pt-2 space-y-2">
              {AVAILABLE_VOUCHERS.filter(
                (v) => !success || success.code !== v.code
              ).map((voucher) => (
                <button
                  key={voucher.code}
                  type="button"
                  onClick={() => handleSelectVoucher(voucher.code)}
                  className="w-full text-left rounded-lg bg-green-50 border border-green-200 px-3 py-2.5 text-sm hover:bg-green-100/80 transition-colors"
                >
                  <p className="font-sans font-semibold text-green-800">
                    {voucher.code}
                  </p>
                  <p className="font-sans text-gray-600 mt-0.5">
                    {voucher.description}
                  </p>
                </button>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
}
