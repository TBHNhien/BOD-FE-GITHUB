'use client';

import Image from 'next/image';
import type { CartItem } from '@/data/cart';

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
  return (
    <li
      className={`flex flex-col gap-3 border-b border-gray-100 ${isMobile ? 'pb-4' : 'py-6'} last:border-0 last:pb-0 ${!isMobile ? 'grid grid-cols-[1fr_120px_140px] gap-4 items-center' : ''}`}
    >
      <div className={`flex gap-4 items-start min-w-0 ${isMobile ? '' : 'pr-2'}`}>
        <div className="relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-gray-100">
          <Image
            src={item.imageSrc}
            alt={item.name}
            fill
            className={`object-cover ${!item.isAvailable ? 'opacity-60' : ''}`}
          />
          {!item.isAvailable && (
            <div className="absolute bottom-0 left-0 right-0 h-1/4 flex items-center justify-center rounded-b-lg bg-[#0A0A0A] opacity-70">
              <span className="text-white text-xs font-medium">Hết hàng</span>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p
            className={`font-sans text-[#0A0A0A] ${isMobile ? 'text-xs' : 'text-sm'} line-clamp-2 ${!item.isAvailable ? 'text-gray-500' : ''}`}
          >
            {item.name}
          </p>
          <p
            className={`font-sans mt-1 ${isMobile ? 'text-xs' : 'text-sm'} ${!item.isAvailable ? 'text-gray-400' : 'text-[#EB5E25]'}`}
          >
            {formatVnd(item.unitPrice)}
          </p>
        </div>
      </div>

      <div className={`flex items-center ${isMobile ? 'justify-between' : 'justify-center'}`}>
        {item.isAvailable ? (
          <div className="flex items-center gap-1 border border-gray-200 rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.id, -1)}
              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100"
            >
              −
            </button>
            <span className="min-w-[2ch] text-center text-sm font-sans">{item.quantity}</span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.id, 1)}
              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100"
            >
              +
            </button>
          </div>
        ) : (
          <span className="text-sm text-gray-400 font-sans" />
        )}
      </div>

      <div className={`flex items-center gap-2 ${isMobile ? 'justify-between' : 'justify-end'}`}>
        {item.isAvailable && (
          <span
            className={`font-sans font-medium text-[#EB5E25] ${isMobile ? 'text-xs' : 'text-sm'}`}
          >
            {formatVnd(item.unitPrice * item.quantity)}
          </span>
        )}
        <button
          type="button"
          onClick={() => onDeleteClick(item.id)}
          className="p-1 hover:text-red-500"
        
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </li>
  );
}
