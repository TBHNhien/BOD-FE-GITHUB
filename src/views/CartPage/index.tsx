'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useIsMobile } from '@/hook/useIsMobile';

export default function CartPage() {
  const isMobile = useIsMobile(1024);
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isNarrowScreen = windowWidth > 0 && windowWidth <= 375;

  return (
    <div
      className={`bg-[#F8F8F8] min-h-[55vh] ${isNarrowScreen ? 'w-[343px] mx-auto' : 'w-full'}`}
    >
      <div
        className={`w-full max-w-[1280px] mx-auto ${isMobile ? 'py-4 px-3' : 'py-6 px-4'}`}
      >
        <nav
          className={`flex items-center gap-2 text-gray-500 ${isMobile ? 'text-xs mb-4' : 'text-sm mb-6'}`}
        >
          <Link href="/" className="transition-colors">
            Trang chủ
          </Link>
          <span>&gt;</span>
          <span className="text-[#0A0A0A] font-medium">Giỏ hàng</span>
        </nav>

        <div
          className={`bg-white rounded-xl border border-gray-200 shadow-sm ${isMobile ? 'p-5' : 'p-8'}`}
        >
          <div className="flex flex-col items-center justify-center">
            <div
              className={`relative ${isMobile ? 'w-16 h-16 mb-4' : 'w-24 h-24 mb-5'}`}
            >
              <Image
                src="/images/icon/EmptyCartIcon.png"
                alt="Giỏ hàng trống"
                width={isMobile ? 64 : 96}
                height={isMobile ? 64 : 96}
                className="object-contain w-full h-full"
              />
            </div>
            <p
              className={`font-semibold text-[#0A0A0A] font-sans text-center ${isMobile ? 'text-sm' : 'text-base'}`}
            >
              Chưa có sản phẩm nào trong giỏ hàng
            </p>
            <p
              className={`text-gray-500 text-center font-sans ${isMobile ? 'text-xs mt-1' : 'text-sm mt-0'}`}
            >
              Về trang chủ để chọn mua sản phẩm bạn nhé!!
            </p>
            <Link
              href="/"
              className={`rounded-[8px] bg-[#EB5E25] text-white font-sans mt-5 ${isMobile ? 'px-6 py-2 text-sm' : 'px-8 py-2.5'}`}
            >
              Khám phá ngay
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
