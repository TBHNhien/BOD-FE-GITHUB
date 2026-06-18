import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { ORDER_STATUS_UI, OrderEnum, TAB_TO_API_STATUS, getFinalOrderCode, mapOrderStatus } from '@/constants/order'
import { ChevronDown, ChevronRight, Info, InfoIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion';

import { formatDate, formatPrice, getPaymentIcon, getPaymentMethodName, getTransportIcon } from '@/lib/helper'
import { showCustomToast } from '@/components/toast/CustomToast'

import CustomerInfoItem from '../../Order/components/CustomerInfoItem'
import ProductOrder from '../../Order/components/ProductOrder'
import OrderTabs from '@/views/Account/components/Order/components/OrderTabs'
import { TabKey } from '@/views/Account/components/Order/components/OrderTabs'
import PaginationCustom from '@/components/pagination/PaginationCustom';
import { useIsMobile } from '@/hook/useIsMobile'
import { FrequencyEnum, RecurringOrderDetails, RecurringOrderItem, StatusEnum, dayMap, freqMap } from '@/views/Account/components/RecurringOrder/type'
import { cancelRecurringOrder, getRecurringOrderDetail, toggleRecurringOrder } from '@/views/Account/components/RecurringOrder/services/recurringOrder.service'
import orderApi from '@/actions/order'
import { ERROR_CODE } from '@/constants/error'
import { OrderDetailInterface, OrderListInterface } from '@/interface/order'
import { TransportItem } from '@/interface/cart'
import { buildScheduleMessage, getFormattedPreview } from '@/views/Account/components/RecurringOrder/helper'
import { ppid } from 'process'
import { Loader } from '@/components/loading/loading'
import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/modal/confirmModal'
import DeleteModal from '@/components/modal/deleteModal'
import ActionReasonModal from '@/components/modal/ActionReasonModal'
import Link from 'next/link'

interface RecurringOrderDetailProps {
  showBackIcon?: boolean
  transport?: TransportItem[]
}

const RecurringOrderDetail = ({
  showBackIcon = true,
  transport
}: RecurringOrderDetailProps) => {
  const router = useRouter()
  const searchParams = useSearchParams();
  const recurringOrderId = useMemo(() => {
    return searchParams.get('orderId') || ''
  }, [searchParams])
  const [expandedOrders, setExpandedOrders] = useState<Record<number, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<RecurringOrderDetails | undefined>(undefined)
  const [generatedOrders, setGeneratedOrders] = useState<OrderListInterface | undefined>(undefined)
  const [openCancelOrder, setOpenCancelOrder] = useState(false);

  const activeMethods = useMemo(() => {
    return transport?.find((item) => item.id === order?.deliveryMethodId);
  }, [transport, order?.deliveryMethodId])

  const [pagination, setPagination] = useState({
    page: 1, 
    size: 5,
  });
  const [activeTab, setActiveTab] = useState<TabKey>('all');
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

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)

      showCustomToast({
        message: 'Đã copy mã đơn hàng',
        type: 'success',
      })
    } catch (error) {
      showCustomToast({
        message: 'Copy thất bại',
        type: 'error',
      })
    }
  }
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
  const handleTabChange = (tab: TabKey) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('tab', 'recurring-order')
    params.set('orderGenerateTab', tab)

    setActiveTab(tab)
    setPagination({
      page: 1,
      size: 5,
    })
    // router.push(`/account?${params.toString()}`)
  }
  
  const getStatusByTab = (tab: TabKey) => {
    const status = TAB_TO_API_STATUS[tab];
    if (!status) return undefined;
    return status === TAB_TO_API_STATUS.shipping ? `${status},PickedUp` : status;
  };

  const handlePageChange = (nextPage: number) => {
    setPagination(prev => ({ ...prev, page: nextPage }));
  };
  const fetchOrderDetail = async () => {
    try {
      if(!recurringOrderId) return;
      const res = await getRecurringOrderDetail(recurringOrderId);

      if(res.success){
        setOrder(res.data);
      }
    } catch {
      showCustomToast({
        message: "Lấy thông tin đơn hàng không thành công",
        type: "error",
      });
    }
  }
  const handleToggle = async (id: string) => {
    try {
      const res = await toggleRecurringOrder(id)
      if (res.success) {
        showCustomToast({
          message: 'Đã cập nhật đơn hàng định kỳ',
          type: 'success',
        })
        await fetchOrderDetail()
      }
    } catch (error) {
      showCustomToast({
        message: 'Cập nhật thất bại',
        type: 'error',
      })
    }
  }
  const handleCancle = async(id:string, reason?: string)=>{
    try {
      const res = await cancelRecurringOrder(id, reason)
      if (res.success) {
        showCustomToast({
          message: 'Đã hủy đơn hàng định kỳ',
          type: 'success',
        })
        await fetchOrderDetail()
      }
    } catch (error) {
      showCustomToast({
        message: 'Hủy thất bại',
        type: 'error',
      })
    }
  }

  const fetchOrders = async ( recurringOrderId?: string) => {
    const status = getStatusByTab(activeTab);

    try {
      setLoading(true);

      const [ orderRes, summaryRes] = await Promise.all([
      orderApi.getOrderList(
        pagination.page,
        pagination.size,
        undefined,
        undefined,
        status?.trim() || undefined,
        recurringOrderId,
      ),
      orderApi.getOrderSummary(recurringOrderId),  
    ]);
    
    setGeneratedOrders(orderRes.data);
    const summaryData = summaryRes?.data;
    if (summaryData) {
      setCounts({
        all: summaryData.all ?? 0,
        pending: summaryData.pending ?? 0,
        preparing:
          (summaryData.processing ?? 0) +
          (summaryData.readyForPickup ?? 0),
        shipping:
          (summaryData.delivering ?? 0) + (summaryData.pickedUp ?? 0),
        done: summaryData.completed ?? 0,
        cancelled: summaryData.cancelled ?? 0,
        return: summaryData.returned ?? 0,
      });
    }
  } catch (error) {
    console.error(error);
    showCustomToast({
      message: 'Không thể tải danh sách đơn hàng',
      type: 'error',
    });
  } finally{
    setLoading(false);
    }
  }

  useEffect(() => {
    fetchOrderDetail()
  },[recurringOrderId])

  useEffect(() => {
    if(recurringOrderId){
      fetchOrders(recurringOrderId)
    }
  }, [recurringOrderId, pagination, activeTab]);

  const toggleExpandOrder = (orderId: number) => {
    setExpandedOrders((prev) => ({
      ...prev,
      [orderId]: !prev[orderId],
    }));
  };

  const getOriginalUnitPrice = (item: any) => {
    return Number(item.price || 0)
  }

  const getUnitDiscount = (item: any) => {
    return Number(item.discount || 0)
  }

  const getFinalUnitPrice = (item: any) => {
    return Math.max(getOriginalUnitPrice(item) - getUnitDiscount(item), 0)
  }

  const getFinalLinePrice = (item: any) => {
    return getFinalUnitPrice(item) * Number(item.quantity || 0)
  }

  const subtotal =
    order?.items.reduce((sum: number, item: any) => {
      return sum + getFinalLinePrice(item)
    }, 0) ?? 0

  const finalTotal = Number(order?.totalAmount || 0)
  const shippingFee = Math.max(finalTotal - subtotal, 0)

  if (!order) {
    return <Loader />;
  }
  return (
    <>
      <div className="flex w-full flex-col">
        <div className="flex w-full items-start  justify-between border-b border-[#E5E5E5] p-4 flex-row">
          {showBackIcon && (
            <div className="flex items-center gap-2 md:gap-5">
              <button
                className="h-6 w-6"
                onClick={() => router.push('/account?tab=recurring-order')}
              >
                <Image src={appImages.backButton} alt="icon-back" />
              </button>
              <p className="text-base font-bold text-[#0A0A0A]">
                Chi tiết đơn hàng
              </p>
            </div>
          )}
          <div className="flex flex-col items-start gap-2 md:gap-3 md:flex-row md:items-center">
            <div className="order-2 flex gap-3 md:order-1 items-center">
              <div className="h-4 w-4 md:h-5 md:w-5">
                <Image src={appImages.iconCalendarCart} alt="icon-calendar" />
              </div>
              <span className="text-sm md:text-base font-normal text-[#737373]">
                {order.createdTime
                  ? formatDate(order.createdTime)
                  : ''}
              </span>
            </div>
            <span className="hidden text-[#D4D4D8] md:order-2 md:block">|</span>
            <div className="order-1 flex items-center gap-2 md:order-3 ">
              <span className="text-sm md:text-base font-normal text-[#EB5E25]">
                {order.code}
              </span>
              <div
                className="h-5 w-5 cursor-pointer"
                onClick={() => handleCopy(order.code)}
              >
                <Image src={appImages.iconCopy} alt="icon-calendar" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col justify-between gap-4 p-4 md:flex-row">
          <div className="flex h-full min-h-[201px] w-full flex-col justify-between rounded-[8px] border border-[#E5E5E5] p-4 md:w-[50%]">
            <h3 className="text-lg font-bold text-[#0A0A0A]">
              Thông tin khách hàng
            </h3>
            <CustomerInfoItem
              icon={appImages.userCart}
              text={order.shipping.fullName}
            />
            <CustomerInfoItem
              icon={appImages.phoneCart}
              text={order.shipping.phone}
            />
            <CustomerInfoItem
              icon={appImages.mapCart}
              text={order.shipping.address}
            />
          </div>
          <div className="flex h-full w-full flex-col gap-3 rounded-[8px] border border-[#E5E5E5] p-4 md:min-h-[201px] md:w-[50%]">
            <h3 className="text-lg font-bold text-[#0A0A0A]">Thanh toán</h3>
            <div className="flex items-center gap-3">
              <div className="relative h-6 w-6">
                <Image
                  src={getPaymentIcon(
                    order.paymentMethod?.toLowerCase() || ''
                  )}
                  alt="icon-payment"
                  fill
                  className="object-contain"
                />
              </div>
              <p className="text-base font-normal text-[#0A0A0A]">
                {getPaymentMethodName(order.paymentMethod)}
              </p>
            </div>
            <h3 className="text-lg font-bold text-[#0A0A0A]">Vận chuyển</h3>
            <div className="flex items-center gap-3">
              <div className="relative h-6 w-6">
                <Image
                  src={getTransportIcon(
                    activeMethods?.code || ''
                  )}
                  alt="icon-payment"
                  fill
                  className="object-contain"
                />
              </div>
              <p className="text-base font-normal text-[#0A0A0A]">
                {activeMethods?.name ? activeMethods?.name : "--"}
              </p>
            </div>
          </div>
        </div>

        {order.invoice && (
        <div className="flex w-full mb-4 flex-col justify-between px-4 md:flex-row">
          <div className="flex h-full min-h-[153px] w-full flex-col justify-between rounded-[8px] border border-[#E5E5E5] overflow-hidden">
            <h3 className="text-lg font-bold text-white py-3 px-4 text-center bg-[#EB5E25]">Hóa đơn đỏ</h3>
            <div className="flex flex-col gap-2 text-base text-[#0A0A0A] p-4">
              <p className='flex justify-between'>
                <span className="text-[#737373] text-left w-[100px] shrink-0">Tên công ty:</span> <span className='text-right'>{order.invoice.companyName ? order.invoice.companyName : "--"}</span>
              </p>
              <p className='flex justify-between'>
                <span className="text-[#737373] w-[100px] shrink-0">Mã số thuế:</span> <span className='text-right break-all'>{order.invoice.taxCode ? order.invoice.taxCode : "--"}</span>
              </p>
              <p className='flex justify-between'>
                <span className="text-[#737373] w-[100px]">Email:</span> <span className='text-right'>{order.invoice.email ? order.invoice.email : "--"}</span>
              </p>
              <p className='flex justify-between'>
                <span className="text-[#737373] w-[100px]">Địa chỉ:</span> <span className='text-right'>{order.invoice.address ? order.invoice.address : "--"}</span>
              </p>
            </div>
          </div>
        </div>
        )}
        <div className="flex w-full flex-col justify-between gap-4 px-4 md:flex-row">
          <div className="flex h-full min-h-[201px] w-full flex-col gap-3 justify-between rounded-[8px] border border-[#E5E5E5] p-4">
            <h3 className="text-lg font-bold text-[#0A0A0A]">Lịch đặt hàng</h3>
            <div className="flex flex-col gap-2 text-base text-[#0A0A0A]">
              <p>
                <span className="text-[#737373]">Tần suất:</span> {order.frequency ? `Hàng ${freqMap[order.frequency]}` : '--'}
              </p>
              <p>
                <span className="text-[#737373]">Ngày đặt:</span>{' '}
                {order.frequency === FrequencyEnum.Daily
                  ? 'Thứ hai đến Chủ nhật'
                  : order.scheduleConfig?.daysOfMonth?.join(', ') ||
                    order.scheduleConfig?.daysOfWeek?.map((day: string) => dayMap[day.toUpperCase() as keyof typeof dayMap])?.join(', ') ||
                    '--'}
              </p>
              <p>
                <span className="text-[#737373]">Thời gian:</span> {order.scheduleConfig?.timeOfDay}
              </p>
              <div className="flex items-center gap-2 rounded-[8px] border border-[#FFEDD5] bg-[#FFF8F5] p-3">
                <Info className="mt-0.5 shrink-0 text-[#EB5E25]" size={16} />
                <p className="text-sm font-medium leading-relaxed text-[#404040]">
                  {
                   buildScheduleMessage(order.scheduleConfig, order.frequency)
                  }
                </p>  
              </div>
            </div>
          </div>
        </div>
        <div className="w-full p-4">
          <div className="flex w-full flex-col rounded-[8px] border border-[#E5E5E5]">
            <ProductOrder items={order.items} />
            <div className='w-full border-t flex flex-col gap-4 p-4 border-[#D4D4D8] mt-1'> 
              {
                order?.note && (
                  <div className='w-full h-fit flex flex-col gap-2 bg-[#F9FAFB] p-3 rounded-[8px] border border-[#E5E5E5]'>
                    <h3 className='font-bold text-base text-[#0A0A0A]'>Ghi chú đơn hàng:</h3>
                    <p className='text-base text-[#0A0A0A]'>{order?.note}</p>
                  </div>
                )

              }
              <div className="mt-1 flex w-full flex-col">
                <h3 className="text-lg font-bold text-[#0A0A0A]">
                  Chi tiết thanh toán
                </h3>
                <div className="flex w-full flex-col gap-2">
                  <div className="flex w-full justify-between">
                    <p className="text-base font-normal text-[#0A0A0A]">
                      Tổng tiền hàng
                    </p>
                    <span className="text-base font-normal text-[#0A0A0A]">
                      {formatPrice(order.totalAmount)}
                    </span>
                  </div>
                  <div className="flex w-full justify-between">
                    <p className="text-base font-normal text-[#0A0A0A]">
                      Phí vận chuyển
                    </p>
                    <span className={`text-base font-normal ${order.exceedLimit ? 'shrink-0 text-[#EA580C] italic' : 'text-[#0A0A0A]'}`}>
                      {
                        order.exceedLimit ? "Thỏa thuận" : formatPrice(order.estimatedDeliveryFee)
                      }
                    </span>
                  </div>
                </div>
                <div className="mt-3 border-t border-[#D4D4D8] pt-2 flex w-full flex-col items-stretch justify-between gap-3 md:ml-auto md:mt-0 md:flex-row md:items-center">
                  <div className="flex w-full items-center justify-between  gap-2">
                    <p className="text-xl font-normal text-[#0A0A0A]">Tổng tiền:</p>
                    <span className="text-lg font-bold text-[#EB5E25]">
                      {formatPrice(Number(finalTotal || 0))}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>

        <div className="w-full p-4 pt-0">
          <div className="flex w-full flex-col rounded-[8px] border border-[#E5E5E5]">
            <div className="flex flex-col gap-3 border-b border-[#E5E5E5] px-5 py-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#0A0A0A]">
                  Lịch sử đơn phát sinh
                </h3>
                <p className="mt-1 text-sm text-[#737373]">
                  Danh sách các đơn hàng được tạo từ đơn hàng định kỳ này
                </p>
              </div>
              <span className="inline-flex h-9 items-center rounded-[8px] bg-[#F5F5F5] px-3 text-sm font-medium text-[#404040]">
                {counts.all} đơn
              </span>
            </div>
            <div className='flex flex-col gap-4 w-full p-4'>
            <div className="w-full flex flex-col">
              <div className="w-full mt-auto">
                <OrderTabs activeTab={activeTab} onChange={handleTabChange} counts={counts} />
              </div>
            </div>
            
            <div className="flex flex-col ">
              {generatedOrders?.items.length > 0 ? (
                <div className="relative w-full">
                  <div className="w-full flex flex-col gap-3">
                    {generatedOrders.items.map((genOrder: OrderDetailInterface) => {
                      const isExpanded = !!expandedOrders[genOrder.id];
                      const firstItem = order?.items?.[0];
                      const remainingItems = order?.items?.slice(1) || [];
                      const hasMoreThanOneItem = remainingItems.length > 0;

                      const statusEnum = mapOrderStatus(genOrder.status);
                      const statusUI = ORDER_STATUS_UI[statusEnum] || ORDER_STATUS_UI[OrderEnum.PENDING];

                      return (
                        <div
                          key={genOrder.id}
                          className={`rounded-[8px] flex flex-col p-4 border border-[#E5E5E5] transition-colors duration-300 ${
                            isExpanded ? 'bg-[#F5F5F5]' : 'bg-white'
                          }`}
                        >
                          <div 
                            className="w-full flex justify-between items-center min-h-[20px]" 
                          >
                            <div className="flex gap-2 items-center justify-between md:justify-start w-full md:w-[80%]">
                              <div className='flex items-center gap-2'>
                                <p className="truncate text-sm font-normal text-[#737373] w-[100px] sm:w-auto">#{genOrder.code}</p>

                                <div
                                  className="w-3 h-3 cursor-pointer"
                                  onClick={() => handleCopy(genOrder.code)}
                                >
                                  <Image src={appImages.iconCopyGrey} alt="icon-copy" />
                                </div>
                              </div>

                              <span
                                className={`shrink-0 py-[2px] px-2 gap-1 rounded-[8px] border ${statusUI.border} ${statusUI.bg} h-[20px] flex justify-center items-center`}
                              >
                                {statusUI.icon && (
                                  <Image
                                    src={statusUI.icon}
                                    width={12}
                                    height={12}
                                    alt="icon-status"
                                  />
                                )}
                                <p className={`text-xs font-semibold ${statusUI.color}`}>
                                  {statusUI.label}
                                </p>
                              </span>
                            </div>

                            <button
                              className="items-center gap-2 hidden md:flex"
                              onClick={() =>
                                router.push(`/tracking-order?orderCode=${genOrder.code}`)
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

                          {firstItem && (
                            <div className="w-full flex items-center gap-3 p-2 mt-2 cursor-pointer md:cursor-default"
                              onClick={() => {
                                if(isMobile)
                                  router.push(`/account?tab=orders&orderCode=${genOrder.code}`)
                              }}
                            >
                              <div className="w-[80px] h-[80px] shrink-0 bg-[#F5F5F5] rounded-[8px] flex items-center justify-center">
                                {firstItem.imageUrl ? (
                                  <img
                                    src={firstItem.imageUrl.startsWith('http') ? firstItem.imageUrl : `${process.env.NEXT_PUBLIC_FILE_URL}/${firstItem.imageUrl}`}
                                    alt={firstItem.name}
                                    className="object-contain w-full h-full rounded-[8px]"
                                  />
                                ) : (
                                  <span className="text-xs text-[#A3A3A3]">No image</span>
                                )}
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
                          )}

                          <AnimatePresence initial={false}>
                            {isExpanded && remainingItems.length > 0 && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.28, ease: 'easeInOut' }}
                                className="overflow-hidden"
                              >
                                <div className="flex flex-col">
                                  {remainingItems.map((subItem: any, index: number) => (
                                    <div
                                      key={`${genOrder.id}-${subItem.productId}-${index}`}
                                      className="w-full flex items-center gap-3 p-2"
                                    >
                                      <div className="w-[80px] h-[80px] shrink-0 bg-[#F5F5F5] rounded-[8px] flex items-center justify-center">
                                        {subItem.imageUrl ? (
                                          <img
                                            src={subItem.imageUrl.startsWith('http') ? subItem.imageUrl : `${process.env.NEXT_PUBLIC_FILE_URL}/${subItem.imageUrl}`}
                                            alt={subItem.name}
                                            className="object-contain w-full h-full rounded-[8px]"
                                          />
                                        ) : (
                                          <span className="text-xs text-[#A3A3A3]">No image</span>
                                        )}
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
                              onClick={() => toggleExpandOrder(genOrder.id)}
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
                          <div className="w-full h-[1px] bg-[#E5E5E5] my-2" />
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                            <p className="w-full md:w-[50%] text-xs font-normal text-[#737373]">
                              Ngày tạo: <span className="font-medium text-[#0A0A0A]">{formatDate(genOrder.createdTime)}</span>
                            </p>

                            <div className="w-full md:w-auto flex flex-col md:flex-row items-stretch md:items-center gap-3 md:ml-auto mt-3 md:mt-0">
                              <div className="w-full flex gap-2 items-center justify-end order-1 md:order-2">
                                <p className="text-sm font-normal text-[#0A0A0A]">Thành tiền:</p>
                                <span className="text-base font-bold text-[#EB5E25]">
                                  {formatPrice(Number(genOrder.total || 0))}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  {Math.ceil(generatedOrders.items.length / pagination.size) > 1 && (
                    <div className="mt-4">
                      <PaginationCustom 
                        currentPage={pagination.page}
                        totalPages={Math.ceil(generatedOrders.items.length / pagination.size)}
                        onPageChange={handlePageChange}
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className='w-full h-full flex flex-col items-center justify-center gap-4 py-[80px] lg:py-0'>
                  <Image src={appImages.myOrderEmpty} alt="Shopping" className='w-[60px] h-[60px] object-contain' />
                  <div className='flex-col items-center justify-center flex'>
                    <p className="text-base font-bold text-[#0A0A0A]">
                      Không tìm thấy đơn hàng
                    </p>
                    <p className='text-sm font-normal text-[#737373]'>Vui lòng thử lại sau</p>
                  </div>
                </div>
              )}
              </div>
            </div>
          </div>
        </div>
        <div className='p-4 pt-0 w-full flex gap-4'>
          <Link 
            href="/lien-he"
            className=" w-full rounded-[8px] border border-[#E5E5E5] bg-white px-4 py-2 text-center text-sm font-medium text-[#0A0A0A] hover:bg-gray-50 md:order-1 ">
              Liên hệ hỗ trợ
          </Link>
          {order.isActive !== null && (
            <Button 
              variant="outline"
              onClick={() => setOpenCancelOrder(true)}
              className=" w-full rounded-[8px] border-[#EB5E25]  px-4 py-2 text-center text-sm font-medium text-[#EB5E25] hover:bg-[#EB5E25]/10 hover:text-[#EB5E25] md:order-1">
              Hủy đơn hàng
            </Button>
          )}
        </div>
      </div>
      <ActionReasonModal  
        isOpen={openCancelOrder} 
        onClose={() => setOpenCancelOrder(false)}
        onConfirm={async (reason) => {
          await handleCancle(order?.id.toString() || '', reason)
          setOpenCancelOrder(false)
        }}
        title="Bạn có chắc chắn muốn hủy đơn đăng ký định kỳ này không?"
        description="Sau khi hủy, hệ thống sẽ ngừng tạo các đơn hàng tiếp theo và không thể khôi phục đơn này."
        textCancel="Hủy"
        textConfirm="Đồng ý"
      />
    </>
  )
}

export default RecurringOrderDetail

