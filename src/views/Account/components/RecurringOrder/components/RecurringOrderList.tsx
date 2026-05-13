'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages, TAB_CONFIG_RECURRING } from '@/constants/appInfo'

import { showCustomToast } from '@/components/toast/CustomToast'

import { RecurringOrder, RecurringOrderDetails, RecurringOrderListInterface, StatusEnum } from '../type'
import { RecurringOrderItem } from './RecurringOrderItem'
import RecurringOrderListTab, { TabKey } from './RecurringOrderListTab'
import PaginationCustom from '@/components/pagination/PaginationCustom';
import { getListRecurringOrder, summaryRecurringOrder, toggleRecurringOrder } from '@/views/Account/components/RecurringOrder/services/recurringOrder.service'
import { Link } from 'lucide-react'
import Image from 'next/image'
import { Loader } from '@/components/loading/loading'
import DeleteModal from '@/components/modal/deleteModal'

interface RecurringOrderListProps {
  searchCode?: string;
  refreshKey?: number;
}

const RecurringOrderList = ({ searchCode, refreshKey }: RecurringOrderListProps) => {
  const router = useRouter()
  const searchParam = useSearchParams()
  const initialTab = (searchParam.get('recurringOrderTab') as TabKey) || 'All'
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab)
  const [isLoading, setIsLoading] = useState(false);
  const [openPausedOrder, setOpenPausedOrder] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [recurringOrdersData, setRecurringOrdersData] = useState<RecurringOrderListInterface | undefined>(undefined);
  const [pagination, setPagination] = useState({
    page: 1,
    size: 5,
  })
  const [counts, setCounts] = useState<Record<TabKey, number>>({
    All: 0,
    Active: 0,
    Inactive: 0,
    Cancelled: 0,
  })

  const getStatusByTab = (tab: TabKey) => {
    if (tab === 'All') return undefined;
    return tab;
  };

  const handleCopy = async (orderCode: string) => {
    try {
      await navigator.clipboard.writeText(orderCode)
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
  
  const handlePageChange = (nextPage: number) => {
    setPagination(prev => ({ ...prev, page: nextPage }));
  };

  const handleTabChange = (tab: TabKey) => {
    const params = new URLSearchParams(searchParam.toString())
    params.set('tab', 'recurring-order')
    params.set('recurringOrderTab', tab)

    setActiveTab(tab)
    setPagination((prev) => ({
      ...prev,
      page: 1,
    }))
    router.push(`/account?${params.toString()}`)
  }

  const handleToggle = async (id: string) => {
    try {
      const res = await toggleRecurringOrder(id)
      if (res.success) {
        showCustomToast({
          message: 'Đã cập nhật đơn hàng định kỳ',
          type: 'success',
        })
        await fetchRecurringOrders()
      }
    } catch (error) {
      showCustomToast({
        message: 'Cập nhật thất bại',
        type: 'error',
      })
    }
  }

  const handlePauseClick = (id: string) => {
    setSelectedOrderId(id);
    setOpenPausedOrder(true);
  }

  const fetchRecurringOrders = async() => {
    const start = Date.now();
    const status = getStatusByTab(activeTab);
    try{
      setIsLoading(true)

      const params ={
        Page: pagination.page,
        PageSize: pagination.size,
        Status: status,
        Code: searchCode?.trim() || undefined,
      }

      const [resRecurringOrder, summaryRes] = await Promise.all([
        getListRecurringOrder(params),
        summaryRecurringOrder()
      ])
      const summaryData = summaryRes?.data;
      if (resRecurringOrder.success && summaryRes.success) {
        setRecurringOrdersData(resRecurringOrder.data)
        setPagination(prev => ({
          ...prev,
          totalPage: resRecurringOrder.data.totalPage 
        }))
        setCounts({
          All: summaryData?.all || 0,
          Active: summaryData?.active || 0,
          Inactive: summaryData?.inactive || 0,
          Cancelled: summaryData?.cancelled || 0,
        })
      }
    }catch(err:any){
      console.log(" error:", err);
    }finally{
      const elapsed = Date.now() - start;
      const remain = Math.max(0, 500 - elapsed);
      setTimeout(() => {
        setIsLoading(false);
      }, remain);
    }
  }
  
  useEffect(() => {
    setPagination(prev => ({ ...prev, page: 1 }));
  }, [searchCode]);

  useEffect(() => {
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 0);

    return () => clearTimeout(timer);
  }, [pagination.page]);

  useEffect(()=>{
    fetchRecurringOrders()
  },[activeTab, pagination.page, searchCode, refreshKey])

  if (!recurringOrdersData) {
    return (
      <div className="flex w-full items-center justify-center">
        <Loader />
      </div>
    )
  }
  return (
    <div className="flex w-full h-full align-center justify-center min-h-[40vh] flex-col px-4 pb-4 gap-4">
      { recurringOrdersData?.items?.length > 0 && (
        <div className="mb-4 w-full">
          <RecurringOrderListTab
            activeTab={activeTab}
            onChange={handleTabChange}
            counts={counts}
          />
        </div>
      )}
      
      
      <div className="relative flex  w-full flex-col gap-4">
        {isLoading && (
          <div className="absolute inset-4 z-10 rounded-[8px] bg-white/60 backdrop-blur-[1px] flex items-center justify-center">
            <Loader />
          </div>
        )}

        {recurringOrdersData?.items?.length === 0 && !isLoading ? (
          <div className='w-full flex flex-col items-center justify-center gap-4 py-[80px] lg:py-0'>
            <Image src={appImages.myOrderEmpty} alt="Shopping" className='w-[120px] h-[120px] object-contain' />
            <div className='flex-col items-center justify-center flex'>
              <p className="text-base font-bold text-[#0A0A0A]">
                Không tìm thấy đơn hàng
              </p>
              <p className='text-sm font-normal text-[#737373]'>Vui lòng thử lại sau</p>
            </div>
          </div>
        ) : (
          recurringOrdersData?.items?.map((order: RecurringOrder) => (
            <RecurringOrderItem
              key={order.id}
              order={order}
              handleCopy={handleCopy}
              handleToggle={handleToggle}
              handlePauseClick={handlePauseClick}
            />
          ))
        )}
      </div>

      {(recurringOrdersData?.totalPage ?? 0) > 1 && (
        <PaginationCustom
          currentPage={pagination.page}
          totalPages={recurringOrdersData?.totalPage!}
          onPageChange={handlePageChange}
        />
      )}
      <DeleteModal  
          isOpen={openPausedOrder} 
          onClose={() => {
            setOpenPausedOrder(false);
            setSelectedOrderId(null);
          }}
          onConfirm={async () => {
            if (selectedOrderId) {
              await handleToggle(selectedOrderId);
            }
            setOpenPausedOrder(false);
            setSelectedOrderId(null);
          }}
          title="Tạm dừng đơn hàng"
          description="Bạn có chắc chắn muốn tạm dừng đơn định kỳ này?"
          textCancel="Hủy"
          textConfirm="Đồng ý"
        />
    </div>
  )
}

export default RecurringOrderList
