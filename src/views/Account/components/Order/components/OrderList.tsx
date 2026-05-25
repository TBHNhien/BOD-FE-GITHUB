'use client';

import orderApi from '@/actions/order';
import { Loader } from '@/components/loading/loading';
import { showCustomToast } from '@/components/toast/CustomToast';
import { Button } from '@/components/ui/button';
import { appImages } from '@/constants/appInfo';
import { mapOrderStatus, ORDER_STATUS_UI, TAB_TO_API_STATUS, UNPAID } from '@/constants/order';
import { useDebounce } from '@/hook/useDebounce';
import { useIsMobile } from '@/hook/useIsMobile';
import { OrderDetailInterface, OrderListInterface, Payment } from '@/interface/order';
import { formatPrice, getPaymentDeadline, saveOrderToStorage } from '@/lib/helper';
import { paymentAsync } from '@/redux/store/slices/cart/cart.action';
import { AppDispatch } from '@/redux/store/store';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ChevronDown, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import OrderTabs, { TabKey } from './OrderTabs';
import PaginationCustom from '@/components/pagination/PaginationCustom';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import PaymentModal from '@/components/modal/paymentModal';
import Link from 'next/link';

const OrderList = () => {
  const router = useRouter();
  const searchParam = useSearchParams();
  const dispatch = useDispatch<AppDispatch>();
  const [pagination, setPagination] = useState({
    page: 1,
    size: 5,
  });
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingFilter, setLoadingFilter] = useState(false);
  const [showFilterLoader, setShowFilterLoader] = useState(false);
  const [loadingOrderCode, setLoadingOrderCode] = useState<string | null>(null);
  const [urlLink, setUrlLink] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [value, setValue] = useState('');
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [ordersData, setOrdersData] = useState<OrderListInterface | undefined>(undefined);
  const [expandedOrders, setExpandedOrders] = useState<Record<number, boolean>>({});
  const debouncedValue = useDebounce(value, 300);
  const isMobile = useIsMobile();

  const [counts, setCounts] = useState<Record<TabKey, number>>({
    all: 0,
    pending: 0,
    preparing: 0,
    shipping: 0,
    done: 0,
    cancelled: 0,
    return: 0,
  });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (loadingFilter) {
      timer = setTimeout(() => {
        setShowFilterLoader(true);
      }, 200);
    } else {
      setShowFilterLoader(false);
    }

    return () => clearTimeout(timer);
  }, [loadingFilter]);

  const handleCopy = async (orderCode: string) => {
    try {
      await navigator.clipboard.writeText(orderCode);

      showCustomToast({
        message: 'Đã copy mã đơn hàng',
        type: 'success',
      });
    } catch (error) {
      showCustomToast({
        message: 'Copy thất bại',
        type: 'error',
      });
    }
  };

  const toggleExpandOrder = (orderId: number) => {
    setExpandedOrders((prev) => ({
      ...prev,
      [orderId]: !prev[orderId],
    }));
  };

  const getStatusByTab = (tab: TabKey) => {
    const status = TAB_TO_API_STATUS[tab];
    if (!status) return undefined;
    return status === TAB_TO_API_STATUS.shipping ? `${status},PickedUp` : status;
  };

  const fetchOrder = async (keyword?: string, isFilter = false, tab?: TabKey) => {
    const start = Date.now();
    const status = getStatusByTab(tab ?? activeTab);

    try {
      if (isFilter) {
        setLoadingFilter(true);
      } else {
        setLoadingInitial(true);
      }

      const res = await orderApi.getOrderList(
        pagination.page,
        pagination.size,
        undefined,
        keyword?.trim() || undefined,
        status?.trim() || undefined
      );

      const summaryRes = await orderApi.getOrderSummary();
      const summaryData = summaryRes?.data;
      if(summaryData){
        setCounts({
          all: summaryData.all ?? 0,
          pending: summaryData.pending ?? 0,
          preparing:
            (summaryData.processing ?? 0) +
            (summaryData.readyForPickup ?? 0),
          shipping:
            (summaryData.delivering ?? 0) + (summaryData.pickedUp),
          done: summaryData.completed ?? 0,
          cancelled: summaryData.cancelled ?? 0,
          return: summaryData.returned ?? 0,
        })
      }

      setOrdersData(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      const elapsed = Date.now() - start;
      const remain = Math.max(0, 300 - elapsed);

      setTimeout(() => {
        if (isFilter) {
          setLoadingFilter(false);
        } else {
          setLoadingInitial(false);
        }
      }, remain);
    }
  };
  useEffect(() => {
    const tab = searchParam.get("orderTab") as TabKey | null;

    const nextTab: TabKey =
      tab && TAB_TO_API_STATUS[tab] !== undefined ? tab : 'all';

    setActiveTab(nextTab);
  }, [searchParam]);

  useEffect(() => {
    const tab = searchParam.get("orderTab") as TabKey | null;
    const currentTab: TabKey =
      tab && TAB_TO_API_STATUS[tab] !== undefined ? tab : 'all';
    
    const normalizedCode = debouncedValue.trim();
    fetchOrder(
      normalizedCode || undefined,
      true,
      currentTab
    );
  }, [searchParam, debouncedValue, pagination.page, pagination.size]);



  const handleChangeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = e.target.value.toUpperCase();
    setValue(nextValue);

    setPagination((prev) => ({
      ...prev,
      page: 1,
    }));
  };

  const handleKeyDown = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();

      const normalizedCode = value.trim();

      if (pagination.page > 1) {
        setPagination((prev) => ({
          ...prev,
          page: 1,
        }));
      } else {
        await fetchOrder(normalizedCode || undefined, true);
      }
    }
  };
  const handlePageChange = (nextPage: number) => {
    setPagination(prev => ({ ...prev, page: nextPage }));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 0);

    return () => clearTimeout(timer);
  }, [pagination.page]);

  const handleTabChange = (tab: TabKey) => {
    const params = new URLSearchParams(searchParam.toString());
    params.set('tab', 'orders');
    params.set('orderTab', tab);

    setPagination((prev) => ({
      ...prev,
      page: 1,
    }));
    router.push(`/account?${params.toString()}`);
  };

  const renderItemPrice = (item: any) => {
    const originalPrice = Number(item?.price || 0);
    const finalPrice = Number(item?.discountedPrice ?? (originalPrice - Number(item?.discount || 0)));
    const discountAmount = Number(item?.discount || 0);
    return (
      <div className="flex items-end flex-col shrink-0">
        {discountAmount > 0 && originalPrice > finalPrice && (
          <span className="line-through text-xs text-[#737373]">
            {formatPrice(originalPrice)}
          </span>
        )}
        <span className="text-sm font-bold text-[#EB5E25]">
          {formatPrice(finalPrice)}
        </span>
      </div>
    );
  };

  const handleRePayment = async(orderCode: string, orderId: number, transCount: number, payment: Payment) => {
    setLoadingOrderCode(orderCode);
    try {
      const payload = {
        code: orderId,
        count: transCount
      }
      saveOrderToStorage(payload)
      const baseUrl = `${window.location.origin}/account?tab=orders`;
      const paymentMethod = payment.paymentMethod;
      const res = await dispatch(paymentAsync({baseUrl, paymentMethod, orderCode}));
      // window.location.href = res?.payload.payUrl
      setUrlLink(res?.payload?.qrCodeUrl)
      setShowPaymentModal(true)
    } catch (error) {
      console.log(error)
    } finally{
      setLoadingOrderCode(null);
    }
  }

  if (!ordersData) return <Loader />;
  return (
    <>
      <div className="h-full flex flex-col">
        <div className="md:h-[52px] flex flex-col md:flex-row md:justify-between md:items-center border-b border-[#E5E5E5] p-4">
          <h3 className="text-base font-bold mb-2 text-[#0A0A0A]">Đơn hàng của tôi</h3>
          <div className="h-[40px] w-full md:w-[298px] rounded-[8px] border border-[#E5E5E5] px-3 flex items-center bg-white">
            <Image src={appImages.iconSearch} alt="search" className="w-4 h-4 opacity-60" />
            <input
              type="text"
              value={value}
              onChange={handleChangeValue}
              onKeyDown={handleKeyDown}
              placeholder="Tìm kiếm bằng mã đơn hàng"
              className="flex-1 min-w-0 ml-2 outline-none bg-transparent text-sm placeholder:text-[#737373] text-[#0A0A0A] leading-5"
            />
          </div>
        </div>

        <>
          <div className="w-full flex flex-col px-4 pt-4">
            <div className="w-full mt-auto">
              <OrderTabs activeTab={activeTab} onChange={handleTabChange} counts={counts} />
            </div>
          </div>

          {ordersData.items.length > 0 ? (
            <div className="relative w-full p-4">
              {showFilterLoader && (
                <div className="absolute inset-4 z-10 rounded-[8px] bg-white/60 backdrop-blur-[1px] flex items-center justify-center">
                  <Loader />
                </div>
              )}

              <div className="w-full py-4 flex flex-col gap-3">
                {ordersData.items.map((order: OrderDetailInterface) => {
                  const isExpanded = !!expandedOrders[order.id];
                  const firstItem = order.items?.[0];
                  const remainingItems = order.items?.slice(1) || [];
                  const hasMoreThanOneItem = order.items?.length > 1;

                  const statusEnum = mapOrderStatus(order.status);
                  const statusUI = ORDER_STATUS_UI[statusEnum];

                  if (!firstItem) return null;

                  return (
                    <div
                      key={order.id}
                      className={`rounded-[8px] flex flex-col p-4 border border-[#E5E5E5] transition-colors duration-300 ${
                        isExpanded ? 'bg-[#F5F5F5]' : 'bg-white'
                      }`}
                    >
                      <div 
                        className="w-full flex justify-between items-center min-h-[20px]" 
                      >
                        <div className="flex gap-2 items-center justify-between md:justify-start w-full md:w-[80%]">
                          <div className='flex items-center gap-2'>
                            <p className="text-sm font-normal text-[#737373] truncate w-[120px] sm:w-auto">#{order.code}</p>

                            <div
                              className="w-3 h-3 cursor-pointer"
                              onClick={() => handleCopy(order.code)}
                            >
                              <Image src={appImages.iconCopyGrey} alt="icon-copy" />
                            </div>
                          </div>

                          <span
                            className={`shrink-0 py-[2px] px-2 gap-1 rounded-[8px] border ${statusUI.border} ${statusUI.bg} h-[20px] flex justify-center items-center`}
                          >
                            <Image
                              src={statusUI.icon}
                              width={12}
                              height={12}
                              alt="icon-status"
                            />
                            <p className={`text-xs font-semibold ${statusUI.color}`}>
                              {statusUI.label}
                            </p>
                          </span>
                        </div>

                        <button
                          className="items-center gap-2 hidden md:flex"
                          onClick={() =>
                            router.push(`/account?tab=orders&orderTab=${activeTab}&orderCode=${order.code}`)
                          }
                        >
                          <p className="text-xs font-medium text-[#EB5E25]">Xem chi tiết</p>
                          <Image
                            src={appImages.chevronRightCart}
                            alt="icon-chevron-right"
                            width={16}
                            height={16}
                          />
                        </button>
                      </div>

                      <div className="w-full flex items-center gap-3 p-2 mt-2"
                        onClick={() => {
                          if(isMobile)
                            router.push(`/account?tab=orders&orderTab=${activeTab}&orderCode=${order.code}`)
                        }}
                      >
                        <div className="w-[80px] h-[80px] shrink-0">
                          <img
                            src={`${process.env.NEXT_PUBLIC_FILE_URL}/${firstItem.imageUrl}`}
                            alt={firstItem.name}
                            className="object-contain w-full h-full rounded-[8px]"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col">
                          <h3 className="text-sm text-black line-clamp-2">{firstItem.name}</h3>
                          <p className="text-xs font-normal text-[#737373] truncate">
                            Quy cách: {firstItem.name}
                          </p>
                          <p className="text-xs font-normal text-[#737373]">
                            Số lượng: {firstItem.quantity}
                          </p>
                        </div>

                        {renderItemPrice(firstItem)}
                      </div>

                      <AnimatePresence initial={false}>
                        {isExpanded && hasMoreThanOneItem && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: 'easeInOut' }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col">
                              {remainingItems.map((subItem, index) => (
                                <div
                                  key={`${order.id}-${subItem.productId}-${index}`}
                                  className="w-full flex items-center gap-3 p-2"
                                >
                                  <div className="w-[80px] h-[80px] shrink-0">
                                    <img
                                      src={`${process.env.NEXT_PUBLIC_FILE_URL}/${subItem.imageUrl}`}
                                      alt={subItem.name}
                                      className="object-contain w-full h-full rounded-[8px]"
                                    />
                                  </div>

                                  <div className="flex-1 min-w-0 flex flex-col">
                                    <h3 className="text-sm text-black line-clamp-2">
                                      {subItem.name}
                                    </h3>
                                    <p className="text-xs font-normal text-[#737373]">
                                      Quy cách: {subItem.name}
                                    </p>
                                    <p className="text-xs font-normal text-[#737373]">
                                      Số lượng: {subItem.quantity}
                                    </p>
                                  </div>

                                  {renderItemPrice(subItem)}
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {hasMoreThanOneItem && (
                        <button
                          className="w-full flex gap-2 items-center justify-center py-2"
                          onClick={() => toggleExpandOrder(order.id)}
                        >
                          <p className="text-xs font-medium text-[#EB5E25]">
                            {isExpanded
                              ? 'Thu gọn'
                              : `Xem thêm ${remainingItems.length} sản phẩm`}
                          </p>
                          <ChevronDown
                            stroke="#EB5E25"
                            size={14}
                            className={`transition-transform duration-300 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                      <div className="w-full h-[1px] bg-[#E5E5E5]" />
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center my-2">
                        {/* {order.payment !== null && (order.status.toLowerCase() === TAB_TO_API_STATUS.preparing.toLowerCase() || order.status.toLowerCase() === TAB_TO_API_STATUS.pending.toLowerCase()) && order?.payment.status.toLowerCase() === UNPAID && (
                          <p className="w-full md:w-[50%] text-xs font-normal text-[#737373]">
                            Thanh toán trước ngày {getPaymentDeadline(order.createdTime)}
                          </p>
                        )} */}

                        <div className="w-full md:w-auto flex flex-col md:flex-row items-stretch md:items-center gap-3 md:ml-auto mt-3 md:mt-0">
                          {/* {order.payment !== null && (order.status.toLowerCase() === TAB_TO_API_STATUS.preparing.toLowerCase() || order.status.toLowerCase() === TAB_TO_API_STATUS.pending.toLowerCase()) && order?.payment.status.toLowerCase() === UNPAID && (
                            // <Button
                            //   loading={loadingOrderCode === order.code}
                            //   disabled={loadingOrderCode === order.code}
                            //   onClick={() => handleRePayment(order.code, order.id, order.payment.transCount, order.payment)}
                            //   className="w-full md:w-auto bg-[#EB5E25] order-2 md:order-1 text-sm font-medium text-[#FAFAFA] hover:bg-[#EB5E25] btn-hover-glow text-center py-2 px-4 rounded-[8px] cursor-pointer"
                            // >
                            //   Thanh toán ngay
                            // </Button>
                            <div className="relative w-full md:w-auto">
                                  <Button
                                      loading={loadingOrderCode === order.code}
                                      disabled={loadingOrderCode === order.code}
                                      onClick={() => handleRePayment(order.code, order.id, order.payment.transCount, order.payment)}
                                      className="w-full bg-[#EB5E25] order-2 md:order-1 text-sm font-medium text-[#FAFAFA] hover:bg-[#EB5E25] btn-hover-glow text-center py-2 px-4 rounded-[8px]"
                                  >
                                      Thanh toán ngay
                                  </Button>
                                  <TooltipProvider>
                                      <Tooltip>
                                          <TooltipTrigger asChild>
                                              <span className="absolute right-1 top-1 z-10 cursor-pointer">
                                                <Info className="h-3 w-3 text-white/80 hover:text-white" />
                                              </span>
                                          </TooltipTrigger>
                                          <TooltipContent side="top">
                                              Vui lòng bỏ qua nếu bạn đã thanh toán đơn hàng!
                                          </TooltipContent>
                                      </Tooltip>
                                  </TooltipProvider>
                              </div>
                          )} */}

                          <div className="w-full flex gap-2 items-center justify-end order-1 md:order-2">
                            <p className="text-sm font-normal text-[#0A0A0A]">Thành tiền:</p>
                            <span className="text-base font-bold text-[#EB5E25]">
                              {formatPrice(Number(order.total || 0))}
                            </span>
                          </div>
                        </div>
                      </div>
                      {order.payment !== null && (order.status.toLowerCase() === TAB_TO_API_STATUS.preparing.toLowerCase() || order.status.toLowerCase() === TAB_TO_API_STATUS.pending.toLowerCase()) && order?.payment.status.toLowerCase() === UNPAID && (
                        <div className='w-full border border-[#FACC15] bg-[#FEFCE8] py-3 px-4 flex flex-col md:flex-row gap-2 md:gap-0 items-center justify-between rounded-[8px]'>
                            <div className='flex gap-3 md:items-center items-start'>
                                <AlertCircle size={16} className="text-[#F59E0B]" />
                                <p className="w-full text-sm font-medium text-[#0A0A0A]">
                                    Vui lòng thanh toán <span className='text-[#EB5E25] font-bold'>trong 24 giờ</span> để hoàn tất đơn hàng. Sau thời gian này, đơn hàng của bạn sẽ tự động huỷ.
                                </p>
                            </div>
                          
                            <div className="relative w-full md:w-auto">
                              <Button
                                  loading={loadingOrderCode === order.code}
                                  disabled={loadingOrderCode === order.code}
                                  onClick={() => handleRePayment(order.code, order.id, order.payment.transCount, order.payment)}
                                  className="w-full bg-[#EB5E25] order-2 md:order-1 text-sm font-medium text-[#FAFAFA] hover:bg-[#EB5E25] btn-hover-glow text-center py-2 px-4 rounded-[8px]"
                              >
                                  Thanh toán ngay
                              </Button>
                              <TooltipProvider>
                                  <Tooltip>
                                      <TooltipTrigger asChild>
                                          <span className="absolute right-1 top-1 z-10 cursor-pointer">
                                          <Info className="h-3 w-3 text-white/80 hover:text-white" />
                                          </span>
                                      </TooltipTrigger>
                                      <TooltipContent side="top">
                                          Vui lòng bỏ qua nếu bạn đã thanh toán đơn hàng!
                                      </TooltipContent>
                                  </Tooltip>
                              </TooltipProvider>
                            </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              {ordersData.totalPage > 1 && (
                <PaginationCustom 
                  currentPage={pagination.page}
                  totalPages={ordersData.totalPage}
                  onPageChange={handlePageChange}
              />
              )}
            </div>
          ) : (
            <div className='w-full h-full flex flex-col items-center justify-center gap-4 py-[80px] lg:py-0'>
              <Image src={appImages.myOrderEmpty} alt="Shopping" className='w-[120px] h-[120px] object-contain' />
              <div className='flex-col gap-3 items-center text-center justify-center flex'>
                <div>
                  <p className="text-base font-bold text-[#0A0A0A]">
                    Chưa có đơn hàng nào
                  </p>
                  <p className='text-sm font-normal text-[#737373] leading-5'>Về trang chủ để chọn mua sản phẩm bạn nhé!</p>
                </div>
                <Link
                  href='/'
                  className='flex items-center justify-center md:h-10 h-8 shadow-sm px-4 bg-[#EB5E25] text-[#FAFAFA] md:text-sm text-xs font-medium rounded-md'
                >
                  Khám phá ngay
                </Link>
              </div>
          </div>
          )}
        </>
      </div>
      <PaymentModal 
        isOpen={showPaymentModal}
        urlLink={urlLink}
        onPayment={() => setShowPaymentModal(prev => !prev)}
        onClose={() => setShowPaymentModal(prev => !prev)}
      />
    </>
  );
};

export default OrderList;