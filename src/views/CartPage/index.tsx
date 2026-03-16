'use client'
import Breadcrumb from '@/components/layout/breadcrumb';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import { useEffect, useMemo, useState } from 'react';
import PaymentDetail from './components/PaymentDetail';
import VoucherCart from './components/Voucher';
import ProductItem from './components/ProductItem';
import { mockCartItems } from '@/constants/data';
import DeleteModal from '@/components/modal/deleteModal';

const Cart = () => {
  const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
  useEffect(() => {
    setCrumb({
      name: "Giỏ hàng",
      pathname: '#',
  })
  }, [setCrumb])

  const [cartItems, setCartItems] = useState(mockCartItems)
  const [openModal, setOpenModal] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const handleQuantityChange = (id: number, quantity: number) => {
    setCartItems(prev => prev.map(item => item.id === id ? {...item, quantity} : item))
  }

  const summary = useMemo(() => {
    let subtotal = 0;
    let discount = 0;
    cartItems.forEach(item => {
      subtotal += item.originalPrice ? item.originalPrice * item.quantity : item.unitPrice * item.quantity
      if(item.originalPrice) {
        discount += (item.originalPrice - item.unitPrice) * item.quantity
      }
    })

    const total = subtotal - discount

    return {
      subtotal,
      discount, 
      total
    }
  }, [cartItems])

  const handleDeleteItem = () => {
    if (!deleteId) 
      return

    setCartItems(prev => prev.filter(item => item.id !== deleteId))
    setDeleteId(null)
  }

  return (
    <>
      <div className='bg-[#FFF8F5] w-full py-3'>
        <div className='container-page py-3 flex flex-col gap-2'>
          <Breadcrumb />
          <div className='w-full flex gap-3 items-start'>

            <div className="flex-1 mt-3  bg-white rounded-[8px] flex flex-col shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
              <div className="grid grid-cols-[1fr_180px_80px_75px] items-center border-b px-4 py-[15.5px]">
                <h3 className="font-bold text-base text-black"> Sản phẩm (4) </h3>
                <h3 className="text-base text-[#737373] text-center">Số lượng</h3>
                <h3 className="text-base text-[#737373] text-right">Thành tiền</h3>
              </div>
              <div className="px-4">
                {cartItems.map((item) => (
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