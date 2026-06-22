import { appImages } from '@/constants/appInfo'
import { ProductInterface } from '@/interface/product'
import Image from 'next/image'

import { formatPrice } from '@/lib/helper'

import { Loader } from '../loading/loading'
import { Popover, PopoverAnchor, PopoverContent } from '../ui/popover'
import Link from 'next/link'
import { X } from 'lucide-react'

interface Props {
  data?: ProductInterface[]
  isLoading?: boolean
  kw: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onSearch: () => void
  onSearchValueChange: (value: string) => void
  onSearchOnEnter: (e: React.KeyboardEvent<HTMLInputElement>) => void
}

const ResultSearch = ({
  data,
  isLoading = false,
  kw,
  open,
  onOpenChange,
  onSearch,
  onSearchValueChange,
  onSearchOnEnter,
}: Props) => {
  const hasResult = Boolean(data?.length)

  const getFinalPrice = (item: ProductInterface) => {
    if (item?.promotion?.isEnabled && item?.promotion?.discountedPrice != null) {
      return item.promotion.discountedPrice
    }

    if (item?.discount > 0 && item?.sellingPrice > 0) {
      return item.sellingPrice - item.discount
    }

    return item?.sellingPrice
  }

  const getDiscountPercent = (item: ProductInterface) => {
    if (item?.promotion?.isEnabled && item?.promotion?.discountPercent != null) {
      return Math.floor(item.promotion.discountPercent)
    }

    if (item?.discount > 0 && item?.sellingPrice > 0) {
      return Math.floor((item.discount / item.sellingPrice) * 100)
    }

    return 0
  }

  const shouldShowDiscount = (item: ProductInterface, discountPercent: number) => {
    return (
      (item?.promotion?.isEnabled &&
        item?.promotion?.discountedPrice != null &&
        discountPercent > 0) ||
      (!!item?.discount && item.discount > 0 && discountPercent > 0)
    )
  }

  return (
    <Popover open={open} onOpenChange={onOpenChange} modal={false}>
      <PopoverAnchor asChild>
        <div
          className="relative flex h-[32px] md:h-[40px] w-full items-center rounded-[10px] border border-[#E5E5E5] bg-white px-3 
          transition-all focus-within:border-[#EB5E25] focus-within:ring-[3px] focus-within:ring-[#FDDDC9] md:rounded-[8px]"
        >
          <button
            type="button"
            onClick={onSearch}
            className="shrink-0 cursor-pointer"
          >
            <Image
              src={appImages.iconSearch}
              alt="search"
              className="h-4 w-4 opacity-60"
            />
          </button>
          <input
            type="text"
            value={kw || ''}
            onChange={(e) => onSearchValueChange(e.target.value)}
            onKeyDown={onSearchOnEnter}
            placeholder="Nhập sản phẩm bạn muốn tìm..."
            className="ml-2 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400 md:leading-5 
            md:text-[#0A0A0A] md:placeholder:text-[#737373]"
          />
          {kw && (
            <button
              type="button"
              onClick={() => onSearchValueChange('')}
              className="shrink-0 cursor-pointer ml-2 text-[#737373] hover:text-[#0A0A0A]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </PopoverAnchor>

      <PopoverContent
        align="start"
        side="bottom"
        sideOffset={8}
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="z-[99] w-[var(--radix-popover-trigger-width)] max-w-[calc(100vw-24px)] border border-[#E5E5E5] p-0 shadow-lg"
      >
        <div className="w-full overflow-hidden rounded-[8px] bg-white">
          {(hasResult || isLoading) && (
            <div className="border-b border-[#F1F1F1] px-4 py-3">
              <p className="text-sm text-[#0A0A0A]">
                Kết quả tìm kiếm cho <span className="font-bold">“{kw}”</span>
              </p>
            </div>
          )}

          <div className="max-h-[450px] overflow-y-auto">
            {isLoading ? (
              <div className="flex flex-1 items-center justify-center">
                <Loader />
              </div>
            ) : hasResult ? (
              data?.map((item: ProductInterface) => {
                const finalPrice = getFinalPrice(item)
                const discountPercent = getDiscountPercent(item)
                const isDiscounted = shouldShowDiscount(item, discountPercent)

                return (
                  <Link
                    key={item.id}
                    href={`/product/${encodeURIComponent(item.slug)}`}
                    onClick={() => onOpenChange(false)}
                    className="flex cursor-pointer gap-3 px-4 py-3 transition-colors hover:bg-[#F5F5F5]"
                  >
                    <div className="shrink-0">
                      <Image
                        src={item?.image?.desktopUrl || appImages.egg1.src }
                        alt={item?.name || 'product-image'}
                        width={64}
                        height={64}
                        className="h-16 w-16 rounded object-cover"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col items-start justify-between leading-5">
                      <h3 className="line-clamp-2 text-sm font-semibold text-[#0A0A0A]">
                        {item?.name || '--'}
                      </h3>
                      <div className="mt-1 flex items-center gap-2 text-sm">
                        <span className="font-bold text-[#EB5E25]">
                          {formatPrice(finalPrice) || '--'}
                        </span>

                        {isDiscounted && (
                          <>
                            <span className="text-xs text-[#737373] line-through">
                              {formatPrice(item?.sellingPrice) || '--'}
                            </span>
                            <span className="flex h-[28px] w-[56px] items-center justify-center rounded-[8px] bg-[#FEE2E2] text-sm font-medium text-[#DC2626]">
                              -{discountPercent}%
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </Link>
                )
              })
            ) : (
              <p className="px-4 py-6 text-center text-base text-[#0A0A0A]">
                Không có kết quả tìm kiếm nào cho{' '}
                <span className="font-bold text-[#0A0A0A]">“{kw}”</span>
              </p>
            )}
          </div>

          {data?.length > 0 && (
            <Link
              href={`/product-list?kw=${encodeURIComponent(kw)}`}
              onClick={() => onOpenChange(false)}
              className="md:text-sm text-xs flex items-center justify-center gap-2 border-t border-[#F1F1F1] px-4 py-3"
            >
              <p className="cursor-pointer font-medium text-[#EB5E25]">
                Xem tất cả sản phẩm có chứa
              </p>
              <span className="font-bold text-[#0A0A0A]">“{kw}”</span>
            </Link> 
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default ResultSearch
