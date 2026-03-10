'use client';

import Image from 'next/image';
import type { CartItem } from '@/views/CartPage/types/types';
import { appImages } from '@/constants/appInfo';

interface CartItemRowProps {
  item: CartItem;
  formatVnd: (value: number) => string;
  onUpdateQuantity: (id: string, delta: number) => void;
  onDeleteClick: (id: string) => void;
}

export function CartItemRow({ item, formatVnd, onUpdateQuantity, onDeleteClick }: CartItemRowProps) {
  const hasDiscount = item.originalPrice != null && item.discountPercentage != null && item.originalPrice > item.unitPrice;

  return (
    <li className={`flex flex-col lg:grid ${item.isAvailable ? 'lg:grid-cols-[1fr_120px_140px]' : 'lg:grid-cols-[1fr_140px]'} gap-3 lg:gap-4 items-start lg:items-center ${hasDiscount && item.isAvailable ? 'lg:h-[96px]' : 'lg:h-[80px]'} lg:!py-2`}>

      <div className="flex gap-3 lg:hidden">
        <div className="relative flex-shrink-0 !w-[80px] !h-[80px] rounded-[8px] overflow-hidden border border-gray-100 bg-white">
          <Image src={item.imageSrc} alt={item.name} fill className="object-cover" />
          {!item.isAvailable && (
            <div className="absolute bottom-0 left-0 right-0 h-6 flex items-center justify-center bg-[#4D4D4D] opacity-90">
              <span className="text-white text-[12px] font-medium">Hết hàng</span>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0 flex flex-col justify-between pt-1">
          <div className="flex flex-col gap-1">
            <p className={`font-sans text-[14px] leading-[20px] line-clamp-2 ${!item.isAvailable ? 'text-[#A3A3A3]' : 'text-[#0A0A0A]'}`}>{item.name}</p>
            <div className="flex flex-col gap-1 mt-1">
              <p className={`font-sans font-bold text-[14px] ${!item.isAvailable ? 'text-[#737373]' : 'text-[#EB5E25]'}`}>{formatVnd(item.unitPrice)}</p>
              {hasDiscount && item.isAvailable && (
                <div className="flex items-center gap-2">
                  <span className="font-sans text-[#A3A3A3] line-through text-[12px]">{formatVnd(item.originalPrice!)}</span>
                  <span className="inline-flex items-center px-1.5 py-0.5 !rounded-[8px] bg-[#FFE4E0] text-[#EB5E25] text-[12px] font-medium">-{item.discountPercentage}%</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-6 mt-3">
            <div className={`flex items-center gap-1 border border-gray-200 rounded-[8px] overflow-hidden w-[96px] h-[32px] bg-white ${!item.isAvailable ? 'opacity-50 pointer-events-none' : ''}`}>
              <button type="button" onClick={() => onUpdateQuantity(item.id, -1)} className="w-[32px] h-full flex items-center justify-center text-[#0A0A0A] hover:bg-gray-50 active:bg-gray-100">
                <Image src={appImages.iconMinus.src} alt="minus" width={12} height={12} />
              </button>
              <span className="flex-1 h-full flex items-center justify-center text-[14px] font-sans font-medium text-[#0A0A0A]">{item.quantity}</span>
              <button type="button" onClick={() => onUpdateQuantity(item.id, 1)} className="w-[32px] h-full flex items-center justify-center text-[#0A0A0A] hover:bg-gray-50 active:bg-gray-100">
                <Image src={appImages.iconPlus.src} alt="plus" width={12} height={12} />
              </button>
            </div>
            <button type="button" onClick={() => onDeleteClick(item.id)} className="w-[20px] h-[20px] flex items-center justify-center hover:opacity-80">
              <Image src={appImages.iconTrash.src} alt="delete" width={18} height={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex gap-4 items-start">
        <div className="relative flex-shrink-0 !w-[80px] !h-[80px] !rounded-[8px] overflow-hidden bg-white">
          <Image src={item.imageSrc} alt={item.name} width={80} height={80} className="object-cover w-full h-full !rounded-[8px]" />
          {!item.isAvailable && (
            <div className="absolute bottom-0 left-0 right-0 h-6 flex items-center justify-center bg-[#4D4D4D] opacity-90">
              <span className="text-white text-[12px] font-medium">Hết hàng</span>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div className="flex flex-col gap-1">
            <p className={`font-sans text-[14px] ${!item.isAvailable ? 'text-[#A3A3A3]' : 'text-[#0A0A0A] line-clamp-2'}`}>{item.name}</p>
            <div className="flex flex-col gap-1 mt-1">
              <p className={`font-sans font-bold text-[16px] ${!item.isAvailable ? 'text-[#737373]' : 'text-[#EB5E25]'}`}>{formatVnd(item.unitPrice)}</p>
              {hasDiscount && item.isAvailable && (
                <div className="flex items-center gap-2">
                  <span className="font-sans text-[#A3A3A3] line-through text-sm">{formatVnd(item.originalPrice!)}</span>
                  <span className="inline-flex items-center px-1.5 py-0.5 !rounded-[8px] bg-[#FFE4E0] text-[#EB5E25] text-[12px] font-medium">-{item.discountPercentage}%</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {item.isAvailable && (
        <div className="hidden lg:flex justify-center">
          <div className="flex items-center gap-1 border border-gray-200 rounded-[8px] overflow-hidden w-[120px] h-[40px] bg-white">
            <button type="button" onClick={() => onUpdateQuantity(item.id, -1)} className="w-10 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100">
              <Image src={appImages.iconMinus.src} alt="minus" width={14} height={14} />
            </button>
            <span className="w-10 h-full flex items-center justify-center text-[14px] font-sans font-medium">{item.quantity}</span>
            <button type="button" onClick={() => onUpdateQuantity(item.id, 1)} className="w-10 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100">
              <Image src={appImages.iconPlus.src} alt="plus" width={14} height={14} />
            </button>
          </div>
        </div>
      )}

      <div className="hidden lg:flex items-center justify-end gap-2 ">
        <div className="hidden lg:flex items-center justify-end gap-2 pr-5">
          {item.isAvailable && <span className="font-sans font-bold text-[16px] text-[#EB5E25]">{formatVnd(item.unitPrice * item.quantity)}</span>}
        </div>
        <button type="button" onClick={() => onDeleteClick(item.id)} className="w-[18px] h-[18px] flex items-center justify-center hover:opacity-80">
          <Image src={appImages.iconTrash.src} alt="delete" width={16} height={16} />
        </button>
      </div>

    </li>
  );
}
