import { Input } from "@/components/ui/input"
import { appImages } from "@/constants/appInfo"
import Image from "next/image"

export function ProductSearch() {
  return (
    <div className="w-[50%] h-[50px] relative">
      
      {/* Icon */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
        <Image
          src={appImages.iconSearch}
          alt="search"
          width={20}
          height={20}
        />
      </div>

      {/* Input */}
      <Input
        placeholder="Nhập sản phẩm bạn muốn tìm..."
        className="
          h-full
          pl-12
          rounded-xl
          bg-muted
          border-none
          focus-visible:ring-1
          focus-visible:ring-orange-500
          shadow-sm
        "
      />
    </div>
  )
}