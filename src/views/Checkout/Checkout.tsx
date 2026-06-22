'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { AlertTriangle } from 'lucide-react';

import { getDeliveryMethods, getPayments } from '@/actions/common';
import AddressModal from '@/components/address/AddressModal';
import { usePhoneConfirmed } from '@/hook/usePhoneConfirmed';
import { openLogin, openVerifyPhone } from '@/redux/store/slices/auth/authModal.reducer';
import Breadcrumb from '@/components/layout/breadcrumb';
import { Loader } from '@/components/loading/loading';
import SpinLoader from '@/components/loading/SpinLoader';
import StoreModal from '@/components/modal/storeModal';
import PaymentMethodList from '@/components/payment/PaymentMethodList';
import { showCustomToast } from '@/components/toast/CustomToast';
import Transport from '@/components/transport/Transport';
import { Form } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from '@/components/ui/select';
import VoucherDetailModal from '@/components/voucher/VoucherDetailModal';
import VoucherModal from '@/components/voucher/VoucherModal';
import { appImages } from '@/constants/appInfo';
import { getDefaultTransport, OrderType } from '@/constants/order';
import { AddressTamp } from '@/interface/auth';
import { PaymentMethodItem, TransportItem } from '@/interface/cart';
import { Coupon } from '@/interface/coupon';
import { getCustomerRefFromUser } from '@/lib/analytics/customer-ref';
import { trackBeginCheckout } from '@/lib/analytics/ecommerce';
import {
  cleanObject,
  formatPrice,
  getTransportIcon
} from '@/lib/helper';
import {
  applyDeliveryAsync,
  applyVoucherAsync,
  checkOutAsync,
  removeVoucherAsync,
  updateCartItemQuantityAsync,
} from '@/redux/store/slices/cart/cart.action';
import { AppDispatch, RootState } from '@/redux/store/store';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import { getTaxInfo } from '../Account/components/RecurringOrder/services/recurringOrder.service';
import { TaxInfo } from '../Account/components/RecurringOrder/type';
import { groupCartItemsByPromotion } from '../CartPage/cartItem.helper';
import PaymentDetail from '../CartPage/components/PaymentDetail';
import ProductItem from '../CartPage/components/ProductItem';
import PromotionGroupItem from '../CartPage/components/PromotionGroupItem';
import VoucherCart from '../CartPage/components/Voucher';
import CustomerInfoForm from './component/CustomerInfoForm';
import {
  buildDeliveryTimeOptions,
  buildExpectedDeliveredTime,
  DELIVERY_TIME_DEFAULT_VALUE,
  isCurrentTimeWithinStoreRange,
} from './helper';
import {
  CheckoutCustomerFormValues,
  checkoutCustomerSchema,
} from './schema';

type DeliveryTimeOption = {
  value: string;
  label: string;
};

const Checkout = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const searchParams = useSearchParams();

  const setCrumb = useBreadcrumbStore((state) => state.setCrumb);

  const user = useSelector((state: RootState) => state.auth.user);
  const { data, cartBuyNow, loading, finalPrice , storeId, storeInfo } = useSelector((state: RootState) => state.cart);
  const isPhoneConfirmed = usePhoneConfirmed();
  const addressTamp: AddressTamp = useSelector((state: RootState) => state.auth.guestAddress);

  const [paymentData, setPaymentData] = useState<PaymentMethodItem[]>([]);
  const [transportData, setTransportData] = useState<TransportItem[]>([]);
  const [selectedTransport, setSelectedTransport] = useState<TransportItem | null>(null);
  const [selectedPayment, setSelectedPayment] = useState('');
  const [typePurchase, setTypePurchase] = useState<'cart' | 'buy_now'>('cart');

  const [openModal, setOpenModal] = useState(false);
  const [openStoreModal, setOpenStoreModal] = useState(false);
  const [openTransport, setOpenTransport] = useState(false);
  const [isVoucherOpen, setIsVoucherOpen] = useState(false);
  const [isVoucherDetailOpen, setIsVoucherDetailOpen] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);

  const [isLoadingVoucher, setIsLoadingVoucher] = useState(false);
  const [loadingPayment, setLoadingPayment] = useState(false);

  const [orderNote, setOrderNote] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [deliveryTimeOptions, setDeliveryTimeOptions] = useState<
    DeliveryTimeOption[]
  >([]);
  const [isDeliveryStoreOpen, setIsDeliveryStoreOpen] = useState(true);
  const [isDesktopDeliveryTimeOpen, setIsDesktopDeliveryTimeOpen] = useState(false);
  const [isMobileDeliveryTimeOpen, setIsMobileDeliveryTimeOpen] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [deliveryStoreInfo, setDeliveryStoreInfo] = useState({
    storeName: '',
    openTime: '',
    closeTime: '',
  });

  const lastAppliedAddressRef = useRef<string>('');
  const autoAppliedTransportRef = useRef(false);
  const trackedCheckoutRef = useRef<string | null>(null);
  const desktopDeliveryTimeTriggerRef = useRef<HTMLButtonElement | null>(null);
  const mobileDeliveryTimeTriggerRef = useRef<HTMLButtonElement | null>(null);

  const isBuyNow = searchParams.get('type') === OrderType;
  const customerRef = useMemo(() => getCustomerRefFromUser(user), [user]);
  const form = useForm<CheckoutCustomerFormValues>({
    resolver: zodResolver(checkoutCustomerSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      isRedInvoice: false,
      companyName: '',
      taxCode: '',
      isTaxCodeVerified: false,
      companyAddress: '',
      invoiceEmail: '',
    },
  });

  useEffect(() => {
    form.reset({
      fullName: user?.fullName || '',
      phone: user?.phone || '',
      email: user?.email || '',
      isRedInvoice: false,
      companyName: '',
      taxCode: '',
      isTaxCodeVerified: false,
      companyAddress: '',
      invoiceEmail: '',
    });
  }, [user, form]);

  useEffect(() => {
    setTypePurchase(isBuyNow ? OrderType : 'cart');
  }, [isBuyNow]);

  useEffect(() => {
    setCrumb({
      name: 'Giỏ hàng',
      pathname: '/cart',
      childName: 'Thanh toán',
    });
  }, [setCrumb]);

  const currentData = useMemo(() => {
    return typePurchase === OrderType ? cartBuyNow : data;
  }, [typePurchase, cartBuyNow, data]);

  const currentProducts = currentData?.products ?? [];
  const currentVoucher = currentData?.voucher ?? null;
  const groupedCheckoutItems = useMemo(() => groupCartItemsByPromotion(currentProducts),[currentProducts]);

  const guestAddress = useMemo<AddressTamp | null>(() => {
    if (user) 
      return null;
    return addressTamp;
  }, [user, addressTamp]);

  const resolvedAddress = user?.defaultAddress?.fullAddress || guestAddress?.fullAddress || guestAddress?.address || '';
  
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [paymentRes, transportRes] = await Promise.all([
          getPayments(),
          getDeliveryMethods(),
        ]);

        const paymentMethods: PaymentMethodItem[] = paymentRes?.data || [];
        const deliveryMethods: TransportItem[] = transportRes?.data || [];

        setPaymentData(paymentMethods);
        setTransportData(deliveryMethods);

        const activeMethods = paymentMethods.filter((item) => item.isActive);
        const defaultMethod =
          activeMethods.find((item) => item.isDefault)?.code?.toLowerCase() ||
          activeMethods[0]?.code?.toLowerCase() ||
          '';

        setSelectedPayment(defaultMethod);
      } catch (error) {
        console.log(error);
        setPaymentData([]);
        setTransportData([]);
        setSelectedPayment('');
      }
    };

    fetchInitialData();
  }, []);

  useEffect(() => {
    if (!currentData?.delivery || transportData.length === 0) return;

    const matchedTransport = transportData.find(
      (item) => item.id === currentData.delivery.deliveryMethodId
    );

    if (matchedTransport) {
      setSelectedTransport(matchedTransport);
    }
  }, [currentData?.delivery, transportData]);

  useEffect(() => {
    if (!storeInfo) return;

    const nextDeliveryTimeOptions = buildDeliveryTimeOptions(storeInfo.openTime, storeInfo.closeTime);

    setDeliveryStoreInfo({storeName: storeInfo.storeName || '', openTime: storeInfo.openTime || '', closeTime: storeInfo.closeTime || ''});
    setDeliveryTimeOptions(nextDeliveryTimeOptions);
    setIsDeliveryStoreOpen(isCurrentTimeWithinStoreRange(storeInfo.openTime, storeInfo.closeTime));
    setDeliveryTime((currentValue) => {
      if (currentValue && nextDeliveryTimeOptions.some((option) => option.value === currentValue)) 
        return currentValue;
      return '';
    });
  }, [storeInfo]);

  useEffect(() => {
    autoAppliedTransportRef.current = false;
  }, [resolvedAddress, typePurchase]);

  useEffect(() => {
    if (autoAppliedTransportRef.current) return;
    if (!resolvedAddress) return;
    if (!currentProducts.length) return;
    if (!transportData.length) return;
    
    const addressChanged =
      lastAppliedAddressRef.current &&
      lastAppliedAddressRef.current !== resolvedAddress;
    const hasDelivery = !!currentData?.delivery?.deliveryMethodId;
    const hasStore = !!storeId;
    if (hasDelivery && hasStore && !addressChanged) {
      lastAppliedAddressRef.current = resolvedAddress;
      return;
    }
    const defaultTransport = selectedTransport || getDefaultTransport(transportData);
    if (!defaultTransport) return;

    autoAppliedTransportRef.current = true;
    lastAppliedAddressRef.current = resolvedAddress;
    void handleSelectTransport(defaultTransport);
  }, [
    resolvedAddress,
    currentProducts.length,
    transportData,
    currentData?.delivery?.deliveryMethodId,
    selectedTransport,
    storeId
  ]);


  const summary = useMemo(() => {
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

    return {
      subtotal,
      productDiscount,
      voucherDiscount,
      deliveryFee,
      total,
    };
  }, [currentProducts, currentVoucher, currentData?.delivery?.amount]);

  const beginCheckoutPayload = useMemo(() => {
    if (!currentData || !currentProducts.length) return null;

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
          price: item.promotion?.isEnabled ? item.promotion.discountedPrice : item.price,
          originalPrice: item.price,
          quantity: item.quantity,
          discount: item.totalDiscount,
          productType: item.productType,
          promotionName: item.promotion?.promotionName,
          discountPercent: item.promotion?.discountPercent,
        })
      ),
    };
  }, [currentData, currentProducts, currentVoucher, selectedTransport, summary, typePurchase]);

  useEffect(() => {
    if (!beginCheckoutPayload) return;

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

    if (trackedCheckoutRef.current === trackKey) return;

    trackedCheckoutRef.current = trackKey;
    trackBeginCheckout(beginCheckoutPayload, customerRef);
  }, [
    beginCheckoutPayload,
    currentProducts,
    currentVoucher?.code,
    summary.total,
    typePurchase,
    customerRef,
  ]);

  const handleQuantityChange = (productId: number, quantity: number) => {
    dispatch(updateCartItemQuantityAsync({ productId, quantity }));
  };

  const handleOpenTransport = () => {
    if (!resolvedAddress) {
      showCustomToast({
        message: 'Vui lòng nhập địa chỉ nhận hàng trước khi chọn đơn vị vận chuyển.',
        type: 'error',
      });
      return;
    }

    setOpenTransport(true);
  };

  const handleOpenDeliveryTimeSelect = (open: boolean, setOpenState: (open: boolean) => void) => {
    if (!open) {
      setOpenState(false);
      return;
    }
    if (!resolvedAddress) {
      showCustomToast({
        message: 'Vui lòng nhập địa chỉ nhận hàng trước khi chọn giờ giao hàng.',
        type: 'error',
      });
      return;
    }

    setOpenState(true);
  };

  const openDeliveryTimeDropdown = useCallback(() => {
    setOpenStoreModal(false);
    setIsDesktopDeliveryTimeOpen(false);
    setIsMobileDeliveryTimeOpen(false);
    window.requestAnimationFrame(() => {
      const desktopTrigger = desktopDeliveryTimeTriggerRef.current;
      const mobileTrigger = mobileDeliveryTimeTriggerRef.current;
      const triggerRef = desktopTrigger?.offsetParent !== null ? desktopDeliveryTimeTriggerRef : mobileTrigger?.offsetParent !== null ? mobileDeliveryTimeTriggerRef : desktopDeliveryTimeTriggerRef

      triggerRef.current?.focus();
      triggerRef.current?.click();
    })
  }, [])

  const handleSelectTransport = async (item: TransportItem) => {
    if (!resolvedAddress) {
      showCustomToast({
        message: 'Vui lòng thêm địa chỉ nhận hàng',
        type: 'error',
      });
      return;
    }

    try {
      const lat = user?.defaultAddress?.lat || addressTamp?.lat;
      const long = user?.defaultAddress?.long || addressTamp?.long;
      const res = await dispatch(
        applyDeliveryAsync({
          address: resolvedAddress,
          deliveryId: item.id,
          latitude: lat,
          longitude: long,
        })
      ).unwrap();
      if (res?.success) {
        const deliveryIsOpen = isCurrentTimeWithinStoreRange(
          res.openTime,
          res.closeTime
        );
        const nextDeliveryTimeOptions = buildDeliveryTimeOptions(
          res.openTime,
          res.closeTime
        );

        setSelectedTransport(item);
        setOpenTransport(false);
        setIsDeliveryStoreOpen(deliveryIsOpen);
        setDeliveryStoreInfo({
          storeName: res.storeName || '',
          openTime: res.openTime || '',
          closeTime: res.closeTime || '',
        });

        setDeliveryTimeOptions(nextDeliveryTimeOptions);
        setDeliveryTime((currentValue) => {
          if (
            nextDeliveryTimeOptions.some((option) => option.value === currentValue)
          ) {
            return currentValue;
          }

          return '';
        });
      } else {
        autoAppliedTransportRef.current = false;
      }
    } catch (error) {
      console.log(error);
      autoAppliedTransportRef.current = false;
      showCustomToast({
        message: error,
        type: 'error',
      });
    }
  };

  const handleGetTaxInfo = async (taxCode: string) => {
    try {
      const res = await getTaxInfo(taxCode);

      if (res?.success && res?.data) {
        return res.data as TaxInfo;
      }
    } catch (error) {
      console.error('Error fetching tax info:', error);
    }

    return null;
  };

  const reCheckInvoiceInfo = async (data: CheckoutCustomerFormValues) => {
    if (!data.isRedInvoice || !data.taxCode) {
      return data;
    }

    const res = await handleGetTaxInfo(data.taxCode.trim());

    if (!res) {
      form.setError(
        'taxCode',
        {
          type: 'manual',
          message: 'Mã số thuế không hợp lệ. Vui lòng nhập lại.',
        },
        { shouldFocus: true }
      );
      form.setValue('isTaxCodeVerified', false, {
        shouldDirty: true,
        shouldTouch: true,
      });
      return null;
    }

    const nextData = {
      ...data,
      companyName: res.companyName || data.companyName,
      taxCode: res.taxCode || data.taxCode,
      companyAddress: res.address || data.companyAddress,
      isTaxCodeVerified: true,
    };

    form.setValue('companyName', nextData?.companyName || '');
    form.setValue('taxCode', nextData?.taxCode || '');
    form.setValue('companyAddress', nextData?.companyAddress || '');
    form.setValue('isTaxCodeVerified', true);

    return nextData;
  };

  const onSubmitCheckout = async (formValues: CheckoutCustomerFormValues) => {
    if (loadingPayment || loading) return;

    const outOfStockItem = data?.products?.find((item: any) => {
      return item?.stockQuantity <= 0 || item?.isOutOfStock || item?.outOfStock;
    });

    if(outOfStockItem){
      showCustomToast({
        message: `Sản phẩm "${outOfStockItem.name}" hiện đã hết hàng. Vui lòng xoá sản phẩm khỏi giỏ hàng trước khi mua.`,
        type: "error",
      })
      return;
    }

    const nextData = !formValues.isTaxCodeVerified ? await reCheckInvoiceInfo(formValues) : formValues;

    if (!nextData) return;

    const submitData = {
      ...nextData,
      orderNote,
      expectedDeliveredTime: buildExpectedDeliveredTime(
        deliveryTime,
        !isDeliveryStoreOpen
      ),
    };
    if (!resolvedAddress) {
      showCustomToast({
        message: 'Vui lòng thêm địa chỉ',
        type: 'error',
      });
      return;
    }

    if (!selectedTransport) {
      showCustomToast({
        message: 'Vui lòng chọn đơn vị vận chuyển',
        type: 'error',
      });
      return;
    }

    if (!isDeliveryStoreOpen && !deliveryTime) {
      setOpenStoreModal(true);
      return;
    }

    const paymentMethod = paymentData.find(
      (item) => item.code?.toUpperCase() === selectedPayment?.toUpperCase()
    );

    if (!paymentMethod) {
      showCustomToast({
        message: 'Vui lòng chọn hình thức thanh toán',
        type: 'error',
      });
      return;
    }

    setLoadingPayment(true);
    let isRedirectingExternal = false;

    try {
      const baseUrl = `${window.location.origin}/account?tab=orders`;
      const long = !!user ? user?.defaultAddress.long : addressTamp.long;
      const lat = !!user ? user?.defaultAddress.lat : addressTamp.lat;
      const res = await dispatch(
        checkOutAsync({ 
          paymentInfo: paymentMethod, 
          customer: submitData, 
          baseUrl, 
          address: resolvedAddress,
          lat,
          long,
        })
      ).unwrap();
      if (res?.success) {
        if (res.payUrl) {
          isRedirectingExternal = true;
          window.location.href = res.payUrl;
          return;
        }
        setShowLoader(true)
      }
    } catch (error: any) {
      console.log(error);
      showCustomToast({
        message: error || 'Mua hàng thất bại',
        type: 'error',
      });
    } finally {
      if (!isRedirectingExternal) {
        setShowLoader(false)
        setLoadingPayment(false);
      }
    }
  };

  const handleCheckout = () => {
    if (isPhoneConfirmed) {
      form.handleSubmit(onSubmitCheckout)();
    } else {
      dispatch(openVerifyPhone());
    }
  };

  const closeVoucherModal = () => setIsVoucherOpen(false);
  const closeVoucherDetailModal = () => setIsVoucherDetailOpen(false);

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
    if (!value) 
      return;

    try {
      setIsLoadingVoucher(true);
      await dispatch(applyVoucherAsync({ voucher: value })).unwrap();

      showCustomToast({
        message: 'Thêm voucher thành công',
        type: 'success',
      });
    } catch (error: any) {
      showCustomToast({
        message: error || 'Thêm voucher thất bại',
        type: 'error',
      });
    } finally {
      setIsLoadingVoucher(false);
    }
  };

  const handleDeleteVoucher = async () => {
    try {
      setIsLoadingVoucher(true);
      await dispatch(removeVoucherAsync()).unwrap();

      showCustomToast({
        message: 'Xoá voucher thành công',
        type: 'success',
      });
    } catch (error: any) {
      showCustomToast({
        message: error || 'Xoá voucher thất bại',
        type: 'error',
      });
    } finally {
      setIsLoadingVoucher(false);
    }
  };

  if (!currentData) {
    return <Loader />;
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmitCheckout)}>
          <div className="bg-[#FFF8F5] w-full py-3">
            <div className="container-page py-3 flex flex-col gap-2">
              <Breadcrumb />

              <div className="w-full flex gap-3 items-start">
                <div className="flex-1 flex flex-col gap-5 mt-3">
                  <div className="bg-white rounded-[8px] flex flex-col shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
                    <div className="grid md:grid-cols-[1fr_284px] items-center border-b p-4">
                      <h3 className="font-bold text-base text-black">
                        Sản phẩm ({currentProducts.length})
                      </h3>
                      <div className='grid grid-cols-[120px_84px_32px] gap-6'>
                        <h3 className="hidden md:block text-base text-[#737373] text-center">
                          Số lượng
                        </h3>
                        <h3 className="hidden md:block text-base text-[#737373] text-right">
                          Thành tiền
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 px-3 py-4">
                      {groupedCheckoutItems.map((entry) => {
                        if (entry.type === 'promotion') {
                          return (
                            <PromotionGroupItem
                              key={entry.key}
                              items={entry.items}
                              showDelete={false}
                              showQuantity={false}
                              onQuantityChange={handleQuantityChange}
                              isCheckoutPage
                            />
                          );
                        }

                        return (
                          <ProductItem
                            key={entry.key}
                            item={entry.item}
                            showDelete={false}
                            showQuantity={false}
                            onQuantityChange={handleQuantityChange}
                            isCheckoutPage
                          />
                        );
                      })}
                    </div>
                  </div>

                  <div className="w-full flex flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]">
                    <div className="w-full border-b flex items-center justify-between p-4">
                      <h3 className="text-base font-bold text-[#0A0A0A]">
                        Thông tin khách hàng
                      </h3>
                    </div>

                    <CustomerInfoForm
                      control={form.control}
                      watch={form.watch}
                      setValue={form.setValue}
                      trigger={form.trigger}
                      onGetTaxInfo={handleGetTaxInfo}
                    />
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

                  <div className="md:hidden flex w-full flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]">
                    <div className="w-full border-b flex items-center p-4">
                      <h3 className="text-base font-bold text-[#0A0A0A]">
                        Phương thức thanh toán
                      </h3>
                    </div>

                    <div className="flex-1 p-4">
                      <PaymentMethodList
                        methods={paymentData}
                        value={selectedPayment}
                        onChange={setSelectedPayment}
                      />
                    </div>
                  </div>

                  <div className="w-full flex flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]">
                    <div className="w-full flex justify-between items-center border-b p-4">
                      <h3 className="text-base font-bold text-[#0A0A0A]">
                        Đơn vị vận chuyển
                      </h3>
                      {
                        selectedTransport && (
                          <button
                            type="button"
                            onClick={handleOpenTransport}
                            className="font-medium text-sm text-[#EB5E25] hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:opacity-50"
                          >
                            Thay đổi
                          </button>
                        )
                      }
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
                        <div className="flex flex-col gap-3">
                          <div className="w-full flex justify-between min-h-[56px] h-auto border rounded-[8px] border-[#E5E5E5] py-2 px-4 items-center">
                            <div className="flex gap-3 items-center">
                              <Image
                                src={getTransportIcon(selectedTransport.code)}
                                alt="icon-transport"
                                width={40}
                                height={40}
                                className="shrink-0 object-contain"
                              />
                              <div className="flex flex-col">
                                <h3 className="text-sm font-normal text-[#0A0A0A] leading-tight">
                                  {currentData?.delivery?.deliveryMethodName ||
                                    `${selectedTransport.name} (Tiêu chuẩn)`}
                                </h3>
                                <p className="text-xs font-normal text-[#737373]">
                                  Thời gian: <span>Dự kiến giao 1 ngày</span>
                                </p>
                              </div>
                            </div>
                            <span className={`text-xs ${currentData?.delivery?.exceedLimit ? 'shrink-0 text-[#EA580C] italic ml-2 text-right' : 'text-[#0A0A0A] ml-2 text-right'}`}>
                              {currentData?.delivery?.exceedLimit ? 'Thỏa thuận' : formatPrice(currentData?.delivery?.amount || 0)}
                            </span>
                          </div>
                          {currentData?.delivery?.exceedLimit && (
                            <div className="flex items-center gap-2 rounded-[8px] border border-[#FFEDD5] bg-[#FFF8F5] p-3">
                              <AlertTriangle className="shrink-0 text-[#EB5E25]" size={16} />
                              <p className="text-sm font-medium leading-relaxed text-[#404040]">
                                Đơn hàng vượt quá giới hạn vận chuyển. Đơn sẽ được book xe riêng, phí vận chuyển sẽ được thỏa thuận sau.
                              </p>
                            </div>
                          )}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={handleOpenTransport}
                          className="w-full py-2 text-[#737373] text-sm hover:cursor-pointer hover:opacity-85 px-4 flex items-center justify-center border rounded-[8px] border-[#E5E5E5] bg-white"
                        >
                          Vui lòng nhập địa chỉ nhận hàng
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="md:hidden w-full flex flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]">
                    <div className="w-full border-b flex items-center p-4">
                      <h3 className="text-base font-bold text-[#0A0A0A]">
                        Thông tin đặt hàng
                      </h3>
                    </div>

                    <div className="px-4 py-3">
                      <div className="relative">
                        <Image
                          src={appImages.NotebookPen}
                          alt="icon-note"
                          width={16}
                          height={16}
                          className="absolute left-3 top-1/2 z-10 -translate-y-1/2 opacity-60 pointer-events-none"
                        />
                        <Input
                          value={orderNote}
                          onChange={(e) => setOrderNote(e.target.value)}
                          placeholder="Nhập ghi chú"
                          className="pl-10 h-10 rounded-[8px] border-[#E5E5E5] text-sm placeholder:text-[#737373] focus-visible:ring-[#EB5E25] focus-visible:border-[#EB5E25]"
                        />
                      </div>
                    </div>

                    <div className="px-4 pb-3">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-[#0A0A0A]">
                          Hẹn giờ giao hàng
                        </label>

                        <div className="relative">
                          <Image
                            src={appImages.iconClockGrey}
                            alt="icon-note"
                            width={16}
                            height={16}
                            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 opacity-60 pointer-events-none"
                          />

                          <Select
                            value={deliveryTime}
                            onValueChange={(value) => {
                              setDeliveryTime(
                                value === DELIVERY_TIME_DEFAULT_VALUE ? '' : value
                              );
                            }}
                            open={isDesktopDeliveryTimeOpen}
                            onOpenChange={(open) =>
                              handleOpenDeliveryTimeSelect(open, setIsDesktopDeliveryTimeOpen)
                            }
                          >
                            <SelectTrigger
                              ref={desktopDeliveryTimeTriggerRef}
                              className="h-10 rounded-[8px] border-[#E5E5E5] pl-10 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] !ring-0 !ring-offset-0 data-[state=open]:!ring-1 ring-[#EB5E25] text-sm text-[#0A0A0A]"
                            >
                              <SelectValue
                                placeholder={
                                  isDeliveryStoreOpen
                                    ? 'Chọn khung giờ giao hàng'
                                    : 'Chọn khung giờ giao hàng cho ngày mai'
                                }
                              />
                            </SelectTrigger>
                            <SelectContent
                              side="bottom"
                              align="start"
                              sideOffset={6}
                              avoidCollisions={false}
                              className="max-h-[220px]"
                            >
                              <SelectViewport className="max-h-[220px] overflow-y-auto">
                                <SelectItem
                                  value={DELIVERY_TIME_DEFAULT_VALUE}
                                  className="cursor-pointer focus:bg-[#FFF8F5] focus:text-[#0A0A0A]"
                                >
                                  Mặc định
                                </SelectItem>
                                {deliveryTimeOptions.map((option) => (
                                  <SelectItem
                                    key={option.value}
                                    value={option.value}
                                    className="cursor-pointer focus:bg-[#FFF8F5] focus:text-[#0A0A0A]"
                                  >
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectViewport>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="md:hidden">
                    <PaymentDetail
                      paymentText="Thanh Toán"
                      loading={loadingPayment}
                      isCheckout
                      summary={summary}
                      onCheckout={handleCheckout}
                    />
                  </div>
                </div>

                <div className="hidden md:flex w-[31.3%] mt-3 flex-col gap-5">
                  <div className="w-full flex flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]">
                    <div className="w-full border-b flex items-center p-4">
                      <h3 className="text-base font-bold text-[#0A0A0A]">
                        Phương thức thanh toán
                      </h3>
                    </div>

                    <div className="flex-1 p-4">
                      <PaymentMethodList
                        methods={paymentData}
                        value={selectedPayment}
                        onChange={setSelectedPayment}
                      />
                    </div>
                  </div>

                  

                  <div className="flex w-full flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]">
                    <div className="w-full border-b flex items-center p-4">
                      <h3 className="text-base font-bold text-[#0A0A0A]">
                        Thông tin đặt hàng
                      </h3>
                    </div>

                    <div className="px-4 py-3">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-[#0A0A0A]">
                          Ghi chú
                        </label>

                        <div className="relative">
                          <Image
                            src={appImages.NotebookPen}
                            alt="icon-note"
                            width={16}
                            height={16}
                            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 opacity-60 pointer-events-none"
                          />
                          <Input
                            value={orderNote}
                            onChange={(e) => setOrderNote(e.target.value)}
                            placeholder="Nhập ghi chú"
                            className="pl-10 h-10 rounded-[8px] border-[#E5E5E5] text-sm placeholder:text-[#737373] focus-visible:ring-[#EB5E25] focus-visible:border-[#EB5E25]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="px-4 pb-3">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-[#0A0A0A]">
                          Hẹn giờ giao hàng
                        </label>

                        <div className="relative">
                          <Image
                            src={appImages.iconClockGrey}
                            alt="icon-note"
                            width={16}
                            height={16}
                            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 opacity-60 pointer-events-none"
                          />

                          <Select
                            value={deliveryTime}
                            onValueChange={(value) => {
                              setDeliveryTime(
                                value === DELIVERY_TIME_DEFAULT_VALUE ? '' : value
                              );
                            }}
                            open={isMobileDeliveryTimeOpen}
                            onOpenChange={(open) =>
                              handleOpenDeliveryTimeSelect(open, setIsMobileDeliveryTimeOpen)
                            }
                          >
                            <SelectTrigger
                              ref={mobileDeliveryTimeTriggerRef}
                              className="h-10 rounded-[8px] border-[#E5E5E5] pl-10 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] !ring-0 !ring-offset-0 data-[state=open]:!ring-1 ring-[#EB5E25] text-sm text-[#0A0A0A]"
                            >
                              <SelectValue
                                placeholder={
                                  isDeliveryStoreOpen
                                    ? 'Chọn khung giờ giao hàng'
                                    : 'Chọn khung giờ giao hàng cho ngày mai'
                                }
                              />
                            </SelectTrigger>
                            <SelectContent
                              side="bottom"
                              align="start"
                              sideOffset={6}
                              avoidCollisions={false}
                              className="max-h-[220px]"
                            >
                              <SelectViewport className="max-h-[220px] overflow-y-auto">
                                <SelectItem
                                  value={DELIVERY_TIME_DEFAULT_VALUE}
                                  className="cursor-pointer focus:bg-[#FFF8F5] focus:text-[#0A0A0A]"
                                >
                                  Mặc định
                                </SelectItem>
                                {deliveryTimeOptions.map((option) => (
                                  <SelectItem
                                    key={option.value}
                                    value={option.value}
                                    className="cursor-pointer focus:bg-[#FFF8F5] focus:text-[#0A0A0A]"
                                  >
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectViewport>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <VoucherCart
                    onDeleteVoucher={handleDeleteVoucher}
                    voucher={currentVoucher}
                    isLoading={isLoadingVoucher}
                    onAddVoucher={handleAddVoucher}
                    onOpenModal={() => setIsVoucherOpen(true)}
                  />

                  <PaymentDetail
                    paymentText="Thanh Toán"
                    loading={loadingPayment}
                    isCheckout
                    summary={summary}
                    onCheckout={handleCheckout}
                  />
                </div>
              </div>
            </div>
          </div>
        </form>
      </Form>
      <SpinLoader visible={showLoader || loadingPayment} text="Mebifarm" />
      <Transport
        isOpen={openTransport}
        methods={transportData}
        onClose={() => setOpenTransport(false)}
        selectedMethod={selectedTransport}
        onSelect={handleSelectTransport}
      />

      <AddressModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />


      <StoreModal
        isOpen={openStoreModal}
        onClose={() => setOpenStoreModal(false)}
        onChooseTime={openDeliveryTimeDropdown}
        storeName={deliveryStoreInfo.storeName}
        openTime={deliveryStoreInfo.openTime}
        closeTime={deliveryStoreInfo.closeTime}
      />

      <VoucherModal
        isOpen={isVoucherOpen}
        orderAmountForMinimumOrder={Math.max(summary.subtotal, 0)}
        appliedCouponCode={currentData?.voucher?.code}
        onClickCoupon={(value) => {
          void handleAddVoucher(value);
          setIsVoucherOpen(false);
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

    </>
  );
};

export default Checkout;
