'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages, TAB_CONFIG_RECURRING } from '@/constants/appInfo'

import { showCustomToast } from '@/components/toast/CustomToast'

import { RecurringOrder, RecurringOrderDetails, RecurringOrderListInterface } from '../type'
import { RecurringOrderItem } from './RecurringOrderItem'
import RecurringOrderListTab, { TabKey } from './RecurringOrderListTab'
import PaginationCustom from '@/components/pagination/PaginationCustom';
import { getListRecurringOrder, toggleRecurringOrder } from '@/views/Account/components/RecurringOrder/services/recurringOrder.service'
import { Link } from 'lucide-react'
import Image from 'next/image'
import { Loader } from '@/components/loading/loading'

interface RecurringOrderListProps {
  searchCode?: string;
  refreshKey?: number;
}

const RecurringOrderList = ({ searchCode, refreshKey }: RecurringOrderListProps) => {
  const router = useRouter()
  const searchParam = useSearchParams()
  const initialTab = (searchParam.get('recurringOrderTab') as TabKey) || 'all'
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab)
  const [isLoading, setIsLoading] = useState(false);
  const [recurringOrdersData, setRecurringOrdersData] = useState<RecurringOrderListInterface | undefined>(undefined);
  const [pagination, setPagination] = useState({
    page: 1,
    size: 10,
  })
  const [counts, setCounts] = useState<Record<TabKey, number>>({
    all: 0,
    active: 0,
    inactive: 0,
    // cancelled: 0,
  })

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

  const fetchRecurringOrders = async() => {
    const start = Date.now();
    try{
      setIsLoading(true)

      const params ={
        Page: pagination.page,
        PageSize: pagination.size,
        // isActive: activeTab === "active" ? true : activeTab === "inactive" ? false : activeTab === "cancelled" ? null : undefined,
        isActive: activeTab === "active" ? true : activeTab === "inactive" ? false : undefined,
        Code: searchCode?.trim() || undefined,
      }
      const res = await getListRecurringOrder(params);
      if (res.success) {
        setRecurringOrdersData(res.data)
        setPagination(prev => ({
          ...prev,
          totalPage: res.data.totalPage 
        }))
        setCounts(prev => ({
          ...prev,
          all: activeTab === 'all' ? res.data.total : prev.all,
          [activeTab]: res.data.total
        }))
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
      <div className="flex min-h-[60vh] w-full items-center justify-center">
        <Loader />
      </div>
    )
  }
  return (
    <div className="flex w-full h-full flex-col px-4 pb-4 gap-4">
      <div className="mb-4">
        <RecurringOrderListTab
          activeTab={activeTab}
          onChange={handleTabChange}
          // counts={counts}
        />
      </div>
      
      <div className="relative flex min-h-[60vh] w-full flex-col gap-4">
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
    </div>
  )
}

export default RecurringOrderList
