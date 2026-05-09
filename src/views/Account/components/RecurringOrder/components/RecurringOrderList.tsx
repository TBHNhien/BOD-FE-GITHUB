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
}

const RecurringOrderList = ({ searchCode }: RecurringOrderListProps) => {
  const router = useRouter()
  const searchParam = useSearchParams()
  const initialTab = (searchParam.get('recurringOrderTab') as TabKey) || 'all'
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab)
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingFilter, setLoadingFilter] = useState(false);
  const [showFilterLoader, setShowFilterLoader] = useState(false);
  const isFirstRender = useRef(true);
  const [recurringOrdersData, setRecurringOrdersData] = useState<RecurringOrderListInterface | undefined>(undefined);
  const [pagination, setPagination] = useState({
    page: 1,
    size: 10,
  })
  const [counts, setCounts] = useState<Record<TabKey, number>>({
    all: 0,
    active: 0,
    inactive: 0,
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
        await fetchRecurringOrders(false)
      }
    } catch (error) {
      showCustomToast({
        message: 'Cập nhật thất bại',
        type: 'error',
      })
    }
  }

  const fetchRecurringOrders = async(isFilter: boolean = false) => {
    const start = Date.now();
    try{
      if (isFilter) {
        setLoadingFilter(true);
      } else {
        setLoadingInitial(true);
      }

      const params ={
        Page: pagination.page,
        PageSize: pagination.size,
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
      const remain = Math.max(0, 300 - elapsed);

      setTimeout(() => {
        if (isFilter) {
          setLoadingFilter(false);
        } else {
          setLoadingInitial(false);
        }
      }, remain);
    }
  }
  
  useEffect(() => {
    setPagination(prev => ({ ...prev, page: 1 }));
  }, [searchCode]);

  useEffect(()=>{
    fetchRecurringOrders(!isFirstRender.current)
    if (isFirstRender.current) {
      isFirstRender.current = false;
    }
  },[activeTab, pagination.page, searchCode])

  return (
    <div className="flex w-full h-full flex-col px-4 pb-4 gap-4">
      <div className="mb-4">
        <RecurringOrderListTab
          activeTab={activeTab}
          onChange={handleTabChange}
          counts={counts}
        />
      </div>
      
      <div className="relative flex min-h-[200px] w-full flex-col gap-4">
        {(loadingInitial || showFilterLoader) && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[1px]">
            <Loader />
          </div>
        )}

        {recurringOrdersData?.items?.length === 0 && !loadingInitial && !showFilterLoader ? (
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
