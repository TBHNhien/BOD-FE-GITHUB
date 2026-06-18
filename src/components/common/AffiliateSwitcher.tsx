"use client";

import { usePathname, useRouter } from "next/navigation";
import { Users, ShoppingBag } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import { COLLABORATOR_STATUS } from "@/constants/account.constant";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function AffiliateSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const user = useSelector((state: RootState) => state.auth.user);
  const affiliateStatus = useSelector((state: RootState) => state.auth.affiliate?.status);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const isAffiliatePage = pathname === "/affiliate";

  const showSwitcher = isAffiliatePage || (user && affiliateStatus === COLLABORATOR_STATUS.ACTIVE);

  if (!mounted || !showSwitcher) return null;

  const handleToggle = () => {
    if (isAffiliatePage) {
      router.push("/");
    } else {
      router.push("/affiliate");
    }
  };

  return (
    <button
      onClick={handleToggle}
      className={cn(
        "fixed bottom-[80px] md:bottom-10 left-4 md:left-10 z-[100]",
        "flex items-center justify-center rounded-full",
        "shadow-[0_8px_30px_rgb(0,0,0,0.12)] border transition-all duration-300 hover:scale-105 active:scale-95 font-semibold text-xs md:text-sm group",
        "h-12 min-w-12 px-3 hover:px-5", 
        isAffiliatePage
          ? "bg-white border-[#EB5E25] text-[#EB5E25] hover:bg-orange-50"
          : "bg-gradient-to-r from-[#EB5E25] to-[#FF8500] border-transparent text-white hover:brightness-105"
      )}
      aria-label="Switch page"
    >
      {isAffiliatePage ? (
        <>
          <ShoppingBag className="w-5 h-5 flex-shrink-0 text-[#EB5E25]" />
          <span className="hidden md:inline-block max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out group-hover:max-w-[150px] group-hover:ml-2">
            Trang mua hàng
          </span>
        </>
      ) : (
        <>
          <Users className="w-5 h-5 flex-shrink-0" />
          <span className="hidden md:inline-block max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out group-hover:max-w-[150px] group-hover:ml-2">
            Kênh cộng tác viên
          </span>
        </>
      )}
    </button>
  );
}
