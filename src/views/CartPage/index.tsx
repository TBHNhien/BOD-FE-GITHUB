'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useIsMobile } from '@/hook/useIsMobile';
import {
  USE_MOCK_CART,
  mockCartItems as initialMockItems,
  type CartItem,
} from '@/data/cart';
import { formatVnd } from './utils';
import { CartEmpty } from '../../components/cart/CartEmpty';
import { CartProductList } from '../../components/cart/CartProductList';
import { CartVoucherSection } from '../../components/cart/CartVoucherSection';
import { CartOrderSummary } from '../../components/cart/CartOrderSummary';
import { ConfirmDeleteDialog } from '../../components/cart/ConfirmDeleteDialog';

export default function CartPage() {
  const isMobile = useIsMobile(1024);
  const [windowWidth, setWindowWidth] = useState(0);
  const [items, setItems] = useState<CartItem[]>([]);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [voucherCode, setVoucherCode] = useState('');
  const [voucherError, setVoucherError] = useState<string | null>(null);
  const [voucherSuccess, setVoucherSuccess] = useState<{
    code: string;
    discountAmount: number;
  } | null>(null);
  const applyVoucher = (overrideCode?: string) => {
    const value = (overrideCode ?? voucherCode).trim();
    setVoucherCode(value);
    setVoucherError(null);
    setVoucherSuccess(null);
    if (!value) {
      setVoucherError('Vui lòng nhập mã giảm giá.');
      setAppliedDiscount(0);
      return;
    }
    const isValid = value === 'MAGIAMGIA' || value === 'GIAM20%';
    if (!isValid) {
      setVoucherError('Mã giảm giá không hợp lệ. Vui lòng nhập lại.');
      setAppliedDiscount(0);
      return;
    }
    setAppliedDiscount(20000);
    setVoucherSuccess({ code: value, discountAmount: 20000 });
  };

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (USE_MOCK_CART) {
      setItems(initialMockItems.map((i) => ({ ...i })));
    }
  }, []);

  const summary =
    !USE_MOCK_CART
      ? null
      : (() => {
          const subtotal = items
            .filter((i) => i.isAvailable)
            .reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
          const discount = appliedDiscount;
          const total = Math.max(0, subtotal - discount);
          return { subtotal, discount, total };
        })();

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id || !item.isAvailable) return item;
        const next = Math.max(0, item.quantity + delta);
        return next === 0 ? item : { ...item, quantity: next };
      })
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const isNarrowScreen = windowWidth > 0 && windowWidth <= 375;
  const showEmptyCart = !USE_MOCK_CART || items.length === 0;

  const handleConfirmDelete = () => {
    if (pendingDeleteId) {
      removeItem(pendingDeleteId);
      setPendingDeleteId(null);
    }
  };

  return (
    <div
      className={`bg-[#FFF8F5] min-h-[55vh] ${isNarrowScreen ? 'w-[343px] mx-auto' : 'w-full'}`}
    >
      <div
        className={`w-full max-w-[1280px] mx-auto ${isMobile ? 'py-4 px-3' : 'py-6 px-4'}`}
      >
        <nav
          className={`flex items-center gap-2 text-gray-500 ${isMobile ? 'text-xs mb-4' : 'text-sm mb-6'}`}
        >
          <Link href="/" className="transition-colors">
            Trang chủ
          </Link>
          <span>&gt;</span>
          <span className="text-[#0A0A0A] font-medium">Giỏ hàng</span>
        </nav>

        {showEmptyCart ? (
          <CartEmpty isMobile={isMobile} />
        ) : (
          <div
            className={`flex gap-6 ${isMobile ? 'flex-col' : 'flex-row'}`}
          >
            <CartProductList
              items={items}
              isMobile={isMobile}
              formatVnd={formatVnd}
              onUpdateQuantity={updateQuantity}
              onDeleteClick={setPendingDeleteId}
            />
            <div
              className={`flex flex-col gap-4 ${isMobile ? 'w-full' : 'w-[380px] flex-shrink-0'}`}
            >
              <CartVoucherSection
                value={voucherCode}
                onChange={(v) => {
                  setVoucherCode(v);
                  setVoucherError(null);
                }}
                onApply={() => applyVoucher()}
                onApplyWithCode={(code) => applyVoucher(code)}
                error={voucherError}
                success={voucherSuccess}
                onDismissSuccess={() => {
                  setVoucherSuccess(null);
                  setAppliedDiscount(0);
                }}
                formatVnd={formatVnd}
              />
              {summary && (
                <CartOrderSummary summary={summary} formatVnd={formatVnd} />
              )}
            </div>
          </div>
        )}
      </div>

      <ConfirmDeleteDialog
        open={pendingDeleteId !== null}
        onClose={() => setPendingDeleteId(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
