'use client';

import { getProductList } from "@/actions/product";
import { appImages } from "@/constants/appInfo";
import { useDebounce } from "@/hook/useDebounce";
import { useIsMobile } from "@/hook/useIsMobile";
import { AddressTamp, User } from "@/interface/auth";
import { ProductInterface } from "@/interface/product";
import { logoutUser } from "@/redux/store/slices/auth/auth.action";
import { openLogin, openVerifyPhone } from "@/redux/store/slices/auth/authModal.reducer";
import { AppDispatch, RootState } from "@/redux/store/store";
import { ShoppingCart } from "lucide-react";
import { signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AddressModal from "../address/AddressModal";
import UpdateAddressModal from "../address/UpdateAddressModal";
import UserMenu from "../auth/UserMenu";
import { Button } from "../ui/button";
import ResultSearch from "./ResultSearch";
import NotificationMenu from "@/components/layout/notificationMenu";
import { fetchNotificationsAsync } from "@/redux/store/slices/notification/notification.action";
import { usePhoneConfirmed } from "@/hook/usePhoneConfirmed";

export default function Header() {
  const isMobile = useIsMobile()
  const dispatch = useDispatch<AppDispatch>();
  const isPhoneConfirmed = usePhoneConfirmed();
  const pathName = usePathname();
  const isAffiliatePage = pathName.includes("/affiliate");
  const isAffiliateProgram = pathName.includes("/affiliate-program");
  const router = useRouter();
  const cartRef = useRef<HTMLDivElement | null>(null);

  const [value, setValue] = useState("");
  const [openAddressModal, setOpenAddressModal] = useState(false);
  const [guestAddress, setGuestAddress] = useState<any | null>(null);
  const [openUpdateAddressModal, setOpenUpdateAddressModal] = useState(false);
  const [valueSearch, setValueSearch] = useState<ProductInterface[]>([]);
  const [isOpenSearch, setIsOpenSearch] = useState(false);
  const [isLoadingSearch, setIsLoadingSearch] = useState(false);
  const debounce = useDebounce(value, 300);

  const auth: User = useSelector((state: RootState) => state.auth.user);
  const addressTamp: AddressTamp = useSelector((state:RootState) => state.auth.guestAddress);
  const cartItem = useSelector((state: RootState) => state.cart.data.products);
  const notificationList = useSelector((state: RootState) => state.notification.notificationList);
  const notificationLoading = useSelector((state: RootState) => state.notification.loading);
  const notificationInitialized = useSelector((state: RootState) => state.notification.initialized);

  const searchParams = useSearchParams();
  const fromApp = searchParams.get("from_app") === "1";
  const platform = searchParams.get("platform"); 

  const isAppView = fromApp && !!platform;
  const total = cartItem.length;

  useEffect(() => {
    if (auth) {
      setGuestAddress(null);
      return;
    }
    setGuestAddress(addressTamp);
  }, [auth, openAddressModal, openUpdateAddressModal, addressTamp]);

  const handleShowModalLogin = () => {
    dispatch(openLogin());
  }

  const searchProducts = async (kw: string) => {
    const keyword = kw.trim();
    if (!keyword) {
      setIsLoadingSearch(false);
      return;
    }

    try {
      setIsLoadingSearch(true);
      const res = await getProductList(1, 5, undefined, undefined, undefined, keyword);
      if (res) {
        setValueSearch(res?.data?.items || []);
        setIsOpenSearch(true);
      }
    } finally {
      setIsLoadingSearch(false);
    }
  };
  // const fetchNotification = async () => {
  //   if (!auth?.id) return;
  //   if (notificationInitialized || notificationLoading) return;
  //   try {
  //     await dispatch(fetchNotificationsAsync({ page: 1, page_size: 10 })).unwrap();
  //   } catch (error) {
  //     console.error("Failed to fetch notifications", error);
  //   }
  // };

  // useEffect(() => {
  //   fetchNotification();
  // }, [auth?.id, notificationInitialized, notificationLoading]);

  const handleSearch = () => {
    if (!value.trim()) return;
    setIsOpenSearch(false);
    router.push(`/product-list?kw=${encodeURIComponent(value.trim())}`);
  };

  const handleSearchOnEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleSearchValueChange = (nextValue: string) => {
    setValue(nextValue);
    if (!nextValue.trim()) {
      setIsOpenSearch(false);
      setValueSearch([]);
      setIsLoadingSearch(false);
    }
  };

  const handleLogOut = async() => {
    dispatch(logoutUser());
    const res = await signOut({
      redirect: false,
      callbackUrl: '/',
    });
    router.replace(res.url || '/');
  }
  useEffect(() => {
    (window as any).__cartRef = cartRef;
  }, []);

  useEffect(() => {
    const keyword = debounce.trim();

    if (!keyword) {
      setValueSearch([]);
      setIsOpenSearch(false);
      return;
    }

    searchProducts(keyword);
  }, [debounce]);

  const handleShowAddressModal = () => {
    if (isPhoneConfirmed) {
      setOpenAddressModal(true)
    } else {
      dispatch(openVerifyPhone())
    }
  }

  const handleShowUpdateAddressModal = () => {
    if(!auth){
      setOpenAddressModal(true)
    } else {
      if (isPhoneConfirmed) {
        setOpenUpdateAddressModal(true)
      } else {
        dispatch(openVerifyPhone())
      }
    }
  }

  const displayAddress = !!auth ? auth?.defaultAddress : guestAddress;
  const hasAddress = !!displayAddress?.fullAddress?.trim();
  return !isAppView ? (
    <>
      <header className="w-full lg:border-b lg:border-[#E5E5E5] overflow-x-hidden bg-white">
        {isMobile ? (
          <div className="w-full">
            <div className="w-full px-4 py-2 flex items-center justify-between gap-3 border-b border-[#E5E5E5] shrink-0">
              <Link href="/" className="cursor-pointer">
                <Image
                  alt="logo"
                  src={appImages.logoMebiFarm}
                  width={40}
                  height={40}
                />
              </Link>
              <div className="flex items-center gap-3 shrink-0">
                <Link
                    href="/about"
                    className="h-8 md:h-10 relative inline-flex items-center justify-center text-sm font-medium text-[#EB5E25]  py-2 px-4 rounded-[8px] border border-[#EB5E25] overflow-hidden"
                  >
                    <span className="text-[12px] leading-4 relative z-10 group-hover:text-white transition-colors duration-300">
                      Khám phá Mebi Farm
                    </span>
                  </Link>
                <Link href="/tracking-order" className="w-8 h-8 md:w-10 md:h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center">
                  <Image 
                    src={appImages.iconFileSearch}
                    alt="icon-file"
                    width={16}
                    height={16}
                  />
                </Link>
                  {
                  // auth ? (
                  //   <div ref={cartRef} className="relative w-8 h-8">
                  //     <Link href="/cart" className="w-8 h-8 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center">
                  //       <ShoppingCart className="w-4 h-4 text-[#EB5E25]" />
                  //     </Link>
                  //     {cartItem.length > 0 && (
                  //       <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 rounded-full flex items-center justify-center text-white text-xs shadow-sm">{cartItem.length}</span>
                  //     )}
                  //   </div>
                  // ) : (
                  //   <div className="relative w-10 h-10">
                  //     <button
                  //       onClick={() => dispatch(openLogin())}
                  //       className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center"
                  //     >
                  //       <ShoppingCart className="w-4 h-4 text-[#EB5E25]" />
                  //     </button>
                  //     {cartItem.length > 0 && (
                  //       <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 rounded-full flex items-center justify-center text-white text-xs shadow-sm">{cartItem.length}</span>
                  //     )}
                  //   </div>
                  // )
                  }
                  <div ref={cartRef} className="relative w-8 h-8">
                    <Link href="/cart" className="w-8 h-8 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center">
                      <ShoppingCart className="w-4 h-4 text-[#EB5E25]" />
                    </Link>
                    {cartItem.length > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 rounded-full flex items-center justify-center text-white text-xs shadow-sm">{cartItem.length}</span>
                    )}
                  </div>
                {
                  !auth ? (
                    <button
                      onClick={() => dispatch(openLogin())}
                      className="w-8 h-8 md:w-10 md:h-10 rounded-[8px] bg-[#EB5E25] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] flex items-center justify-center"
                    >
                      <Image 
                        src={appImages.iconUserWhite}
                        alt="icon-user"
                        width={16}
                        height={16}
                      />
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
            <div className="w-full px-4 py-2 md:px-10 border-b border-[#E5E5E5]">
              <div className="flex gap-1 items-center text-sm min-w-0 py-1">
                <div className="w-[16px] h-[16px] shrink-0">
                  <Image src={appImages.iconMapPin} alt="icon-map-pin" />
                </div>
                <p className="text-[#0A0A0A] text-xs font-normal shrink-0 md:leading-5 leading-4">Giao đến:</p>
                {hasAddress ? (
                  <>
                    <h4 className="text-[#0A0A0A] truncate text-xs font-bold md:leading-5 leading-4">
                      {displayAddress.fullAddress || ""}
                    </h4>
                    <button
                      type="button"
                      onClick={handleShowUpdateAddressModal}
                      className="md:leading-5 leading-4 text-[#EB5E25] text-xs !p-0 font-medium hover:opacity-95 shrink-0 bg-transparent hover:bg-transparent !h-4"
                    >
                      Thay đổi
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handleShowAddressModal}
                    className="md:leading-5 leading-4 text-[#EB5E25] text-xs !p-0 font-medium hover:opacity-95 shrink-0 bg-transparent hover:bg-transparent !h-4"
                  >
                    Thêm địa chỉ
                  </button>
                )}
              </div>
            </div>

            <div className="flex gap-3 w-full px-3 py-2 border-b border-[#E5E5E5]">
              <ResultSearch
                open={isOpenSearch}
                onOpenChange={setIsOpenSearch}
                data={valueSearch}
                isLoading={isLoadingSearch}
                kw={value}
                onSearch={handleSearch}
                onSearchValueChange={handleSearchValueChange}
                onSearchOnEnter={handleSearchOnEnter}
              />
              {/* <NotificationMenu /> */}
            </div>
          </div>
        ) : (
          <div className="w-full flex flex-col">
            <div className="w-full border-b border-[#E5E5E5] px-4">

              <div className={`w-full max-w-[1280px] mx-auto px-3 sm:px-4 lg:px-0 py-2 sm:py-3 flex ${isAffiliatePage && 'justify-between'} items-center gap-4`}>

                <div className="flex items-center gap-10 shrink-0">
                  <Link href="/" className="cursor-pointer">
                    <Image
                      alt="logo"
                      src={appImages.logoMebiFarm}
                      width={64}
                      height={64}
                    />
                  </Link>
                  <Link
                    href="/about"
                    className="relative inline-flex items-center justify-center text-sm font-medium text-[#EB5E25] py-2 px-4 rounded-[8px] border border-[#EB5E25] overflow-hidden group transition-all duration-300 ease-out"
                  >
                    <span className="absolute inset-0 bg-[#EB5E25] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                    <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                      Khám phá Mebi Farm
                    </span>
                  </Link>       
                </div>
                <div className="flex-1 min-w-0 flex justify-center">
                  <div className="w-full max-w-[600px] relative">
                    <ResultSearch
                      open={isOpenSearch}
                      onOpenChange={setIsOpenSearch}
                      data={valueSearch}
                      isLoading={isLoadingSearch}
                      kw={value}
                      onSearch={handleSearch}
                      onSearchValueChange={handleSearchValueChange}
                      onSearchOnEnter={handleSearchOnEnter}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <Link href="/tracking-order" className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center">
                    <Image 
                      src={appImages.iconFileSearch}
                      alt="icon-file"
                      width={16}
                      height={16}
                    />
                  </Link>
                  {/* <NotificationMenu /> */}
                  
                  {
                    // auth ? (
                    //   <div ref={cartRef} className="relative w-10 h-10">
                    //     <Link href="/cart" className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center">
                    //       <ShoppingCart className="w-4 h-4 text-[#EB5E25]" />
                    //     </Link>
                    //     {cartItem.length > 0 && (
                    //       <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 rounded-full flex items-center justify-center text-white text-xs shadow-sm">{cartItem.length}</span>
                    //     )}
                    //   </div>
                    // ) : (
                    //   <div className="relative w-10 h-10">
                    //     <button
                    //       onClick={() => dispatch(openLogin())}
                    //       className="w-10 h-10 btn-hover-glow rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center"
                    //     >
                    //       <ShoppingCart className="w-4 h-4 text-[#EB5E25]" />
                    //     </button>
                    //     {cartItem.length > 0 && (
                    //       <span className="absolute -top-1 btn-hover-glow -right-1 w-4 h-4 bg-red-600 rounded-full flex items-center justify-center text-white text-xs shadow-sm">{cartItem.length}</span>
                    //     )}
                    //   </div>
                    // )
                  }
                  <div ref={cartRef} className="relative w-10 h-10">
                    <Link href="/cart" className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center">
                      <ShoppingCart className="w-4 h-4 text-[#EB5E25]" />
                    </Link>
                    {cartItem.length > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 rounded-full flex items-center justify-center text-white text-xs shadow-sm">{cartItem.length}</span>
                    )}
                  </div>
                  {/* {isAffiliateProgram ? (
                    <div className="w-40 h-10 rounded-[8px] bg-white btn-hover-glow shadow-xs border border-[#EB5E25]">
                      <div className="w-full h-full flex items-center gap-2 justify-center cursor-pointer">
                        <Image 
                          src={appImages.circleHelpOrange}
                          alt="icon-help"
                          width={16}
                          height={16}
                        />
                        <button
                          className="flex items-center text-[#EB5E25] cursor-pointer text-sm font-medium hover:opacity-95"
                          onClick={handleShowModalLogin}
                        >
                          Trung tâm hỗ trợ
                        </button>
                      </div>
                    </div>
                  ):  */}
                  {
                  !auth ? (
                    <div className="w-40 h-10 rounded-[8px] bg-[#EB5E25] btn-hover-glow shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
                      <div className="w-full h-full flex items-center justify-center cursor-pointer">
                        <button
                          className="flex items-center text-[#FAFAFA] cursor-pointer text-sm font-medium hover:opacity-95"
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
              <div className="w-full max-w-[1280px] mx-auto px-3 py-2 md:px-3 lg:px-10 xl:px-3 sm:py-3 lg:py-[9px]">
                <div className="flex gap-1 items-center text-xs sm:text-sm min-w-0 py-1">
                  <div className="w-[16px] h-[16px] shrink-0">
                    <Image
                      src={appImages.iconMapPin}
                      alt="icon-map-pin"
                    />
                  </div>
                  <p className="text-[#0A0A0A] font-normal font-nunito shrink-0 md:leading-5 leading-4">Giao đến:</p>
                   {hasAddress ? (
                    <>
                      <h4 className="text-[#0A0A0A] font-bold truncate min-w-0 md:leading-5 leading-4">
                        {displayAddress.fullAddress || ""}
                      </h4>
                      <Button
                        onClick={handleShowUpdateAddressModal}
                        className="md:leading-5 leading-4 text-[#EB5E25] !p-0 font-medium hover:opacity-95 shrink-0 bg-transparent hover:bg-transparent h-5"
                      >
                        Thay đổi
                      </Button>
                    </>
                  ) : (
                    <Button
                      onClick={handleShowAddressModal}
                      className="md:leading-5 leading-4 text-[#EB5E25] !p-0 font-medium hover:opacity-95 shrink-0 bg-transparent hover:bg-transparent h-5"
                    >
                      Thêm địa chỉ
                    </Button>
                  )}
                </div>
              </div>
          </div>
        )}
      </header>

      <AddressModal 
        isOpen={openAddressModal}
        isAuth={!!auth}
        onClose={() => setOpenAddressModal(false)}
      />
      <UpdateAddressModal 
        isOpen={openUpdateAddressModal}
        onClose={() => setOpenUpdateAddressModal(false)}
      />
    </>
  ) : (
    <header className="w-full bg-white border-b border-[#E5E5E5]">
      <div className="w-full px-4 py-2 flex items-center justify-between">
        <Link href="/">
          <Image
            src={appImages.logoMebiFarm}
            alt="logo"
            width={40}
            height={40}
          />
        </Link>

        <Link
          href="/about"
          className="text-[#EB5E25] border border-[#EB5E25] px-3 py-1 rounded-[8px] text-sm font-medium"
        >
          Khám phá Mebi Farm
        </Link>
      </div>
    </header>
  )
}
