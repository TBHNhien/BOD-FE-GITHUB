'use client';

import Link from 'next/link';
import type { CartSummary } from '@/data/cart';

interface CartOrderSummaryProps {
  summary: CartSummary;
  formatVnd: (value: number) => string;
}

export function CartOrderSummary({ summary, formatVnd }: CartOrderSummaryProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      <h3 className="font-sans font-semibold text-[#0A0A0A] text-sm pb-4 mb-4 border-b border-gray-200">
        Chi tiết thanh toán
      </h3>
      <div className="font-sans text-sm">
        <div className="flex justify-between text-gray-600 py-2">
          <span>Tạm tính</span>
          <span>{formatVnd(summary.subtotal)}</span>
        </div>
        <div className="flex justify-between text-gray-600 py-2">
          <span>Giảm giá sản phẩm</span>
          <span className="text-green-600">- {formatVnd(summary.discount)}</span>
        </div>
        <div className="flex justify-between font-semibold text-gray-600 pt-3 mt-3 border-t border-gray-200">
          <span>Tổng tiền</span>
          <span className="text-[#EB5E25]">{formatVnd(summary.total)}</span>
        </div>
      </div>
      <Link
        href=""
        className="mt-4 block w-full rounded-lg bg-[#EB5E25] text-white font-sans text-sm font-medium py-3 text-center hover:opacity-90"
      >
        Thanh toán
      </Link>
    </div>
  );
}
