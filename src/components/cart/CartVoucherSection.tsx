'use client';

import { useState } from 'react';
import { Ticket, ChevronRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { UseFormRegister, UseFormSetValue, UseFormTrigger, FieldErrors } from 'react-hook-form';
import { appImages } from '@/constants/appInfo';
import Image from 'next/image';

import { formatVnd } from '@/views/CartPage/utils';


interface CartVoucherSectionProps {
  register: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
  trigger: UseFormTrigger<any>;
  errors: FieldErrors;
  success: { code: string; discountAmount: number } | null;
  onDismissSuccess: () => void;
  onSubmit: () => void;
  formatVnd: (value: number) => string;
}

export function CartVoucherSection({
  register,
  setValue,
  trigger,
  errors,
  success,
  onDismissSuccess,
  onSubmit,
  formatVnd,
}: CartVoucherSectionProps) {
  const [voucherOpen, setVoucherOpen] = useState(false);

  const handleSelectVoucher = async (code: string) => {
    setValue('voucherCode', code, { shouldValidate: true, shouldDirty: true });
    setVoucherOpen(false);

    const isValid = await trigger('voucherCode');
    if (isValid) {
      onSubmit();
    }
  };

  const error = errors.voucherCode?.message as string | undefined;

  return (
    <div className="bg-white !rounded-[8px] border !px-4 !py-3 border-gray-200 shadow-sm w-full h-fit">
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
          <div className="flex gap-2 w-fit max-w-full items-center rounded-lg bg-green-50 border border-green-200 px-3 py-2.5 text-sm mt-4">
            <div className="font-sans flex-1 truncate">
              <p className="font-semibold text-green-800 truncate">{success.code}</p>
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

        <button
          type="button"
          onClick={() => setVoucherOpen(true)}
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
        </button>
      </div>
    </div>
  );
}
