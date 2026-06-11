'use client'
import Breadcrumb from '@/components/layout/breadcrumb';
import DeleteModal from '@/components/modal/deleteModal';
import { appImages } from '@/constants/appInfo';
import { mockCartItems } from '@/constants/data';
import { CartProduct } from '@/interface/cart';
import { AppDispatch, RootState } from '@/redux/store/store';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PaymentDetail from './components/PaymentDetail';
import ProductItem from './components/ProductItem';
import PromotionGroupItem from './components/PromotionGroupItem';
import VoucherCart from './components/Voucher';
import { applyDeliveryAsync, applyVoucherAsync, removeCartItemAsync, removePromotionFromCartAsync, removeVoucherAsync, updateCartItemQuantityAsync, updateGiftSelectionAsync } from '@/redux/store/slices/cart/cart.action';
import { showCustomToast } from '@/components/toast/CustomToast';
import { useRouter } from 'next/navigation';
import SpinLoader from '@/components/loading/SpinLoader';
import VoucherModal from '@/components/voucher/VoucherModal';
import { Coupon } from '@/interface/coupon';
import VoucherDetailModal from '@/components/voucher/VoucherDetailModal';
import { removeBuyNowBasketId } from '@/lib/helper';
import { clearBuyNowItem } from '@/redux/store/slices/cart/cat.reducer';
import { getDeliveryMethods } from '@/actions/common';
import { getDefaultTransport } from '@/constants/order';
import { groupCartItemsByPromotion } from './cartItem.helper';
import { usePhoneConfirmed } from '@/hook/usePhoneConfirmed';
import { openVerifyPhone } from '@/redux/store/slices/auth/authModal.reducer';

const Cart = () => {
  const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
  const dispatch = useDispatch<AppDispatch>()
  const isPhoneConfirmed = usePhoneConfirmed()
  useEffect(() => {
    setCrumb({
      name: "Giỏ hàng",
      pathname: '#',
  })
  }, [setCrumb])

  const [openModal, setOpenModal] = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const [openRemovePromotionModal, setOpenRemovePromotionModal] = useState(false)
  const [selectedPromotionItems, setSelectedPromotionItems] = useState<CartProduct[]>([])
  const [isLoadingVoucher, setIsLoadingVoucher] = useState(false);
  const [showPageLoader, setShowPageLoader] = useState(true);

  const [isVoucherOpen, setIsVoucherOpen] = useState(false)
  const [isVoucherDetailOpen, setIsVoucherDetailOpen] = useState(false)
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null)
  const router = useRouter();
  const {
    data,
    totalDiscount,
    totalPrice, 
  } = useSelector((state: RootState) => state.cart);

  const user = useSelector((state: RootState) => state.auth.user);
  const guestAddress = useSelector((state: RootState) => state.auth.guestAddress)
  const [isLoadingCheckout, setIsLoadingCheckout] = useState(false)


  const handleQuantityChange = (productId: number, quantity: number) => {
    dispatch(updateCartItemQuantityAsync({ productId, quantity }));
  };

  const handleChangGift = (productId: number, selectedGiftIds: number[]) => {
    dispatch(updateGiftSelectionAsync({ productId, selectedGiftIds }))
      .unwrap()
      .then(() => {
        showCustomToast({
          message: "Cập nhật quà tặng thành công",
          type: "success",
        });
      })
      .catch((err) => {
        showCustomToast({
          message: err || "Cập nhật quà tặng thất bại",
          type: "error",
        });
      });
  }

  const subtotal = Number(totalPrice ?? 0); 
  const productDiscount = Number(totalDiscount ?? 0);

  const voucherDiscount = Number(data?.voucher?.discount ?? 0);

  const deliveryFee = Number(data?.delivery?.fee ?? 0);
  const groupedCartItems = groupCartItemsByPromotion(data?.products || []);

  const total = Math.max(subtotal - productDiscount - voucherDiscount + deliveryFee,0);

  const summary = {
    subtotal,
    productDiscount,
    voucherDiscount,
    deliveryFee,
    total,
  };
  const handleDeleteItem = async () => {
    if (deleteId == null) 
      return;
    try {
      const res = await dispatch(removeCartItemAsync({ productId: deleteId })).unwrap();
      showCustomToast({
        message: "Xoá sản phẩm thành công",
        type: "success",
      });
      if (res?.deletedBasket) {
        // router.push("/");
      }
    } catch (error: any) {
      showCustomToast({
        message: error || "Xoá sản phẩm thất bại",
        type: "error",
      });
    }
  };

  const handleCheckout = async () => {
    if (!isPhoneConfirmed) {
      dispatch(openVerifyPhone());
      return;
    }

    const outOfStockItem = data?.products?.find((item: any) => {
      return item?.stockQuantity <= 0 || item?.isOutOfStock || item?.outOfStock;
    });
    if (outOfStockItem) {
      showCustomToast({
        message: `Sản phẩm "${outOfStockItem.name}" hiện đã hết hàng. Vui lòng xoá sản phẩm khỏi giỏ hàng trước khi mua.`,
        type: "error",
      });
      return;
    }
    const resolveAddress = user?.defaultAddress?.fullAddress || guestAddress?.fullAddress || guestAddress?.address || '';
    if(resolveAddress){
      setIsLoadingCheckout(true)
      try{
        const transportRes = await getDeliveryMethods();
        const deliveryMethods = transportRes?.data || [];
        const defaultTransport = getDefaultTransport(deliveryMethods);
        if(defaultTransport){
          const lat = user?.defaultAddress?.lat || guestAddress?.lat || null;
          const lng = user?.defaultAddress?.long || guestAddress?.long || null
          await dispatch (
            applyDeliveryAsync({
              address: resolveAddress,
              deliveryId: defaultTransport.id,
              latitude: lat,
              longitude: lng,
            })
          ).unwrap();
        }
        
      }catch (error){
        console.log("Error applying delivery on cart page:", error)
      }finally{
        setIsLoadingCheckout(false)
      }
    }
    router.push('/checkout')
  }

  const handleOpenRemovePromotionModal = (items: CartProduct[]) => {
    setSelectedPromotionItems(items)
    setOpenRemovePromotionModal(true)
  }

  const handleRemovePromotion = async () => {
    if (!selectedPromotionItems.length) {
      return
    }

    try {
      await dispatch(
        removePromotionFromCartAsync({
          productIds: selectedPromotionItems.map((item) => item.id),
        })
      ).unwrap()

      showCustomToast({
        message: "Đã xoá combo khỏi giỏ hàng",
        type: "success",
      });
    } catch (error: any) {
      showCustomToast({
        message: error || "Xoá combo khỏi giỏ hàng thất bại",
        type: "error",
      });
    } finally {
      setOpenRemovePromotionModal(false)
      setSelectedPromotionItems([])
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPageLoader(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if(!data){
      setShowPageLoader(true)
    }
  }, [data])


  useEffect(() => {
    removeBuyNowBasketId();
    dispatch(clearBuyNowItem());
  }, [dispatch]);

  const handleAddVoucher = async (voucherCode: string) => {
    try {
      await dispatch(
        applyVoucherAsync({ voucher: voucherCode })
      ).unwrap();

      showCustomToast({
        message: "Áp dụng voucher thành công",
        type: "success",
      });
    } catch (error: any) {
      showCustomToast({
        message: error || "Áp dụng voucher thất bại",
        type: "error",
      });
    }
  };

  const handleDeleteVoucher = async() => {
    setIsLoadingVoucher(true)
    try {
      await dispatch(removeVoucherAsync());
      showCustomToast({
        message: "Xoá voucher thành công",
        type: "success",
      });
    } catch (error) {
      showCustomToast({
        message: error || "Xoá voucher thất bại",
        type: "error",
      });
    } finally{
      setIsLoadingVoucher(false)
    }
  }

  const openVoucherModal = () => {
    setIsVoucherOpen(true)
  }

  const closeVoucherModal = () => {
    setIsVoucherOpen(false)
  }

  const closeVoucherDetailModal = () => {
    setIsVoucherDetailOpen(false)
  }

  const handleOpenCondition = (coupon: Coupon) => {
    setSelectedCoupon(coupon)
    setIsVoucherOpen(false)
    setIsVoucherDetailOpen(true)
  }

  const handleBackToVoucherList = () => {
    setIsVoucherDetailOpen(false)
    setIsVoucherOpen(true)
  }
  return (
    <>
      <div className='bg-[#FFF8F5] w-full py-3'>
        <div className={`container-page xl1440:px-0 py-3 ${data.products.length > 0 ? '' : 'min-h-[40vh]'} flex flex-col gap-2`}>
          <Breadcrumb />
          {data.products.length > 0 ? (
            <div className='w-full flex flex-col md:flex-row gap-6 items-start'>
              <div className="flex-1 mt-3 bg-white w-full rounded-[8px] flex flex-col shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
                <div className="grid md:grid-cols-[1fr_284px] items-center border-b px-4 py-3 md:py-4 ">
                  <h3 className="font-bold text-sm leading-5 md:leading-6 md:text-base text-black"> Sản phẩm ({data?.products?.length || 0}) </h3>
                  <div className='grid grid-cols-[120px_84px_32px] gap-6'>
                    <h3 className="hidden md:block text-base text-[#737373] text-center">Số lượng</h3>
                    <h3 className="hidden md:block text-base text-[#737373] text-right">Thành tiền</h3>
                  </div>
                </div>
                <div className="flex flex-col px-4 py-3">
                  {groupedCartItems.map((entry) => {
                    if (entry.type === 'promotion') {
                      return (
                        <PromotionGroupItem
                          key={entry.key}
                          items={entry.items}
                          onQuantityChange={handleQuantityChange}
                          onRemovePromotion={handleOpenRemovePromotionModal}
                          onDelete={(id) => {
                            setDeleteId(id)
                            setOpenModal(true)
                          }}
                          onChangeGiftSelection={handleChangGift}
                        />
                      );
                    }

                    return (
                      <ProductItem 
                        key={entry.key}
                        item={entry.item}
                        onQuantityChange={handleQuantityChange}
                        onDelete={(id) => {
                          setDeleteId(id)
                          setOpenModal(true)
                        }}
                        onChangeGiftSelection={handleChangGift}
                      />
                    );
                  })}
                </div>
              </div>
              <div className='w-full  md:max-w-[400px] mt-3 flex flex-col gap-4 md:gap-6'>
                <VoucherCart 
                  onOpenModal={() => setIsVoucherOpen(true)}
                  onAddVoucher={handleAddVoucher}
                  onDeleteVoucher={handleDeleteVoucher}
                  isLoading={isLoadingVoucher}
                  voucher={data.voucher}
                />
                <PaymentDetail 
                  showDeliveryFee={false}
                  paymentText='Mua hàng'
                  summary={summary}
                  loading={isLoadingCheckout || isLoadingVoucher}
                  isCheckout={false}
                  onCheckout={handleCheckout}
                />
              </div>
            </div>
          ) : (
            <div className='w-full bg-white rounded-[8px] my-auto p-4 flex flex-col justify-between items-center shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)]'>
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
      <DeleteModal
        isOpen={openRemovePromotionModal}
        title="Bỏ ưu đãi combo này?"
        description={"Combo này đang giúp bạn nhận mức giá ưu đãi tốt hơn.\nNếu tiếp tục, sản phẩm sẽ được giữ lại với giá bán thông thường."}
        textCancel="Không"
        textConfirm="Có"
        onClose={() => {
          setOpenRemovePromotionModal(false)
          setSelectedPromotionItems([])
        }}
        onConfirm={handleRemovePromotion}
      />
      <VoucherModal 
        isOpen={isVoucherOpen}
        orderAmountForMinimumOrder={Math.max(subtotal - productDiscount, 0)}
        appliedCouponCode={data?.voucher?.code}
        onClickCoupon={(val) => {
          handleAddVoucher(val);
          setIsVoucherOpen(prev => !prev)
        }}
        onClose={() => closeVoucherModal()}
        onOpenCondition={handleOpenCondition}
      />
      <VoucherDetailModal
        data={selectedCoupon}
        isOpen={isVoucherDetailOpen}
        onClose={closeVoucherDetailModal}
        onBack={handleBackToVoucherList}
      />
      <SpinLoader visible={showPageLoader || isLoadingCheckout} text='Pinky Egg'/>
    </>
  )   
}

export default Cart