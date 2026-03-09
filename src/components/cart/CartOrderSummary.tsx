'use client';

import Link from 'next/link';
import type { CartSummary } from '@/data/cart';

interface CartOrderSummaryProps {
  summary: CartSummary;
  formatVnd: (value: number) => string;
}

export function CartOrderSummary({ summary, formatVnd }: CartOrderSummaryProps) {
  return (
    <div className={`bg-white rounded-[8px] border border-gray-200 shadow-sm !px-4 !py-3 lg:w-[400px] w-full h-fit ${summary.discount > 0 ? 'lg:h-[230px]' : 'lg:h-[190px]'}`}>
      <h3 className="font-sans font-medium text-[16px] text-[#000000] !pb-3 border-b border-gray-200 -mx-4 px-4">
        Chi tiết thanh toán
      </h3>
      <div className="font-sans text-[16px]">
        <div className="flex justify-between text-[16px] !py-2 text-[#737373] ">
          <span>Tạm tính</span>
          <span>{formatVnd(summary.subtotal)}</span>
        </div>
        {summary.discount > 0 && (
          <div className="flex justify-between text-[16px] !py-2 text-[#737373] ">
            <span>Giảm giá</span>
            <span className="text-green-600 text-[16px]">- {formatVnd(summary.discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-[16px] font-semibold text-[#737373] !py-2 border-t border-gray-200">
          <span>Tổng tiền</span>
          <span className="text-[#EB5E25] text-[16px]">{formatVnd(summary.total)}</span>
        </div>
      </div>
      <Link
        href=""
        className="flex items-center justify-center w-full !h-[40px] rounded-[8px] bg-[#EB5E25] text-white font-sans text-sm font-medium !py-3 text-center hover:opacity-90"
      >
        Thanh toán
      </Link>
    </div>
  );
}
