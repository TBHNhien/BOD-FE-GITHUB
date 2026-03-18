'use client'
import Breadcrumb from '@/components/layout/breadcrumb';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import { useEffect, useMemo, useState } from 'react';
import PaymentDetail from './components/PaymentDetail';
import VoucherCart from './components/Voucher';
import ProductItem from './components/ProductItem';
import { mockCartItems } from '@/constants/data';
import DeleteModal from '@/components/modal/deleteModal';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store/store';
import { updateQuantity } from '@/redux/store/slices/cart/cart.action';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';
import Link from 'next/link';

const Cart = () => {
  const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
  const dispatch = useDispatch<AppDispatch>()
  useEffect(() => {
    setCrumb({
      name: "Giỏ hàng",
      pathname: '#',
  })
  }, [setCrumb])

  const [cartItems, setCartItems] = useState(mockCartItems)
  const [openModal, setOpenModal] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const {
    data,
    totalDiscount,
    totalPrice
  } = useSelector((state: RootState) => state.cart);

  const handleQuantityChange = (productId: number, quantity: number) => {
    dispatch(updateQuantity({ productId, quantity }))
  }

  const summary = {
    subtotal: totalPrice + totalDiscount,
    discount: totalDiscount,
    total: totalPrice
  }

  const handleDeleteItem = () => {
    if (!deleteId) 
      return

    setCartItems(prev => prev.filter(item => item.id !== deleteId))
    setDeleteId(null)
  }

  return (
    <>
      <div className='bg-[#FFF8F5] w-full py-3'>
        <div className={`container-page py-3 ${data.products.length > 0 ? '' : 'min-h-[40vh]'} flex flex-col gap-2`}>
          <Breadcrumb />
          {data.products.length > 0 ? (
            <div className='w-full flex gap-3 items-start'>
              <div className="flex-1 mt-3  bg-white rounded-[8px] flex flex-col shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
                <div className="grid grid-cols-[1fr_180px_80px_75px] items-center border-b px-4 py-[15.5px]">
                  <h3 className="font-bold text-base text-black"> Sản phẩm ({data?.products?.length || 0}) </h3>
                  <h3 className="text-base text-[#737373] text-center">Số lượng</h3>
                  <h3 className="text-base text-[#737373] text-right">Thành tiền</h3>
                </div>
                <div className="px-4">
                  {data?.products?.map((item) => (
                    <ProductItem 
                      key={item.id}
                      item={item}
                      onQuantityChange={handleQuantityChange}
                      onDelete={(id) => {
                        setDeleteId(id)
                        setOpenModal(true)
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className='w-[31.3%] mt-3 flex flex-col gap-8'>
                <VoucherCart />
                <PaymentDetail 
                  summary={summary}
                />
              </div>
            </div>
          ) : (
            <div className='w-full bg-white rounded-[8px] my-auto p-4 flex flex-col justify-between items-center'>
              <Image 
                src={appImages.cartEmpty}
                alt='icon-cart-empty'
                width={102}
                height={102}
              />
              <div className='flex flex-col my-3'>
                <h3 className='text-base font-bold text-[#0A0A0A]'>Chưa có sản phẩm nào trong giỏ hàng</h3>
                <p className='text-sm font-normal text-[#737373]'>Về trang chủ để chọn mua sản phẩm bạn nhé!</p>
              </div>
              <Link
                href={'/'}
                className='w-[131px] h-[40px] bg-[#EB5E25] rounded-[8px] cursor-pointer hover:opacity-85 flex items-center justify-center text-sm font-medium text-[#FAFAFA]'
              >
                Khám phá ngay
              </Link>
            </div>
          )}
        </div>
      </div>
      <DeleteModal 
        isOpen={openModal}
        onClose={() => setOpenModal(prev => !prev)}
        onConfirm={() => {
          handleDeleteItem();
          setOpenModal(false)
        }}
      />
    </>
  )   
}

export default Cart