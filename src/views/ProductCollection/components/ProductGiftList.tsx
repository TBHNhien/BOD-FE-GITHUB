import { Gift } from 'lucide-react'
import Image from 'next/image'
import { Skeleton } from '@/components/ui/skeleton'
import { appImages } from '@/constants/appInfo'

interface Props {
  gifts: any[]
  isRadio: boolean
  selectedGiftIds: number[]
  onToggleGift: (giftId: number) => void
  isLoading?: boolean
  disabled?: boolean
}

export default function ProductGiftList(props: Props) {
    const { gifts, isRadio, selectedGiftIds, onToggleGift, isLoading = false, disabled = false } = props

    if (!gifts.length) return null

    return (
        <div className="overflow-hidden">
            <div className="flex flex-col gap-2 rounded-xl border border-[#EB5E25]/10 bg-[#FFFDFC] p-3">
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#EA580C]">
                    <Gift className="h-4 w-4" />
                    <span>
                        Quà tặng kèm theo
                        {isRadio && (
                            <span className="ml-2 rounded-full bg-[#FFF0E9] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#EA580C]">
                                Chọn 1
                            </span>
                        )}
                    </span>
                </div>

                <div className="mt-1 flex flex-col gap-2">
                    {isLoading
                        ? gifts.map((gift, index) => (
                            <div
                                key={gift.id || gift.giftId || gift.productId || index}
                                className="flex items-center gap-3 rounded-lg border border-[#F5F5F5] bg-white p-3"
                            >
                                <Skeleton className="h-4 w-4 shrink-0 rounded-full" />
                                <Skeleton className="h-10 w-10 shrink-0 rounded-md" />

                                <div className="flex min-w-0 flex-1 flex-col gap-2">
                                    <Skeleton className="h-5 w-24 rounded-full bg-[#FFF0E9]" />
                                    <Skeleton className="h-4 w-2/3" />
                                </div>

                                <Skeleton className="h-4 w-8 shrink-0" />
                            </div>
                        ))
                        : gifts.map((gift, index) => {
                            const giftId = Number(gift.giftId || gift.productId || gift.id)
                            const isSelected = selectedGiftIds.includes(giftId)

                            return (
                            <div
                                key={gift.id || gift.giftId || gift.productId || index}
                                onClick={() => {
                                    if (disabled) return
                                    onToggleGift(giftId)
                                }}
                                className={`flex select-none items-center gap-3 rounded-lg border bg-white p-3 transition-[border-color,box-shadow,background-color,opacity] duration-200 ${
                                    isSelected
                                    ? 'border-[#EB5E25] shadow-sm'
                                    : 'border-[#F5F5F5] hover:border-[#EB5E25]/40'
                                } ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
                            >
                                <input
                                    type={isRadio ? 'radio' : 'checkbox'}
                                    checked={isSelected}
                                    readOnly
                                    disabled={disabled}
                                    className="pointer-events-none h-4 w-4 shrink-0 cursor-pointer accent-[#EB5E25] disabled:cursor-not-allowed disabled:accent-[#D4D4D4]"
                                />

                                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md border border-[#E5E5E5] bg-white">
                                        <Image
                                            src={gift.image?.desktopUrl || appImages.egg1}
                                            alt={gift.name || 'gift'}
                                            width={40}
                                            height={40}
                                            className="h-full w-full object-contain"
                                        />
                                    </div>

                                    <div className="flex min-w-0 flex-1 flex-col">
                                        <span className="w-fit rounded-lg bg-[#FFF0E9] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[#EA580C]">
                                            Quà tặng
                                        </span>

                                        <p
                                            className="mt-0.5 line-clamp-1 text-xs font-medium text-[#404040]"
                                            title={gift.name}
                                        >
                                            {gift.name}
                                        </p>
                                    </div>
                                    <span className="shrink-0 text-xs font-bold text-[#EA580C]">
                                        x{gift.quantity || 1}
                                    </span>
                                </div>
                            )
                        })}
                </div>
            </div>
        </div>
    )
}
