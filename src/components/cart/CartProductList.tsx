'use client';

import type { CartItem } from '@/views/CartPage/types/types';
import { CartItemRow } from './CartItemRow';

interface CartProductListProps {
  items: CartItem[];
  formatVnd: (value: number) => string;
  onUpdateQuantity: (id: string, delta: number) => void;
  onDeleteClick: (id: string) => void;
}

export function CartProductList({ items, formatVnd, onUpdateQuantity, onDeleteClick }: CartProductListProps) {
  return (
    <div className="bg-white min-[1280px]:!w-[856px] !rounded-[8px] ring-1 ring-gray-200 ipadProLarge:!pb-10 xl:!pb-10 xl1226:!pb-[15px]  shadow-sm h-fit !px-4 !pt-3 !pb-4 lg:!pb-10 flex-1 min-[1280px]:flex-none">

      <div className="border-b-[1px] border-gray-200 -mx-4 px-4 pb-4 font-sans lg:hidden">
        <p className="font-nunito font-bold text-[#0a0a0a] text-sm">Sản phẩm ({items.length})</p>
      </div>

      <div className="hidden lg:grid lg:grid-cols-[1fr_120px_140px] gap-4 !pb-3 border-b border-gray-200 font-sans -mx-4 px-4">
        <div className="font-nunito font-bold text-[16px] text-[#0a0a0a]">
          <p>Sản phẩm ({items.length})</p>
        </div>
        <div className="text-center text-[16px] text-[#737373]">Số lượng</div>
        <div className="text-right pr-10 text-[16px] text-[#737373]">Thành tiền</div>
      </div>

      <ul className="flex flex-col gap-4 pt-4 lg:gap-4 lg:!pt-2 lg:!pb-3">
        {items.map((item) => (
          <CartItemRow
            key={item.id}
            item={item}
            formatVnd={formatVnd}
            onUpdateQuantity={onUpdateQuantity}
            onDeleteClick={onDeleteClick}
          />
        ))}
      </ul>
    </div>
  );
}
