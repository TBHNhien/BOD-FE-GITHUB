'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { voucherSchema, type VoucherFormData, VOUCHER_MESSAGES } from './schemas';
import { useIsMobile } from '@/hook/useIsMobile';
import {
  USE_MOCK_CART,
  mockCartItems as initialMockItems,
  mockVouchers,
  type CartItem,
} from '@/data/cart';
import { formatVnd } from './utils';
import { showCustomToast } from '@/components/toast/CustomToast';
import { CartEmpty } from '../../components/cart/CartEmpty';
import { CartProductList } from '../../components/cart/CartProductList';
import { CartVoucherSection } from '../../components/cart/CartVoucherSection';
import { CartOrderSummary } from '../../components/cart/CartOrderSummary';
import { ConfirmDeleteDialog } from '../../components/cart/ConfirmDeleteDialog';
import { appImages } from '@/constants/appInfo';
import Image from 'next/image';



export default function CartPage() {
  const isMobile = useIsMobile(1024);
  const [windowWidth, setWindowWidth] = useState(0);
  const [items, setItems] = useState<CartItem[]>(USE_MOCK_CART ? initialMockItems.map((i) => ({ ...i })) : []);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);


  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [voucherSuccess, setVoucherSuccess] = useState<{
    code: string;
    discountAmount: number;
  } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    trigger,
    formState: { errors },
    reset,
  } = useForm<VoucherFormData>({
    resolver: zodResolver(voucherSchema),
    defaultValues: {
      voucherCode: '',
    },
  });

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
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

  const onApplyVoucher = (data: VoucherFormData) => {
    const value = data.voucherCode.trim();
    const foundVoucher = mockVouchers.find(v => v.code === value);

    if (!foundVoucher) {
      setError('voucherCode', { message: VOUCHER_MESSAGES.invalid });
      return;
    }


    setAppliedDiscount(foundVoucher.discountAmount);
    setVoucherSuccess({ code: foundVoucher.code, discountAmount: foundVoucher.discountAmount });
    showCustomToast({ message: 'Đã thêm voucher thành công', type: 'success' });
  };

  const handleDismissSuccess = () => {
    setVoucherSuccess(null);
    setAppliedDiscount(0);
    reset();
    showCustomToast({ message: 'Đã xóa voucher thành công', type: 'success' });
  };

  return (
    <div className="bg-[#FFF8F5] w-full">
      <div className="w-full max-w-[1280px] mx-auto py-4 px-3 md:py-4 md:px-4 xl:px-4">
        <nav className="flex items-center gap-2 text-sm text-[#737373] !pb-4">
          <Link href="/" className="font-nunito text-[#737373] hover:text-[#EB5E25] transition-colors">Trang chủ</Link>
          <Image src={appImages.iconVector} alt="iconVector" width={6} height={6} />
          <span className="text-[#0A0A0A]">Giỏ hàng</span>
        </nav>

        {showEmptyCart ? (
          <CartEmpty />
        ) : (
          <div className="flex gap-6 flex-col lg:flex-row">
            <CartProductList
              items={items}
              formatVnd={formatVnd}
              onUpdateQuantity={updateQuantity}
              onDeleteClick={setPendingDeleteId}
            />
            <div
              className="flex flex-col gap-6 w-full lg:w-[400px] lg:flex-shrink-0"
            >
              <form onSubmit={handleSubmit(onApplyVoucher)}>
                <CartVoucherSection
                  register={register}
                  setValue={setValue}
                  trigger={trigger}
                  errors={errors}
                  success={voucherSuccess}
                  onDismissSuccess={handleDismissSuccess}
                  onSubmit={handleSubmit(onApplyVoucher)}
                  formatVnd={formatVnd}
                />
              </form>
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
