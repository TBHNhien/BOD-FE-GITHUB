'use client';
import orderApi from '@/actions/order';
import { Loader } from '@/components/loading/loading';
import PaymentModal from '@/components/modal/paymentModal';
import OrderTimeline from '@/components/order/OrderTimeline';
import { showCustomToast } from '@/components/toast/CustomToast';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { appImages } from '@/constants/appInfo';
import { ERROR_CODE } from '@/constants/error';
import { getFinalOrderCode, getPurchaseEventName, mapOrderStatus, ORDER_STATUS_UI, TAB_TO_API_STATUS, UNPAID } from '@/constants/order';
import { Histories, OrderDetailInterface, Payment } from '@/interface/order';
import { getCustomerRefFromUser } from '@/lib/analytics/customer-ref';
import { trackEvent } from '@/lib/analytics/tracker';
import { calculateOrderPoint, formatDate, formatDateTime, formatPhoneNumber, formatPrice, getPaymentDeadline, getPaymentIcon, saveOrderToStorage } from '@/lib/helper';
import { paymentAsync } from '@/redux/store/slices/cart/cart.action';
import { AppDispatch, RootState } from '@/redux/store/store';
import { AlertCircle, ChevronRight, Info, Truck, XCircle } from 'lucide-react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CustomerInfoItem from './CustomerInfoItem';
import ProductOrder from './ProductOrder';
import Link from 'next/link';

interface Props {
    showBackIcon?: boolean;
    onNotFound?: () => void;
}

const OrderDetail = (props: Props) => {
    const { showBackIcon = true, onNotFound } = props;

    const router = useRouter();
    const [order, setOrder] = useState<OrderDetailInterface | undefined>(undefined);
    
    const user = useSelector((state: RootState) => state.auth.user);
    const [loading, setLoading] = useState(false);
    const [loadingRePay, setLoadingRePay] = useState(false);
    const dispatch = useDispatch<AppDispatch>();
    const searchParams = useSearchParams();
    const [urlLink, setUrlLink] = useState('');
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const finalOrderCode = useMemo(() => {
        return getFinalOrderCode(searchParams.get('orderCode') || '')
    }, [searchParams])
    const customerRef = useMemo(() => getCustomerRefFromUser(user), [user]);
    const paymentStatusFromUrl = useMemo(() => {
        return (searchParams.get('status') || '').toUpperCase();
    }, [searchParams]);
    const orderStatus = useMemo(() => {
        return searchParams.get('status') || '';
    }, [searchParams]);
    const trackedPurchaseRef = useRef<string | null>(null);
    const handleCopy = async (code) => {
        try {
            await navigator.clipboard.writeText(code);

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
    useEffect(() => {
       const getOrderDetail = async() => {
            try {
                if(!finalOrderCode)
                    return;

                try {
                    setLoading(true)
                    const res = await orderApi.orderDetail(finalOrderCode);
                    setOrder(res.data);
                } catch (error: any) {
                    let errorMessage = 'Lấy thông tin đơn hàng không thành công';
                    if (error?.errors?.[0]?.code === ERROR_CODE.ORDER_NOT_FOUND) {
                        errorMessage = 'Không tìm thấy thông tin đơn hàng';
                        onNotFound?.();
                    }

                    showCustomToast({
                        message: errorMessage,
                        type: 'error',
                    });
                } finally {
                    setLoading(false)
                }
            } catch (error: any) {
                let errorMessage = 'Lấy thông tin đơn hàng không thành công';
                if (error?.errors?.[0]?.code === ERROR_CODE.ORDER_NOT_FOUND) {
                    errorMessage = 'Không tìm thấy thông tin đơn hàng';
                }
                showCustomToast({
                    message: errorMessage,
                    type: 'error',
                });
            }
       }
       getOrderDetail()
    }, [finalOrderCode])

    const getOriginalUnitPrice = (item: OrderDetailInterface['items'][number]) => {
        return Number(item.price || 0);
    };

    const getUnitDiscount = (item: OrderDetailInterface['items'][number]) => {
        return Number(item.discount || 0);
    };

    const getFinalUnitPrice = (item: OrderDetailInterface['items'][number]) => {
        return Math.max(getOriginalUnitPrice(item) - getUnitDiscount(item), 0);
    };

    const getFinalLinePrice = (item: OrderDetailInterface['items'][number]) => {
        return getFinalUnitPrice(item) * Number(item.quantity || 0);
    };

    const subtotal = order?.items?.reduce((sum, item) => {
        return sum + getFinalLinePrice(item);
    }, 0) ?? 0;
    const voucherDiscount = Number(order?.voucher?.amount || 0);
    const shippingFee = Number(order?.shipping?.amount || 0);
    const finalTotal = subtotal - voucherDiscount + shippingFee;
    const rewardPoints = order?.rewardPoints || 0;
    const isGuest = !order?.userId;
    const isExceedLimit = order?.shipping?.exceedLimit || false;

    const earnedPoint = calculateOrderPoint({
        total: subtotal,
        voucherDiscount: order?.voucher ? order.voucher.amount : 0,
        bonusPointPercentage: user?.rank?.currentRank?.bonusPointPercentage ?? 1,
    });
    const getHistoryTimeByStatus = (histories: Histories[] | undefined, status: string) => {
        const history = histories?.find(item => item.status?.toLowerCase() === status.toLowerCase());
        return history?.createdTime;
    };
    useEffect(() => {
        if (!order) 
            return;
        if (!finalOrderCode) 
            return;

        const status = paymentStatusFromUrl;
        if (!['PAID', 'UNPAID', 'CANCELLED'].includes(status)) 
            return;

        const eventType = getPurchaseEventName(status);
        if (!eventType) 
            return;

        const trackKey = `${eventType}-${finalOrderCode}-${status}`;
        if (trackedPurchaseRef.current === trackKey) 
            return;
        trackedPurchaseRef.current = trackKey;

        trackEvent({
            eventType,
            customerRef,
            properties: {
                orderCode: order.code,
                paymentStatus: status,
                paymentMethod: order.payment?.paymentMethod,
                paymentProvider: order.payment?.paymentProvider,
                orderStatus: order.status,
                orderType: order.type,
                currency: 'VND',
                subtotal,
                voucherDiscount,
                shippingFee,
                totalAmount: finalTotal,
                itemCount: order.items?.length ?? 0,
                items: order.items.map((item) => ({
                    name: item.name,
                    sku: item.sku,
                    price: item.price,
                    discount: item.discount,
                    quantity: item.quantity,
                    totalAmount: item.total,
                    productType: item.type,
                    source: item.source,
                })),
            },
        });
    }, [
        order,
        finalOrderCode,
        paymentStatusFromUrl,
        customerRef,
        subtotal,
        voucherDiscount,
        shippingFee,
        finalTotal,
    ]);

    const handleRePayment = async(orderCode: string, orderId: number, payment: Payment) => {
        setLoadingRePay(true)
        try {
            const payload = {
                code: orderId,
                count: payment.transCount
            }
            saveOrderToStorage(payload)
            const baseUrl = `${window.location.origin}/account?tab=orders`;
            const paymentMethod = payment.paymentMethod;
            const res = await dispatch(paymentAsync({baseUrl, paymentMethod, orderCode}));
            window.location.href = res?.payload.payUrl
        } catch (error) {
            console.log(error)
        } finally{
            setLoadingRePay(false)
        }
    }
    if (loading) 
        return <Loader />
        
    if (!order)
        return null;

    return (
        <>
            <div className='w-full flex flex-col'>
                <div className='w-full p-4 flex flex-col md:flex-row justify-between border-b border-[#E5E5E5]'>
                    {showBackIcon && (
                        <div className='flex items-center gap-5'>
                            <button 
                                className='w-6 h-6' 
                                onClick={() => {
                                    if (orderStatus) {
                                        router.push(`/account?tab=orders&status=${orderStatus}`);
                                    } else {
                                        router.push('/account?tab=orders');
                                    }
                                }}
                            >
                                <Image 
                                    src={appImages.backButton}
                                    alt='icon-back'
                                />
                            </button>
                            <p className='font-bold text-base text-[#0A0A0A]'>Chi tiết đơn hàng</p>
                        </div>
                    )}
                    <div className='flex flex-col md:flex-row items-start md:items-center gap-3'>
                        <div className='flex items-start md:items-center gap-3 order-2 md:order-1'>
                            <div className='w-5 h-5'>
                                <Image 
                                    src={appImages.iconCalendarCart}
                                    alt='icon-calendar'
                                />
                            </div>
                            <span className='text-lg font-normal text-[#737373]'>{formatDate(order.shipping?.createdTime || order.createdTime)}</span>
                        </div>
                        <span className='text-[#D4D4D8] hidden md:block md:order-2'>|</span>
                        <div className='flex items-center gap-2 order-1 md:order-3 mt-3 md:mt-0'>
                            <span className='text-lg font-normal text-[#EB5E25]'>{order.code}</span>
                            <div className='w-5 h-5 cursor-pointer' onClick={() => handleCopy(order.code)}>
                                <Image 
                                    src={appImages.iconCopy}
                                    alt='icon-calendar'
                                />
                            </div>
                        </div>
                    </div>
                </div>
                {order.payment !== null && (order.status.toLowerCase() === TAB_TO_API_STATUS.preparing.toLowerCase() || order.status.toLowerCase() === TAB_TO_API_STATUS.pending.toLowerCase()) && order?.payment.status.toLowerCase() === UNPAID && (
                    <div className='p-4'>
                        <div className='w-full border border-[#FACC15] bg-[#FEFCE8] py-3 px-4 flex flex-col md:flex-row gap-2 md:gap-0 items-center justify-between rounded-[8px]'>
                            {/* <p className="w-full md:w-[50%] text-sm font-medium text-[#0A0A0A]">
                                Thanh toán trước ngày <span className='text-[#EB5E25]'>{getPaymentDeadline(order.createdTime)}</span>
                            </p> */}
                            <div className='flex gap-3 md:items-center items-start'>
                                <AlertCircle size={16} className="text-[#F59E0B]" />
                                <p className="w-full text-sm font-medium text-[#0A0A0A]">
                                    Vui lòng thanh toán <span className='text-[#EB5E25] font-bold'>trong 24 giờ</span> để hoàn tất đơn hàng. Sau thời gian này, đơn hàng của bạn sẽ tự động huỷ.
                                </p>
                            </div>
                            <div className="relative w-full md:w-auto">
                                <Button
                                    loading={loadingRePay}
                                    disabled={loadingRePay}
                                    onClick={() => handleRePayment(order.code, order.id, order.payment)}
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
                    </div>
                )}
                <div className='w-full p-4'>
                    <OrderTimeline
                        status={mapOrderStatus(order.status)}
                        createdTime={order.shipping?.createdTime || order.createdTime}
                        histories={order?.histories || []}
                    />
                </div>
                {
                    order.status.toLowerCase() === TAB_TO_API_STATUS.cancelled.toLowerCase() && (
                        <div className='p-4'>
                            <div className='px-4 py-3  rounded-lg bg-[#FEF2F2] border border-[#E5E5E5] flex items-start gap-3'>
                                <div className='mt-[2px]'>
                                    <XCircle className='text-[#DC2626]' size={16}/>
                                </div>
                                <div className='flex flex-col'>
                                    <p className='text-sm text-[#DC2626] font-medium'>Đơn hàng đã bị huỷ</p>
                                    <p className='text-sm text-[#DC2626] font-normal'>{formatDateTime(getHistoryTimeByStatus(order?.histories, TAB_TO_API_STATUS.cancelled.toLowerCase()),false)}</p>
                                </div>
                            </div>
                        </div>
                    )
                }

                {order.shipping && (
                <div className='w-full p-4 pb-0'>
                    <div
                        className='w-full border border-[#E5E5E5] rounded-[12px] p-4 md:p-5 flex flex-col justify-start gap-3'
                    >
                        <div className='flex items-center justify-between'>
                            <h3 className='font-bold text-sm md:text-lg text-[#0A0A0A]'>Thông tin vận chuyển</h3>
                        </div>
                        <p className='text-base text-[#737373]'>
                            Đơn vị vận chuyển: {order.shipping.deliveryMethodName}
                        </p>
                        {order.shipping.expectedDeliveredTime && (
                            <div className='flex items-start gap-3 '>
                                <div className='text-[#EB5E25] shrink-0'>
                                    <Truck size={24} className='stroke-[1.5]' />
                                </div>
                                <div className='flex flex-col gap-2'>
                                    <p className='text-base font-medium text-[#EB5E25]'>
                                        Hẹn giờ giao hàng
                                    </p>
                                    <p className='text-base text-[#737373]'>
                                        {formatDateTime(order.shipping.expectedDeliveredTime, false)}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                )}

                <div className='w-full flex flex-col md:flex-row items-stretch gap-4 p-4 justify-between'>
                    <div className='w-full gap-3 md:w-[50%] flex-1 rounded-[12px] p-4 md:p-5 flex flex-col justify-start border border-[#E5E5E5]'>
                        <h3 className='font-bold text-sm md:text-lg text-[#0A0A0A]'>Thông tin khách hàng</h3>
                        <CustomerInfoItem icon={appImages.userCart} text={order.shipping?.fullName || order.customer?.fullName || ''} />
                        <CustomerInfoItem icon={appImages.phoneCart} text={formatPhoneNumber(order.shipping?.phone || order.customer?.phone || '')} />
                        <CustomerInfoItem icon={appImages.mapCart} text={order.shipping?.address || order.customer?.address || ''} />
                    </div>
                    <div className='w-full md:w-[50%] flex-1 rounded-[12px] p-4 md:p-5 flex flex-col gap-3 border border-[#E5E5E5]'>
                        <h3 className='font-bold text-sm md:text-lg text-[#0A0A0A]'>Thanh toán</h3>
                        <div className='flex items-center gap-3'>
                            <div className="w-8 h-8 flex items-center justify-center border border-[#E5E5E5] rounded-[8px] shrink-0 bg-white">
                                <div className="relative w-5 h-5">
                                    <Image
                                        src={getPaymentIcon(order.payment.paymentMethod.toLowerCase())}
                                        alt="icon-payment"
                                        fill
                                        className="object-contain w-5 h-5"
                                    />
                                </div>
                            </div>
                            {/* <p className='text-base text-[#0A0A0A] font-normal'>{order.payment.paymentMethod} - Chuyển khoản ngân hàng</p> */}
                            <p className='text-base text-[#0A0A0A] font-normal'>Chuyển khoản ngân hàng</p>
                        </div>
                        {/* <div className='flex items-center gap-1 bg-[#EEFCF3] font-normal text-[#028037] w-[293px] text-base rounded-[12px] justify-center p-3'>
                        Giới thiệu bởi: <span className='font-bold'>CTV Nguyễn Văn Tuấn</span>
                        </div> */}
                    </div>
                </div>

                {order.invoice && (order.invoice.companyName || order.invoice.taxCode || order.invoice.email || order.invoice.address) && (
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

                <div className='w-full p-4'>
                    <div className='w-full rounded-[8px] flex border border-[#E5E5E5] flex-col'>
                        <ProductOrder 
                            items={order.items}
                        />
                        <div className='w-full border-t flex md:flex-row flex-col gap-6 p-4 border-[#D4D4D8] mt-1'> 
                            {
                                order?.note && (
                                    <div className='w-full md:w-[400px] h-fit flex flex-col gap-3 bg-[#F9FAFB] p-3 rounded-[12px] border border-[#E5E5E5]'>
                                        <h3 className='font-bold text-sm md:text-base text-[#0A0A0A]'>Ghi chú đơn hàng</h3>
                                        <p>{order?.note || 'Không có ghi chú'}</p>
                                    </div>
                                )
                            }
                            <div className='flex-1'>
                                <h3 className='font-bold text-sm md:text-base text-[#0A0A0A] mb-3'>Chi tiết thanh toán</h3>
                                {/* <div className='w-full flex flex-col'> */}
                                    <div className='w-full flex justify-between py-1'>
                                        <p className='text-sm md:text-lg font-normal text-[#0A0A0A]'>Tổng tiền hàng</p>
                                        <span className='text-sm md:text-lg font-normal text-[#0A0A0A]'>{formatPrice(subtotal)}</span>
                                    </div>
                                    {/* {totalDiscount !== 0 && (
                                        <div className='w-full flex justify-between'>
                                            <p className='text-lg font-normal text-[#0A0A0A]'>Giảm giá sản phẩm</p>
                                            <span className='text-lg font-normal text-[#028037]'>-{formatPrice(totalDiscount)}</span>
                                        </div>
                                    )} */}
                                    {order.voucher !== null && (
                                        <div className='w-full flex justify-between py-1'>
                                            <p className='text-sm md:text-lg font-normal text-[#0A0A0A]'>Voucher giảm giá</p>
                                            <span className='text-sm md:text-lg font-normal text-[#028037]'>
                                                -{formatPrice(voucherDiscount)}
                                            </span>
                                        </div>
                                    )}
                                    <div className='w-full flex justify-between py-1'>
                                        <p className='text-sm md:text-lg font-normal text-[#0A0A0A]'>Phí vận chuyển</p>
                                        <span className={`text-sm md:text-lg font-normal text-[#0A0A0A] ${isExceedLimit ? 'italic text-[#EA580C] ' : ''}`}>
                                            {
                                                isExceedLimit ? 'Thỏa thuận sau' : formatPrice(shippingFee)
                                            }
                                        </span>
                                    </div>
                                {/* </div> */}
                                <div className='w-full flex items-end justify-between py-1'>
                                    <p className='text-sm md:text-lg font-normal text-[#0A0A0A]'>Tổng tiền</p>
                                    <span className='text-sm md:text-lg font-bold text-[#EB5E25]'>{formatPrice(finalTotal)}</span>
                                </div>
                                {!isGuest && (
                                    <div className='w-full flex justify-between items-center py-1'>
                                        <p className='text-sm md:text-lg font-normal text-[#000000]'>Điểm nhận được từ đơn hàng</p>
                                        <div className='flex items-center gap-2 shrink-0'>
                                            <Image 
                                                src={appImages.lllustrations}
                                                alt='lllustrations'
                                                className='w-4 h-4'
                                            />
                                            <p className='text-sm md:text-base font-bold text-[#EB5E25]'>{rewardPoints} <span className='text-sm font-normal text-[#737373]'>điểm</span></p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className='w-full p-4 py-5'>
                    <Link href='/lien-he' className='flex w-full justify-center rounded-[8px] border border-[#EB5E25] text-[#EB5E25] text-sm leading-5 font-medium py-[10px]'>
                        Liên hệ hỗ trợ
                    </Link>
                </div>
            </div>
            <PaymentModal 
                isOpen={showPaymentModal}
                urlLink={urlLink}
                onPayment={() => setShowPaymentModal(prev => !prev)}
                onClose={() => setShowPaymentModal(prev => !prev)}
            />
        </>
    )
}

export default OrderDetail