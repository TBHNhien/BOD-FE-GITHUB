'use client';

import Link from 'next/link';
import Image from 'next/image';

export function CartEmpty() {
  return (
    <div className="bg-white !rounded-[8px] border border-gray-200 shadow-sm p-5 md:p-8">
      <div className="flex flex-col items-center justify-center">
        <div className="relative w-16 h-16 mb-4 md:w-24 md:h-24 md:mb-5">
          <Image
            src="/images/icon/EmptyCartIcon.png"
            alt="Giỏ hàng trống"
            width={64}
            height={64}
            className="object-contain w-full h-full md:w-96 md:h-96"
          />
        </div>
        <p className="font-semibold text-[#0A0A0A] font-sans text-center text-sm md:text-base">
          Chưa có sản phẩm nào trong giỏ hàng
        </p>
        <p className="text-gray-500 text-center font-sans text-xs mt-1 md:text-sm md:mt-0">
          Về trang chủ để chọn mua sản phẩm bạn nhé!!
        </p>
        <Link href="/" className="rounded-[8px] bg-[#EB5E25] text-white font-sans mt-5 px-6 py-2 text-sm md:px-8 md:py-2.5">
          Khám phá ngay
        </Link>
      </div>
    </div>
  );
}
