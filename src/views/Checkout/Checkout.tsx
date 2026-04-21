'use client';
import { getDeliveryMethods, getPayments } from '@/actions/common';
import AddressModal from '@/components/address/AddressModal';
import Breadcrumb from '@/components/layout/breadcrumb';
import { Loader } from '@/components/loading/loading';
import PaymentMethodList from '@/components/payment/PaymentMethodList';
import { showCustomToast } from '@/components/toast/CustomToast';
import Transport from '@/components/transport/Transport';
import { Button } from '@/components/ui/button';
import VoucherDetailModal from '@/components/voucher/VoucherDetailModal';
import VoucherModal from '@/components/voucher/VoucherModal';
import { appImages } from '@/constants/appInfo';
import { getDefaultTransport, OrderType } from '@/constants/order';
import { PaymentMethodItem, TransportItem } from '@/interface/cart';
import { Coupon } from '@/interface/coupon';
import { cleanObject, formatPrice, getTransportIcon, RemoveCart, RemoveCartByNow } from '@/lib/helper';
import {
  applyDeliveryAsync,
  applyVoucherAsync,
  checkOutAsync,
  removeVoucherAsync,
  updateCartItemQuantityAsync,
} from '@/redux/store/slices/cart/cart.action';
import { AppDispatch, RootState } from '@/redux/store/store';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import { ChevronRight, Plus, PlusIcon } from 'lucide-react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PaymentDetail from '../CartPage/components/PaymentDetail';
import ProductItem from '../CartPage/components/ProductItem';
import VoucherCart from '../CartPage/components/Voucher';
import { getCustomerRefFromUser } from '@/lib/analytics/customer-ref';
import { trackBeginCheckout } from '@/lib/analytics/ecommerce';
import PaymentModal from '@/components/modal/paymentModal';
import { clearBuyNowItem, clearCart } from '@/redux/store/slices/cart/cat.reducer';
import { openLogin } from '@/redux/store/slices/auth/authModal.reducer';

const Checkout = () => {
  const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
  const dispatch = useDispatch<AppDispatch>();
  const [paymentData, setPaymentData] = useState<PaymentMethodItem[]>([]);
  const [isLoadingVoucher, setIsLoadingVoucher] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<string>('');
  const [typePurchase, setTypePurchase] = useState<'cart' | 'buy_now'>('cart');
  const [openModal, setOpenModal] = useState(false);
  const [isVoucherOpen, setIsVoucherOpen] = useState(false);
  const [isVoucherDetailOpen, setIsVoucherDetailOpen] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const user = useSelector((state: RootState) => state.auth.user);
  const router = useRouter();
  const searchParams = useSearchParams();
  const isBuyNow = searchParams.get('type') === OrderType;

  useEffect(() => {
    if (isBuyNow) {
      setTypePurchase(OrderType);
    } else {
      setTypePurchase('cart');
    }
  }, [isBuyNow]);

  const { data, cartBuyNow, loading } = useSelector((state: RootState) => state.cart);
  const customerRef = useMemo(() => getCustomerRefFromUser(user), [user]);
  const [openTransport, setOpenTransport] = useState(false);
  const [transportData, setTransportData] = useState<TransportItem[]>([]);
  const [selectedTransport, setSelectedTransport] = useState<TransportItem | null>(null);
  const [loadingPayment, setLoadingPayment] = useState(false);
  const [urlLink, setUrlLink] = useState<string>('');
  const [orderCode, setOrderCode] = useState('');
  const currentData = typePurchase === OrderType ? cartBuyNow : data;
  const currentProducts = currentData?.products ?? [];
  const currentVoucher = currentData?.voucher ?? null;
  const autoAppliedTransportRef = useRef(false);
  
  useEffect(() => {
    if(!currentData?.delivery || transportData.length === 0) 
      return;

    const matchedTransport = transportData.find(
      (item) => item.id === currentData.delivery.deliveryMethodId
    );

    if (matchedTransport) {
      setSelectedTransport(matchedTransport);
    }
  }, [currentData?.delivery, transportData]);

  useEffect(() => {
    if (autoAppliedTransportRef.current) 
      return;
    if (!user?.defaultAddress?.fullAddress) 
      return;
    if (!currentProducts.length) 
      return;
    if (!transportData.length) 
      return;

    if (currentData?.delivery?.deliveryMethodId) 
      return;

    const defaultTransport = getDefaultTransport(transportData);
    if (!defaultTransport) 
      return;

    autoAppliedTransportRef.current = true;

    handleSelectTransport(defaultTransport);
  }, [
    user?.defaultAddress?.fullAddress,
    currentProducts.length,
    transportData,
    currentData?.delivery?.deliveryMethodId,
  ]);

  useEffect(() => {
    const fetchPaymentData = async () => {
      try {
        const res = await getPayments();
        const methods: PaymentMethodItem[] = res.data || [];
        setPaymentData(methods);

        const activeMethods = methods.filter((item) => item.isActive);
        const defaultMethod = activeMethods.find((item) => item.isDefault)?.code?.toLowerCase() || activeMethods[0]?.code?.toLowerCase() || '';
        setSelectedPayment(defaultMethod);
      } catch (error) {
        console.log(error);
        setPaymentData([]);
        setSelectedPayment('');
      }
    };

    const fetchTransportData = async () => {
      try {
        const res = await getDeliveryMethods();
        const methods: TransportItem[] = res.data || [];
        setTransportData(methods);
      } catch (error) {
        console.log(error);
      }
    };

    fetchPaymentData();
    fetchTransportData();
  }, []);

  useEffect(() => {
    setCrumb({
      name: 'Giỏ hàng',
      pathname: '/cart',
      childName: 'Thanh toán',
    });
  }, [setCrumb]);

  const handleQuantityChange = (productId: number, quantity: number) => {
    dispatch(updateCartItemQuantityAsync({ productId, quantity }));
  };

  const subtotal = currentProducts.reduce((sum, item) => {
    const quantity = Number(item?.quantity || 0);
    const unitFinalPrice =
      item?.promotion?.isEnabled && item?.promotion?.discountedPrice != null
        ? Number(item.promotion.discountedPrice || 0)
        : Number(item.price || 0) - Number(item.discount || 0);

    return sum + unitFinalPrice * quantity;
  }, 0);

  const productDiscount = currentProducts.reduce((sum, item) => {
    if (typeof item?.totalDiscount === 'number') {
      return sum + Number(item.totalDiscount || 0);
    }

    const quantity = Number(item?.quantity || 0);

    if (item?.promotion?.isEnabled && item?.promotion?.discountedPrice != null) {
      const originalPrice = Number(item?.price || 0);
      const discountedPrice = Number(item?.promotion?.discountedPrice || 0);
      return sum + Math.max(originalPrice - discountedPrice, 0) * quantity;
    }

    return sum + Number(item?.discount || 0) * quantity;
  }, 0);

  const voucherDiscount = Number(currentVoucher?.discount || 0);
  const deliveryFee = Number(currentData?.delivery?.amount || 0);
  const total = subtotal - voucherDiscount + deliveryFee;

  const summary = {
    subtotal,
    productDiscount,
    voucherDiscount,
    deliveryFee,
    total,
  };

  const beginCheckoutPayload = useMemo(() => {
    if (!currentData || !currentProducts.length) 
      return null;

    return {
      checkoutType: typePurchase,
      totalAmount: summary.total,
      subtotal: summary.subtotal,
      productDiscount: summary.productDiscount,
      voucherDiscount: summary.voucherDiscount,
      deliveryFee: summary.deliveryFee,
      currency: 'VND',
      itemCount: currentProducts.length,
      voucherCode: currentVoucher?.code,
      deliveryMethodName: selectedTransport?.name,
      items: currentProducts.map((item) =>
        cleanObject({
          name: item.name,
          price: item.promotion?.isEnabled
            ? item.promotion.discountedPrice
            : item.price,
          originalPrice: item.price,
          quantity: item.quantity,
          discount: item.totalDiscount,
          productType: item.productType,
          promotionName: item.promotion?.promotionName,
          discountPercent: item.promotion?.discountPercent,
        })
      )
    };
  }, [
    currentData,
    currentProducts,
    currentVoucher,
    selectedTransport,
    summary,
    typePurchase,
  ]);
  const trackedCheckoutRef = useRef<string | null>(null);
  
  useEffect(() => {
    if (!beginCheckoutPayload) 
      return;
    const trackKey = JSON.stringify({
      typePurchase,
      items: currentProducts.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      voucherCode: currentVoucher?.code ?? '',
      total: summary.total,
    });

    if (trackedCheckoutRef.current === trackKey) 
      return;
    trackedCheckoutRef.current = trackKey;
    trackBeginCheckout(beginCheckoutPayload, customerRef);
  }, [
    beginCheckoutPayload,
    currentProducts,
    currentVoucher,
    summary.total,
    typePurchase,
  ]);

  const handleOpenTransport = () => {
    if(!user?.defaultAddress?.fullAddress){
      showCustomToast({message: "Vui lòng nhập địa chỉ nhận hàng trước khi chọn đơn vị vận chuyển.", type: "error"})
      return;
    }
    setOpenTransport(true);
  };

  const handleSelectTransport = async (item: TransportItem) => {
    try {
      const res = await dispatch(
        applyDeliveryAsync({
          address: user.defaultAddress.fullAddress,
          deliveryId: item.id,
        })
      ).unwrap();

      if (res?.success) {
        setSelectedTransport(item);
        setOpenTransport(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleCheckOut = async() => {
    setLoadingPayment(true)
    try {
      if(!user) {
        dispatch(openLogin());
        return;
      }
      if (user.defaultAddress) {
        if (selectedTransport) {
          const baseUrl = `${window.location.origin}/account?tab=orders`;
          const paymentMethod = paymentData.find(
            (item) => item.code.toUpperCase() === selectedPayment.toUpperCase()
          );

          const res = await dispatch(checkOutAsync({ paymentInfo: paymentMethod, baseUrl })).unwrap();
          if (res.success) {
            setShowPaymentModal(true)
            setUrlLink(res.urlCode)
            setOrderCode(res.orderCode)
            // router.push(`/account?tab=orders&orderCode=${res.orderCode}`);
          }
        } else {
          showCustomToast({
            message: 'Vui lòng chọn đơn vị vận chuyển',
            type: 'error',
          });
        }
      } else {
        showCustomToast({
          message: 'Vui lòng thêm địa chỉ',
          type: 'error',
        });
      }
    } catch (error) {
      console.log(error);
      showCustomToast({
        message: error || "Mua hàng thất bại",
        type: 'error',
      });
    } finally{
      setLoadingPayment(false)
    }
  };

  const handlePaymentAsync = async() => {
    try {
      router.push(`/account?tab=orders&orderCode=${orderCode}`);
      await dispatch(clearCart());
      await dispatch(clearBuyNowItem());
      RemoveCart();
      RemoveCartByNow();
    } catch (error) {
      console.log(error)
    }
  }

  const openModalAddress = () => {
    if(!user){
      dispatch(openLogin());
      return;
    }
    setOpenModal(true);
  };

  const closeVoucherModal = () => {
    setIsVoucherOpen(false);
  };

  const closeVoucherDetailModal = () => {
    setIsVoucherDetailOpen(false);
  };

  const handleOpenCondition = (coupon: Coupon) => {
    setSelectedCoupon(coupon);
    setIsVoucherOpen(false);
    setIsVoucherDetailOpen(true);
  };

  const handleBackToVoucherList = () => {
    setIsVoucherDetailOpen(false);
    setIsVoucherOpen(true);
  };

  const handleAddVoucher = async (value: string) => {
    if (!value) return;

    try {
      setIsLoadingVoucher(true);
      await dispatch(applyVoucherAsync({ voucher: value })).unwrap();
      showCustomToast({
        message: 'Thêm voucher thành công',
        type: 'success',
      });
    } catch (error) {
      showCustomToast({
        message: error || 'Thêm voucher thất bại',
        type: 'error',
      });
    } finally {
      setIsLoadingVoucher(false);
    }
  };

  const handleDeleteVoucher = async () => {
    setIsLoadingVoucher(true);
    try {
      await dispatch(removeVoucherAsync());
      showCustomToast({
        message: 'Xoá voucher thành công',
        type: 'success',
      });
    } catch (error) {
      showCustomToast({
        message: error || 'Xoá voucher thất bại',
        type: 'error',
      });
    } finally {
      setIsLoadingVoucher(false);
    }
  };

  if (!currentData) 
    return <Loader />;

  return (
    <>
      <div className="bg-[#FFF8F5] w-full py-3">
        <div className="container-page py-3 flex flex-col gap-2">
          <Breadcrumb />

          <div className="w-full flex gap-3 items-start">
            <div className="flex-1 flex flex-col gap-5 mt-3">
              <div className="w-full p-4 bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]">
                {user?.defaultAddress ? (
                  <div className="flex flex-col gap-2 md:gap-5 justify-between h-full">
                    <div className="flex items-start md:items-center justify-between">
                      <div className="flex flex-col md:flex-row gap-2">
                        <div className="flex gap-2 items-center">
                          <Image
                            src={appImages.iconMapPin}
                            alt="icon-map-pin"
                            width={24}
                            height={20}
                          />
                          <p className="text-base font-bold text-[#0A0A0A]">
                            {user.defaultAddress.receiverName || ''}
                          </p>
                        </div>
                        <p className="text-[#E5E5E5] hidden md:block">|</p>
                        <p className="text-sm font-normal text-[#737373]">
                          (+84) {user.defaultAddress.phone || ''}
                        </p>
                      </div>
                      <ChevronRight width={20} height={20} />
                    </div>
                    <h3 className="text-sm font-normal text-[#737373]">
                      {user?.defaultAddress?.fullAddress || ''}
                    </h3>
                  </div>
                ) : (
                  <div className="h-[128px] p-4 flex flex-col items-center justify-between">
                    <div className="flex flex-col items-center">
                      <h3 className="text-base font-normal text-[#0A0A0A]">
                        Chưa có địa chỉ
                      </h3>
                      <p className="text-sm font-normal text-[#737373]">
                        Hãy thêm địa chỉ để mua hàng bạn nhé!
                      </p>
                    </div>
                    <Button
                      onClick={openModalAddress}
                      className="py-2 px-4 rounded-[8px] w-[164px] h-9 bg-[#EB5E25] hover:bg-[#EB5E25] btn-hover-glow flex items-center gap-2"
                    >
                      {/* <Image
                        src={appImages.iconPlusAddress}
                        alt="icon-address"
                        width={16}
                        height={16}
                      /> */}
                      <Plus className="w-4 h-4 text-white" />
                      <p className="text-sm leading-5 font-medium text-[#FAFAFA]">
                        Thêm địa chỉ mới
                      </p>
                    </Button>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-[8px] flex flex-col shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
                <div className="grid md:grid-cols-[1fr_180px_80px_75px] items-center border-b px-4 py-[15.5px]">
                  <h3 className="font-bold text-base text-black">
                    Sản phẩm ({currentProducts.length || 0})
                  </h3>
                  <h3 className="hidden md:block text-base text-[#737373] text-center">
                    Số lượng
                  </h3>
                  <h3 className="hidden md:block text-base text-[#737373] text-right">
                    Thành tiền
                  </h3>
                </div>

                <div className="px-4">
                  {currentProducts.map((item: any) => (
                    <ProductItem
                      key={item.id}
                      item={item}
                      showDelete={false}
                      showQuantity={false}
                      onQuantityChange={handleQuantityChange}
                      isCheckoutPage
                    />
                  ))}
                </div>
              </div>

              <div className="md:hidden">
                <VoucherCart
                  onDeleteVoucher={handleDeleteVoucher}
                  voucher={currentVoucher}
                  isLoading={isLoadingVoucher}
                  onOpenModal={() => setIsVoucherOpen(true)}
                  onAddVoucher={handleAddVoucher}
                />
              </div>

              <div className="w-full flex flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]">
                <div className="w-full h-[60%] flex justify-between items-center border-b p-4">
                  <h3 className="text-base font-bold text-[#0A0A0A]">
                    Đơn vị vận chuyển
                  </h3>
                  <button
                    onClick={handleOpenTransport}
                    className="font-medium text-sm text-[#EB5E25] hover:opacity-85"
                  >
                    Thay đổi
                  </button>
                </div>

                <div className="flex-1 py-3 px-4">
                  {loading ? (
                    <div className="w-full h-[56px] border rounded-[8px] border-[#E5E5E5] px-4 flex items-center justify-center bg-white">
                      <div className="flex items-center gap-2">
                        <span className="transport-dot" />
                        <span className="transport-dot" />
                        <span className="transport-dot" />
                      </div>
                    </div>
                  ) : selectedTransport ? (
                    <div className="w-full flex justify-between h-[56px] border rounded-[8px] border-[#E5E5E5] py-2 px-4">
                      <div className="flex gap-3">
                        <Image
                          src={getTransportIcon(selectedTransport.code)}
                          alt="icon-transport"
                          width={40}
                          height={40}
                        />
                        <div className="flex flex-col">
                          <h3 className="text-sm font-normal text-[#0A0A0A]">
                            {currentData?.delivery?.deliveryMethodName ||
                              `${selectedTransport.name} (Tiêu chuẩn)`}
                          </h3>
                          <p className="text-xs font-normal text-[#737373]">
                            Thời gian: <span>Dự kiến giao 1 ngày</span>
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-[#0A0A0A]">
                        {formatPrice(currentData?.delivery?.amount || 0)}
                      </p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="w-full py-2 btn-hover-glow text-[#737373] text-sm hover:cursor-pointer hover:opacity-85 px-4 flex items-center justify-center border rounded-[8px] border-[#E5E5E5] bg-white"
                      onClick={handleOpenTransport}
                    >
                      Vui lòng chọn đơn vị vận chuyển
                    </button>
                  )}
                </div>
              </div>

              <div className="w-full flex flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]">
                <div className="w-full h-[15%] border-b flex items-center p-4">
                  <h3 className="text-base font-bold text-[#0A0A0A]">
                    Chọn hình thức thanh toán
                  </h3>
                </div>

                <div className="flex-1 p-4">
                  {paymentData ? (
                    <PaymentMethodList
                      methods={paymentData}
                      value={selectedPayment}
                      onChange={setSelectedPayment}
                    />
                  ) : (
                    <Loader />
                  )}
                </div>
              </div>

              <div className="md:hidden">
                <PaymentDetail
                  paymentText="Hoàn Tất Thanh Toán"
                  loading={loading}
                  isCheckout
                  summary={summary}
                  onCheckout={handleCheckOut}
                />
              </div>
            </div>

            <div className="hidden md:flex w-[31.3%] mt-3 flex-col gap-8">
              <VoucherCart
                onDeleteVoucher={handleDeleteVoucher}
                voucher={currentVoucher}
                isLoading={isLoadingVoucher}
                onAddVoucher={handleAddVoucher}
                onOpenModal={() => setIsVoucherOpen(true)}
              />

              <PaymentDetail
                paymentText="Hoàn Tất Thanh Toán"
                loading={loadingPayment}
                isCheckout
                summary={summary}
                onCheckout={handleCheckOut}
              />
            </div>
          </div>
        </div>
      </div>

      <Transport
        isOpen={openTransport}
        methods={transportData}
        onClose={() => setOpenTransport((prev) => !prev)}
        selectedMethod={selectedTransport}
        onSelect={handleSelectTransport}
      />

      <AddressModal
        isOpen={openModal}
        onClose={() => setOpenModal((prev) => !prev)}
      />

      <VoucherModal
        isOpen={isVoucherOpen}
        appliedCouponCode={currentData?.voucher?.code}
        onClickCoupon={(val) => {
          handleAddVoucher(val);
          setIsVoucherOpen((prev) => !prev);
        }}
        onClose={closeVoucherModal}
        onOpenCondition={handleOpenCondition}
      />

      <VoucherDetailModal
        data={selectedCoupon}
        isOpen={isVoucherDetailOpen}
        onClose={closeVoucherDetailModal}
        onBack={handleBackToVoucherList}
      />

      <PaymentModal 
        isOpen={showPaymentModal}
        loading={loadingPayment}
        urlLink={urlLink}
        onPayment={handlePaymentAsync}
        onClose={() => setShowPaymentModal(prev => !prev)}
      />
    </>
  );
};

export default Checkout;