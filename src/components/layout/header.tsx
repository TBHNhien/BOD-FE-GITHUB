'use client';

import { appImages } from "@/constants/appInfo";
import { useIsMobile } from "@/hook/useIsMobile";
import Image from "next/image";
import Link from "next/link";
import { Bell, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "../modal/confirmModal";
import { useRouter } from "next/navigation";
import LoginModal from "../auth/LoginModal";
import { usePathname } from "next/navigation";

export default function Header() {
  const [openLoginModal, setOpenLoginModal] = useState(false)
  const [openRegisterModal, setOpenRegisterModal] = useState(false)
  const isMobile = useIsMobile()

  const pathName = usePathname();
  const isAffiliatePage = pathName.includes("/affiliate");

  const handleCloseLoginModal = () => {
    setOpenLoginModal(false)
  }

  const handleCloseRegisterModal = () => {
    setOpenRegisterModal(false)
  }

  const onSwitch = () => {
    setOpenRegisterModal(!openRegisterModal)
    setOpenLoginModal(!openLoginModal)
  }


  return (
    <header className="w-full border-b border-[#E5E5E5] overflow-x-hidden bg-white">
      {isMobile ? (
        <div className="w-full">
          <div className="w-full px-3 py-2 flex items-center justify-between gap-2 border-b border-[#E5E5E5]">
            <Link href="/" className="cursor-pointer">
              <Image
                alt="logo"
                src={appImages.logoMebiFarm}
                width={64}
                height={64}
              />
            </Link>
            <div className="flex items-center gap-2 shrink-0">
              <button className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center">
                <Bell className="w-4 h-4 text-[#EB5E25]" />
              </button>
              {!isAffiliatePage && (
                <Link
                  href="/cart"
                  className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center"
                >
                  <ShoppingCart className="w-4 h-4 text-[#EB5E25]" />
                </Link>
              )}
              <button
                className="h-10 px-3 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] text-[#EB5E25] text-sm font-medium whitespace-nowrap"
                onClick={() => setOpenLoginModal(true)}
              >
                Đăng nhập/Đăng ký
              </button>
            </div>
          </div>

          {!isAffiliatePage && (
            <div className="w-full px-3 py-2 border-b border-[#E5E5E5]">
              <div className="flex gap-1 items-center text-sm min-w-0">
                <div className="w-[16px] h-[16px] shrink-0">
                  <Image src={appImages.iconMapPin} alt="icon-map-pin" />
                </div>
                <p className="text-[#0A0A0A] font-normal shrink-0">Giao đến:</p>
                <Link href="#" className="text-[#EB5E25] font-medium truncate">
                  Thêm địa chỉ
                </Link>
              </div>
            </div>
          )}

          <div className="w-full px-3 py-2 border-b border-[#E5E5E5]">
            <div className="w-full h-[40px] rounded-[10px] border border-[#E5E5E5] px-3 flex items-center bg-white">
              <Image
                src={appImages.iconSearch}
                alt="search"
                className="w-4 h-4 opacity-60"
              />
              <input
                type="text"
                placeholder="Nhập sản phẩm bạn muốn tìm..."
                className="flex-1 min-w-0 ml-2 outline-none bg-transparent text-sm placeholder:text-gray-400"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full flex flex-col">
          <div className="w-full border-b border-[#E5E5E5]">
            <div className="w-full max-w-[1280px] mx-auto px-3 sm:px-4 lg:px-0 py-2 sm:py-3 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between sm:items-center">
              <div className="w-full min-w-0 flex items-center justify-between gap-2 sm:w-[45%]">
                <Link href="/" className="cursor-pointer">
                  <Image
                    alt="logo"
                    src={appImages.logoMebiFarm}
                    width={64}
                    height={64}
                  />
                </Link>
              </div>

              <div className="w-full sm:w-[55%] h-auto sm:h-[50px] flex gap-2 sm:gap-3 items-center min-w-0">
                <div className="flex-1 min-w-0 h-[40px] rounded-[8px] border border-[#E5E5E5] px-3 flex items-center bg-white">
                  <Image
                    src={appImages.iconSearch}
                    alt="search"
                    className="w-3 h-3 opacity-60"
                  />

                  <input
                    type="text"
                    placeholder="Nhập sản phẩm bạn muốn tìm..."
                    className="flex-1 min-w-0 ml-2 outline-none bg-transparent text-sm placeholder:text-gray-400"
                  />
                </div>

                <div className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center">
                  <Image
                    src={appImages.iconBell}
                    alt="icon-bell"
                    width={16}
                    height={16}
                  />
                </div>
                {!isAffiliatePage && (
                  <Link
                    href="/cart"
                    className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center"
                  >
                    <ShoppingCart className="w-4 h-4 text-[#EB5E25]" />
                  </Link>
                )}
                <div className="w-40 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5]">
                  <div className="w-full h-full flex items-center justify-center cursor-pointer">
                    <button
                      className="flex items-center text-[#EB5E25] text-sm font-medium hover:opacity-95"
                      onClick={() => setOpenLoginModal(true)}
                    >
                      Đăng nhập/Đăng ký
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {!isAffiliatePage && (
            <div className="w-full max-w-[1280px] mx-auto px-3 sm:px-4 lg:px-0 py-2 sm:py-3">
              <div className="flex gap-1 items-center text-xs sm:text-sm flex-wrap min-w-0">
                <div className="w-[16px] h-[16px] shrink-0">
                  <Image
                    src={appImages.iconMapPin}
                    alt="icon-map-pin"
                  />
                </div>
                <p className="text-[#0A0A0A] font-normal shrink-0">Giao đến:</p>
                {/* <h4 className="text-[#0A0A0A] font-bold break-words min-w-0">
                  Ấp Bắc, Tân bình, phường Tân Bình, Tphcm.
                </h4>
                <Link
                  href="#"
                  className="text-[#EB5E25] font-medium hover:opacity-95 shrink-0"
                >
                  Thay đổi
                </Link> */}
                <Link
                  href="#"
                  className="text-[#EB5E25] font-medium hover:opacity-95 shrink-0"
                >
                  Thêm địa chỉ
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {
        openLoginModal && (
          <LoginModal
            onClose={() => handleCloseLoginModal()}
            onSwitchToRegister={() => onSwitch() }
          />
        )
      }
      {
        openRegisterModal && (
          <RegisterModal
            onClose={() => handleCloseRegisterModal()}
            onSwitchToLogin={() => onSwitch()}
          />
        )
      }
    </header>
  )
}
