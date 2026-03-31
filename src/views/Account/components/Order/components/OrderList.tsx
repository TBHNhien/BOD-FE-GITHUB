'use client';
import orderApi from '@/actions/order';
import { Loader } from '@/components/loading/loading';
import { showCustomToast } from '@/components/toast/CustomToast';
import { appImages } from '@/constants/appInfo';
import { useDebounce } from '@/hook/useDebounce';
import { OrderDetailInterface, OrderListInterface } from '@/interface/order';
import { formatPrice } from '@/lib/helper';
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import OrderTabs, { TabKey } from './OrderTabs';
import { mapOrderStatus, ORDER_STATUS_UI, TAB_TO_API_STATUS } from '@/constants/order';

const OrderList = () => {
    const router = useRouter();

    const [pagination, setPagination] = useState({
        page: 1,
        size: 5
    });

    const [loadingInitial, setLoadingInitial] = useState(true);
    const [loadingFilter, setLoadingFilter] = useState(false);
    const [showFilterLoader, setShowFilterLoader] = useState(false);
    const [value, setValue] = useState("");
    const [activeTab, setActiveTab] = useState<TabKey>("all");
    const [ordersData, setOrdersData] = useState<OrderListInterface | undefined>(undefined);
    const [expandedOrders, setExpandedOrders] = useState<Record<number, boolean>>({});
    const debouncedValue = useDebounce(value, 300);
    const lastRequestedCodeRef = useRef<string>("");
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
                message: "Đã copy mã đơn hàng",
                type: "success",
            });
        } catch (error) {
            showCustomToast({
                message: "Copy thất bại",
                type: "error",
            });
        }
    };

    const toggleExpandOrder = (orderId: number) => {
        setExpandedOrders((prev) => ({
            ...prev,
            [orderId]: !prev[orderId],
        }));
    };

    const fetchOrder = async (searchCode?: string, isFilter = false, status?: string) => {
        const start = Date.now();
        try {
            if (isFilter) {
                setLoadingFilter(true);
            } else {
                setLoadingInitial(true);
            }
            const res = await orderApi.getOrderList(
                pagination.page,
                pagination.size,
                searchCode?.trim() || undefined,
                status?.trim() || undefined
            );
            setOrdersData(res.data);
            if (!status) {
                setCounts((prev) => ({
                    ...prev,
                    all: res.data.total ?? 0,
                }));
            }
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
        const normalizedCode = debouncedValue.trim();

        fetchOrder(normalizedCode || undefined, true);
    }, [debouncedValue, pagination.page, pagination.size]);

    useEffect(() => {
        const normalizedCode = debouncedValue.trim();

        if (!normalizedCode) {
            lastRequestedCodeRef.current = "";
            fetchOrder(undefined, true);
            return;
        }

        if (normalizedCode === lastRequestedCodeRef.current) 
            return;

        fetchOrder(normalizedCode, true);
    }, [debouncedValue]);

    const handleChangeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
        const nextValue = e.target.value.toUpperCase();
        setValue(nextValue);

        setPagination((prev) => ({
            ...prev,
            page: 1,
        }));
    };

    const handleKeyDown = async (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            setPagination((prev) => ({
                ...prev,
                page: 1,
            }));
            const normalizedCode = value.trim();
            await fetchOrder(normalizedCode || undefined, true);
        }
    };

    const handleTabChange = (tab: TabKey) => {
        setActiveTab(tab);

        setPagination((prev) => ({
            ...prev,
            page: 1,
        }));

        const status = TAB_TO_API_STATUS[tab];

        fetchOrder(
            undefined, 
            true,     
            status    
        );
    };

    if (!ordersData) return <Loader />;
    
    return (
        <div className="h-full flex flex-col">
            <div className="h-[52px] flex justify-between items-center border-b border-[#E5E5E5] p-4">
                <h3 className="text-base font-bold text-[#0A0A0A]">Đơn hàng của tôi</h3>

                <div className="h-[40px] w-[298px] rounded-[8px] border border-[#E5E5E5] px-3 flex items-center bg-white">
                    <Image
                        src={appImages.iconSearch}
                        alt="search"
                        className="w-4 h-4 opacity-60"
                    />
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
                        <OrderTabs
                            activeTab={activeTab}
                            onChange={handleTabChange}
                            counts={counts}
                        />
                    </div>
                </div>

                {ordersData.items.length > 0 ? (
                    <div className='relative w-full p-4'>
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
                                            isExpanded ? "bg-[#F5F5F5]" : "bg-white"
                                        }`}
                                    >
                                        <div className="w-full flex justify-between items-center min-h-[20px]">
                                            <div className="flex gap-2 items-center">
                                                <p className="text-sm font-normal text-[#737373]">#{order.code}</p>
                                                <div
                                                    className="w-3 h-3 cursor-pointer"
                                                    onClick={() => handleCopy(order.code)}
                                                >
                                                    <Image
                                                        src={appImages.iconCopyGrey}
                                                        alt="icon-copy"
                                                    />
                                                </div>
                                                <span
                                                    className={`py-[2px] px-2 gap-1 rounded-[8px] border ${statusUI.border} ${statusUI.bg} h-[20px] flex justify-center items-center`}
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
                                                className="flex items-center gap-2"
                                                onClick={() =>
                                                    router.push(`/account?tab=orders&orderCode=${order.code}`)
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
                                        <div className="w-full flex items-center gap-3 p-2 mt-2">
                                            <div className="w-[80px] h-[80px] shrink-0">
                                                <img
                                                    src={`${process.env.NEXT_PUBLIC_FILE_URL}/${firstItem.imageUrl}`}
                                                    alt={firstItem.name}
                                                    className="object-contain w-full h-full rounded-[8px]"
                                                />
                                            </div>

                                            <div className="flex-1 min-w-0 flex flex-col">
                                                <h3 className="text-sm text-black line-clamp-2">
                                                    {firstItem.name}
                                                </h3>
                                                <p className="text-xs font-normal text-[#737373]">
                                                    Quy cách: {firstItem.name}
                                                </p>
                                                <p className="text-xs font-normal text-[#737373]">
                                                    Số lượng: {firstItem.quantity}
                                                </p>
                                            </div>

                                            {firstItem.discount !== 0 ? (
                                                <div className="flex items-end flex-col shrink-0">
                                                    <span className="line-through text-xs text-[#737373]">
                                                        {formatPrice(firstItem.price)}
                                                    </span>
                                                    <span className="text-sm font-bold text-[#EB5E25]">
                                                        {formatPrice(firstItem.discount)}
                                                    </span>
                                                </div>
                                            ) : (
                                                <div className="flex items-end flex-col shrink-0">
                                                    <span className="text-sm font-bold text-[#EB5E25]">
                                                        {formatPrice(firstItem.price)}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        <AnimatePresence initial={false}>
                                            {isExpanded && hasMoreThanOneItem && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.28, ease: "easeInOut" }}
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

                                                                {subItem.discount !== 0 ? (
                                                                    <div className="flex items-end flex-col shrink-0">
                                                                        <span className="line-through text-xs text-[#737373]">
                                                                            {formatPrice(subItem.price)}
                                                                        </span>
                                                                        <span className="text-sm font-bold text-[#EB5E25]">
                                                                            {formatPrice(subItem.discount)}
                                                                        </span>
                                                                    </div>
                                                                ) : (
                                                                    <div className="flex items-end flex-col shrink-0">
                                                                        <span className="text-sm font-bold text-[#EB5E25]">
                                                                            {formatPrice(subItem.price)}
                                                                        </span>
                                                                    </div>
                                                                )}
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
                                                    {isExpanded ? "Thu gọn" : `Xem thêm ${remainingItems.length} sản phẩm`}
                                                </p>
                                                <ChevronDown
                                                    stroke="#EB5E25"
                                                    size={14}
                                                    className={`transition-transform duration-300 ${
                                                        isExpanded ? "rotate-180" : ""
                                                    }`}
                                                />
                                            </button>
                                        )}

                                        <div className="w-full h-[1px] bg-[#E5E5E5]" />

                                        <div className="w-full flex gap-2 items-center justify-end pt-4">
                                            <p className="text-sm font-normal text-[#0A0A0A]">Thành tiền:</p>
                                            <span className="text-base font-bold text-[#EB5E25]">
                                                {formatPrice(order.total)}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ): <h3 className='text-xs font-medium flex items-center justify-center mt-5 text-[#737373]'>Không tìm thấy đơn hàng!!!</h3>}
             </>
        </div>
    );
};

export default OrderList