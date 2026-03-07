'use client';

import Image from 'next/image';
import type { CartItem } from '@/data/cart';
import { appImages } from '@/constants/appInfo';
import { Trash2 } from 'lucide-react';

interface CartItemRowProps {
  item: CartItem;
  isMobile: boolean;
  formatVnd: (value: number) => string;
  onUpdateQuantity: (id: string, delta: number) => void;
  onDeleteClick: (id: string) => void;
}

export function CartItemRow({
  item,
  isMobile,
  formatVnd,
  onUpdateQuantity,
  onDeleteClick,
}: CartItemRowProps) {
  const deleteButton = (
    <button
      type="button"
      onClick={() => onDeleteClick(item.id)}
      className="p-1 hover:text-[#EB5E25]"
    >
      <Trash2 className="w-5 h-5" />
    </button>
  );

  const hasDiscount =
    item.originalPrice != null &&
    item.discountPercentage != null &&
    item.originalPrice > item.unitPrice;

  const priceBlock = (
    <div className="flex flex-col gap-0.5">
      <p
        className={`font-sans font-semibold ${!item.isAvailable ? 'text-gray-400' : 'text-[#EB5E25]'}`}
      >
        {formatVnd(item.unitPrice)}
      </p>
      {hasDiscount && item.isAvailable && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-sans text-gray-500 line-through text-xs">
            {formatVnd(item.originalPrice!)}
          </span>
          <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-[#FFE4E0] text-[#EB5E25] font-sans text-xs font-medium">
            -{item.discountPercentage}%
          </span>
        </div>
      )}
    </div>
  );

  const quantityControls = item.isAvailable ? (
    <div className="flex items-center gap-1 border border-gray-200 rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => onUpdateQuantity(item.id, -1)}
        className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100"
      >
        <Image src={appImages.iconMinus.src} alt="minus" width={16} height={16} />
      </button>
      <span className="min-w-[2ch] text-center text-sm font-sans">
        {item.quantity}
      </span>
      <button
        type="button"
        onClick={() => onUpdateQuantity(item.id, 1)}
        className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100"
      >
        <Image src={appImages.iconPlus.src} alt="plus" width={16} height={16} />
      </button>
    </div>
  ) : null;

  const imageBlock = (
    <div className="relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-gray-100">
      <Image
        src={item.imageSrc}
        alt={item.name}
        fill
        className={`object-cover ${!item.isAvailable ? 'opacity-70' : ''}`}
      />
      {!item.isAvailable && (
        <div className="absolute bottom-0 left-0 right-0 h-1/4 flex items-center justify-center rounded-b-lg bg-[#0A0A0A] opacity-70">
          <span className="text-white text-xs font-medium">Hết hàng</span>
        </div>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <li className="flex gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0 first:pt-3">
        {imageBlock}
        <div className="flex-1 min-w-0 flex flex-col gap-2">
          <p
            className={`font-sans text-xs line-clamp-2 ${!item.isAvailable ? 'text-gray-500' : 'text-[#0A0A0A]'}`}
          >
            {item.name}
          </p>
          <div className="text-xs">{priceBlock}</div>
          <div className="flex items-center justify-between mt-auto">
            {quantityControls ?? <span />}
            {deleteButton}
          </div>
        </div>
      </li>
    );
  }

  return (
    <li className="grid grid-cols-[1fr_120px_140px] gap-4 items-center border-b border-gray-100 py-6 last:border-0 last:pb-0">
      <div className="flex gap-4 items-start min-w-0 pr-2">
        {imageBlock}
        <div className="flex-1 min-w-0">
          <p
            className={`font-sans text-sm line-clamp-2 ${!item.isAvailable ? 'text-gray-500' : 'text-[#0A0A0A]'}`}
          >
            {item.name}
          </p>
          <div className="mt-1 text-sm">{priceBlock}</div>
        </div>
      </div>

      <div className="flex items-center justify-center">
        {quantityControls ?? <span className="text-sm text-gray-400 font-sans" />}
      </div>

      <div className="flex items-center gap-2 justify-end">
        {item.isAvailable && (
          <span className="font-sans font-medium text-[#EB5E25] text-sm">
            {formatVnd(item.unitPrice * item.quantity)}
          </span>
        )}
        {deleteButton}
      </div>
    </li>
  );
}
