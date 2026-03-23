'use client';
import Breadcrumb from '@/components/layout/breadcrumb';
import { Loader } from '@/components/loading/loading';
import { appImages } from '@/constants/appInfo';
import { MEBI_ACCESS_TOKEN } from '@/constants/cookies';
import { updateCartItemQuantityAsync } from '@/redux/store/slices/cart/cart.action';
import { AppDispatch, RootState } from '@/redux/store/store';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import Cookies from "js-cookie";
import { ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PaymentDetail from '../CartPage/components/PaymentDetail';
import ProductItem from '../CartPage/components/ProductItem';
import VoucherCart from '../CartPage/components/Voucher';
import PaymentMethodList from '@/components/payment/PaymentMethodList';

const paymentData = [
  {
    id: 1,
    name: "Tiền mặt",
    code: "COD",
    icon: "",
    isDefault: true,
    isActive: true,
  },
  {
    id: 4,
    name: "Ví Momo",
    code: "Momo",
    icon: "",
    isDefault: false,
    isActive: true,
  },
  {
    id: 5,
    name: "Ví Zalopay",
    code: "ZaloPay",
    icon: "",
    isDefault: false,
    isActive: true,
  },
  {
    id: 7,
    name: "Ví Shopee",
    code: "ShopeePay",
    icon: "",
    isDefault: false,
    isActive: true,
  },
];

const Checkout = () => {
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    const dispatch = useDispatch<AppDispatch>();
    const user = useSelector((state: RootState) => state.auth.user);
    const access_token = Cookies.get(MEBI_ACCESS_TOKEN);

    const activeMethods = paymentData.filter((item) => item.isActive);

const defaultPayment =
  activeMethods.find((item) => item.isDefault)?.code?.toLowerCase() ||
  activeMethods[0]?.code?.toLowerCase() ||
  "";

const [selectedPayment, setSelectedPayment] = useState(defaultPayment);

    useEffect(() => {
      setCrumb({
        name: "Giỏ hàng",
        pathname: '/cart',
        childName: 'Thanh toán'
      })
    }, [setCrumb])
    const {
        data,
        totalDiscount,
        totalPrice
    } = useSelector((state: RootState) => state.cart);
    const handleQuantityChange = (productId: number, quantity: number) => {
      dispatch(updateCartItemQuantityAsync({ productId, quantity }))
    }
  
    const summary = {
      subtotal: totalPrice + totalDiscount,
      discount: totalDiscount,
      total: totalPrice
    }
    if(!data)
      return <Loader />
    return (
        <div className='bg-[#FFF8F5] w-full py-3'>
            <div className='container-page py-3 flex flex-col gap-2 min-h-[100vh]'>
                <Breadcrumb />
                <div className='w-full flex gap-3 items-start'>
                    <div className='flex-1 flex flex-col gap-5 mt-3'>
                        <div className='w-full p-4 bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]'>
                            {user ? (
                              <div className='flex flex-col gap-5 justify-between h-full'>
                                <div className='flex items-center justify-between'>
                                    <div className='flex gap-2'>
                                        <Image 
                                          src={appImages.iconMapPin}
                                          alt='icon-map-pin'
                                          width={24}
                                          height={20}
                                        />
                                        <p className='text-base font-bold text-[#0A0A0A]'>{user.fullName || ''}</p>
                                        <p className='text-[#E5E5E5]'>|</p>
                                        <p className='text-sm font-normal text-[#737373]'>(+84) {user.phone || ''}</p>
                                    </div>
                                    <ChevronRight width={20} height={20}/>
                                </div>
                                <h3 className='text-sm font-normal text-[#737373]'>{user.defaultAddress.fullAddress || ''}</h3>
                            </div>
                            ): (
                              <div>

                              </div>
                            )}
                        </div>
                        <div className="bg-white rounded-[8px] flex flex-col shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
                            <div className="grid grid-cols-[1fr_180px_100px_75px] items-center border-b px-4 py-[15.5px]">
                                <h3 className="font-bold text-base text-black"> Sản phẩm ({data?.products?.length || 0}) </h3>
                                <h3 className="text-base text-[#737373] text-center">Số lượng</h3>
                                <h3 className="text-base text-[#737373] text-right">Thành tiền</h3>
                            </div>
                            <div className="px-4">
                                {data?.products?.map((item) => (
                                    <ProductItem 
                                        key={item.id}
                                        item={item}
                                        showDelete={false}
                                        showQuantity={false}
                                        onQuantityChange={handleQuantityChange}
                                    />
                                ))}
                            </div>
                        </div>
                        <div className='w-full flex flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]'>
                          <div className='w-full h-[60%] flex justify-between items-center border-b p-4'>
                            <h3 className='text-base font-bold text-[#0A0A0A]'>Đơn vị vận chuyển</h3>
                            <button className='font-medium text-sm text-[#EB5E25]'>Thay đổi</button>
                          </div>
                          <div className='flex-1 py-3 px-4'>
                              <button className='w-full py-2 text-[#737373] text-sm hover:cursor-pointer hover:opacity-85 px-4 flex items-center justify-center border rounded-[8px] border-[#E5E5E5] bg-white'>
                                Vui lòng nhập chọn đơn vị vận chuyển
                              </button>
                          </div>
                        </div>
                        <div className='w-full flex flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]'>
                          <div className='w-full h-[15%] border-b flex items-center p-4'>
                            <h3 className='text-base font-bold text-[#0A0A0A]'>Chọn hình thức thanh toán</h3>
                          </div>
                          <div className='flex-1 p-4'>
                            <PaymentMethodList
                              methods={paymentData}
                              value={selectedPayment}
                              onChange={setSelectedPayment}
                            />
                          </div>
                        </div>
                    </div>
                    <div className='w-[31.3%] mt-3 flex flex-col gap-8'>
                      <VoucherCart />
                      <PaymentDetail 
                        paymentText='Hoàn Tất Thanh Toán'
                        isCheckout={true}
                        summary={summary}
                      />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Checkout