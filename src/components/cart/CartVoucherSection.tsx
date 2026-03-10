'use client';

import { useState } from 'react';
import { Ticket, ChevronRight, X } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import { UseFormRegister, UseFormSetValue, FieldErrors } from 'react-hook-form';
import { appImages } from '@/constants/appInfo';
import Image from 'next/image';
import { mockVouchers } from '@/data/cart/mockCartData';
import { formatVnd } from '@/views/CartPage/utils';

interface CartVoucherSectionProps {
  register: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
  errors: FieldErrors;
  success: { code: string; discountAmount: number } | null;
  onDismissSuccess: () => void;
  formatVnd: (value: number) => string;
}

export function CartVoucherSection({
  register,
  setValue,
  errors,
  success,
  onDismissSuccess,
  formatVnd,
}: CartVoucherSectionProps) {
  const [voucherOpen, setVoucherOpen] = useState(false);

  const handleSelectVoucher = (code: string) => {
    setValue('voucherCode', code);
    setVoucherOpen(false);
  };

  const error = errors.voucherCode?.message as string | undefined;

  return (
    <div className="bg-white !rounded-[8px] border !px-4 !py-3 border-gray-200 shadow-sm w-full h-fit lg:w-[400px]">
      <h3 className="font-sans font-medium text-[16px] text-[#000000] !pb-3 !px-4 border-b border-gray-200 -mx-4 ">
        Mã giảm giá
      </h3>
      <div className="flex flex-col gap-2 !py-2">
        <div className="flex gap-2 items-center">
          <div className="relative flex-1 min-w-0">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <Image
                src={appImages.iconSearch.src}
                alt="search"
                width={16}
                height={16}
                className="w-4 h-4 opacity-60"
                unoptimized
              />
            </div>
            <input
              type="text"
              {...register('voucherCode')}
              placeholder="Nhập mã voucher (nếu có)"
              className={`w-full !h-[40px] rounded-lg border px-10 py-2 text-sm font-sans placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#EB5E25]/30 focus:border-[#EB5E25] ${error ? 'border-red-500' : 'border-gray-200'}`}
            />
          </div>
          <button
            type="submit"
            className="!w-[87px] !h-[40px] shrink-0 rounded-lg bg-white text-[#EB5E25] border border-[#EB5E25] font-sans text-sm font-medium whitespace-nowrap hover:bg-[#EB5E25]/5"
          >
            Áp dụng
          </button>
        </div>
        {error && <p className="text-[#DC2626] text-sm font-sans">{error}</p>}
        {success && (
          <div className="flex gap-2 sm:w-[119px] items-center rounded-lg bg-green-50 border border-green-200 px-3 py-2.5 text-sm">
            <div className="font-sans flex-1">
              <p className="font-semibold text-green-800">{success.code}</p>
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
              'w-full !h-[40px] flex items-center gap-2 !rounded-[8px] !px-4 !py-2 text-left font-sans text-sm font-medium',
              'bg-[#FFF8F5] text-[#EB5E25] hover:bg-[#EB5E25]/15 transition-colors'
            )}
          >
            <Ticket className="w-4 h-4 shrink-0 text-[#EB5E25]" />
            <span className="flex-1">
              Chọn mã khuyến mãi
            </span>
            <ChevronRight
              className={cn(
                'w-4 h-4 shrink-0 text-[#EB5E25] transition-transform',
                voucherOpen && 'rotate-180'
              )}
            />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="pt-2 space-y-2">
              {mockVouchers.filter(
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
