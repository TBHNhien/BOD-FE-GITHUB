'use client';

import type { CartItem } from '@/data/cart';
import { CartItemRow } from './CartItemRow';

interface CartProductListProps {
  items: CartItem[];
  isMobile: boolean;
  formatVnd: (value: number) => string;
  onUpdateQuantity: (id: string, delta: number) => void;
  onDeleteClick: (id: string) => void;
}

export function CartProductList({
  items,
  isMobile,
  formatVnd,
  onUpdateQuantity,
  onDeleteClick,
}: CartProductListProps) {
  const gridCols = 'grid grid-cols-[1fr_120px_140px] gap-4';

  return (
    <div
      className={`bg-white !rounded-[8px] border border-gray-200 shadow-sm h-fit ${isMobile ? 'p-4 flex-1' : 'p-8 flex-1'}`}
    >
      {isMobile ? (
        <div className="border-b-[1px] border-black  px-0 font-sans">
          <p className="font-semibold text-[#0A0A0A] mb-4 text-sm">Sản phẩm ({items.length})</p>
        </div>
      ) : (
        <div className={`${gridCols} items-center pb-4 border-b border-gray-200 font-sans text-sm font-medium text-gray-600`}>
          <div className="font-semibold text-[#0A0A0A] font-sans ">
            <p>Sản phẩm ({items.length})</p>
          </div>
          <div className="text-center">Số lượng</div>
          <div className="text-center">Thành tiền</div> 
        </div>
      )}

      <ul className={`${isMobile ? 'space-y-4' : ''}`}>
        {items.map((item) => (
          <CartItemRow
            key={item.id}
            item={item}
            isMobile={isMobile}
            formatVnd={formatVnd}
            onUpdateQuantity={onUpdateQuantity}
            onDeleteClick={onDeleteClick}
          />
        ))}
      </ul>
    </div>
  );
}
