'use client';

import { appImages } from "@/constants/appInfo";
import Image from "next/image";
import { ProductSearch } from "../search/ProductSearch";
import Link from "next/link";

export default function Header() {
  return (
    <header>
      <div className="w-full mx-auto h-[133px] flex flex-col">
        <div className="h-[67%] flex justify-between items-center">
          <div className="flex justify-between items-center w-[1280px] mx-auto">
            <div className="w-[50%]">
              <Image 
                alt="logo"
                src={appImages.logoMebiFarm}
                width={64}
                height={64}
              />
            </div>
            <div className="w-[50%] h-[50px] flex gap-3 items-center">
              <div className="flex-1 h-[40px] rounded-[8px] border border-[#E5E5E5] px-3 flex items-center bg-white">
                <Image
                  src={appImages.iconSearch}
                  alt="search"
                  className="w-3 h-3 opacity-60"
                />

                <input
                  type="text"
                  placeholder="Nhập sản phẩm bạn muốn tìm..."
                  className="flex-1 ml-2 outline-none bg-transparent text-sm placeholder:text-gray-400"
                />
              </div>
              <div className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5]">

              </div>
              <div className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5]">

              </div>
              <div className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5]">

              </div>
            </div>
          </div>
          <div className="border border-t-[#FF8500]">
          </div>
        </div>
        <div className="h-[33%] border border-t-[#E5E5E5]">
          <div className="w-[1280px] mx-auto h-full flex items-center">
            <div className="flex gap-1 items-center">
              <div className="w-[16px] h-[16px]">
                <Image 
                  src={appImages.iconMapPin}
                  alt="icon-map-pin"
                />
              </div>
              <p className="text-[#0A0A0A] font-normal text-sm">Giao đến: </p>
              <>
                <h4 className="text-[#0A0A0A] text-sm font-bold">Ấp Bắc, Tân bình, phường Tân Bình, Tphcm.</h4>
                <Link 
                  href="#" className="text-[#EB5E25] text-sm font-medium hover:opacity-95"
                >
                  Thay đổi
                </Link>
              </>
                {/* <Link 
                  href="#" className="text-[#EB5E25] text-sm font-medium hover:opacity-95"
                >
                  Thêm địa chỉ
                </Link> */}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
