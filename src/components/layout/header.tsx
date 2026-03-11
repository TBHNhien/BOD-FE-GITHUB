'use client';

import { appImages } from "@/constants/appInfo";
import { useIsMobile } from "@/hook/useIsMobile";
import { openLogin } from "@/redux/store/slices/auth/authModal.reducer";
import { AppDispatch, RootState } from "@/redux/store/store";
import { Bell, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import UserMenu from "../auth/UserMenu";
import { signOut } from "next-auth/react";
import { logOut } from "@/redux/store/slices/auth/authSlice.reducer";
import { User } from "@/interface/auth";
import { useState } from "react";
import AddressModal from "../address/AddressModal";
import { Button } from "../ui/button";
import { getSelectedAddress } from "@/lib/helper";

export default function Header() {
  const isMobile = useIsMobile()
  const dispatch = useDispatch<AppDispatch>();
  const pathName = usePathname();
  const isAffiliatePage = pathName.includes("/affiliate");
  const router = useRouter();
  const [openAddressModal, setOpenAddressModal] = useState(false);

  const [value, setValue] = useState("");

  const auth: User = useSelector((state: RootState) => state.auth.user);
  const address = getSelectedAddress();

  const handleShowModalLogin = () => {
    dispatch(openLogin());
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && value.trim()) {
      router.push(`/product-list/${encodeURIComponent(value.trim())}`);
    }
  };

  const handleLogOut = async() => {
    await signOut({ callbackUrl: `/` });
    dispatch(logOut(null)); 
    window.location.reload();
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
                width={40}
                height={40}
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
              {
                !auth ? (
                  <button
                    className="h-10 px-3 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] text-[#EB5E25] text-xs md:text-sm font-medium whitespace-nowrap"
                    onClick={handleShowModalLogin}
                  >
                    Đăng nhập/Đăng ký
                  </button>
                ) :(
                  <UserMenu 
                    name={auth.fullName}
                    avatar={auth.avatar}
                    onLogOut={handleLogOut}
                  />
                )
              }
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
        <div className="w-full flex flex-col px-4">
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
                <div className="flex-1 min-w-0 max-w-[512px]  h-[40px] rounded-[8px] border border-[#E5E5E5] px-3 flex items-center bg-white">
                  <Image
                    src={appImages.iconSearch}
                    alt="search"
                    className="w-4 h-4 opacity-60"
                  />

                  <input
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Nhập sản phẩm bạn muốn tìm..."
                    className="flex-1 min-w-0 ml-2 outline-none bg-transparent text-sm placeholder:text-[#737373] text-[#0A0A0A] leading-5"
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
                {!auth ? (
                  <div className="w-40 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5]">
                    <div className="w-full h-full flex items-center justify-center cursor-pointer">
                      <button
                        className="flex items-center text-[#EB5E25] cursor-pointer text-xs md:text-sm font-medium hover:opacity-95"
                        onClick={handleShowModalLogin}
                      >
                        Đăng nhập/Đăng ký
                      </button>
                    </div>
                  </div>
                ): (
                  <UserMenu 
                      name={auth.fullName}
                      avatar={auth.avatar}
                      onLogOut={handleLogOut}
                    />
                )}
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
          <div className="w-full flex flex-col px-4">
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
                      className="w-4 h-4 opacity-60"
                    />

                    <input
                      type="text"
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Nhập sản phẩm bạn muốn tìm..."
                      className="flex-1 min-w-0 ml-2 outline-none bg-transparent text-sm placeholder:text-[#737373] text-[#0A0A0A] leading-5"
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
                  {!auth ? (
                    <div className="w-40 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5]">
                      <div className="w-full h-full flex items-center justify-center cursor-pointer">
                        <button
                          className="flex items-center text-[#EB5E25] cursor-pointer text-sm font-medium hover:opacity-95"
                          onClick={handleShowModalLogin}
                        >
                          Đăng nhập/Đăng ký
                        </button>
                      </div>
                    </div>
                  ): (
                    <UserMenu 
                      name={auth.fullName}
                      avatar={auth.avatar}
                      onLogOut={handleLogOut}
                    />
                  )}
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
                  <p className="text-[#0A0A0A] font-normal font-nunito shrink-0">Giao đến:</p>
                  {address ? (
                    <>
                      <h4 className="text-[#0A0A0A] font-bold break-words min-w-0">
                        {address}
                      </h4>
                      <Button
                        onClick={() => setOpenAddressModal(true)}
                        className="text-[#EB5E25] !p-0 font-medium hover:opacity-95 shrink-0 bg-transparent hover:bg-transparent"
                      >
                        Thay đổi
                      </Button>
                    </>
                  ) : (
                    <Button
                      onClick={() => setOpenAddressModal(true)}
                      className="text-[#EB5E25] !p-0 font-medium hover:opacity-95 shrink-0 bg-transparent hover:bg-transparent"
                    >
                      Thêm địa chỉ
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </header>
      <AddressModal 
        isOpen={openAddressModal}
        onClose={() => setOpenAddressModal(prev => !prev)}
      />
    </>
  )
}
