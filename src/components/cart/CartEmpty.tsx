'use client';

import Link from 'next/link';
import Image from 'next/image';

export function CartEmpty() {
  return (
    <div className="bg-white w-full max-w-[1280px] rounded-[8px] border border-gray-200 shadow-sm min-h-[268px] flex flex-col items-center justify-center p-4 gap-4">
      <div className="relative w-[102px] h-[102px]">
        <Image
          src="/images/icon/EmptyCartIcon.png"
          alt="Giỏ hàng trống"
          width={102}
          height={102}
          className="object-contain w-full h-full"
        />
      </div>
      <div className="flex flex-col items-center justify-center gap-1">
        <p className="font-semibold text-[#0A0A0A] font-sans text-center text-sm md:text-base">
          Chưa có sản phẩm nào trong giỏ hàng
        </p>
        <p className="text-gray-500 text-center font-sans text-xs md:text-sm">
          Về trang chủ để chọn mua sản phẩm bạn nhé!!
        </p>
      </div>
      <Link href="/" className="flex items-center justify-center w-[131px] h-[40px] rounded-md bg-[#EB5E25] text-white font-sans text-sm shadow-[0_1px_2px_-1px_#0000001A,0_1px_3px_0_#0000001A] transition-colors hover:bg-orange-600">
        Khám phá ngay
      </Link>
    </div>
  );
}
