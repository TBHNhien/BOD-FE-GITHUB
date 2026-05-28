import React, { useEffect, useState } from 'react'
import { User } from '@/interface/auth'
import { RootState } from '@/redux/store/store'
import { useSelector } from 'react-redux'

import EmptyPointState from './components/EmptyPointState'
import PointHistoryError from './components/PointHistoryError'
import PointSummaryCard from './components/PointSummaryCard'
import PointHistoryTabs from './components/PointHistoryTabs'
import PointHistoryList from './components/PointHistoryList'
import PaginationCustom from '@/components/pagination/PaginationCustom'
import { getPointHistories } from './services/pointHistory.service'
import { PointHistoryItemData, PointHistoryTab, PointSummary } from './types'
import { Loader } from '@/components/loading/loading'

const PAGE_SIZE = 10

const PointHistory = () => {
  const user: User = useSelector((state: RootState) => state.auth.user)
  const [activeTab, setActiveTab] = useState<PointHistoryTab>('earned')

  const [histories, setHistories] = useState<PointHistoryItemData[]>([])
  const [isHistoryLoading, setIsHistoryLoading] = useState(true)
  const [isHistoryError, setIsHistoryError] = useState(false)

  const [page, setPage] = useState(1)
  const [totalPage, setTotalPage] = useState(1)

  const summary: PointSummary = {
    totalPoint: user?.rank?.freePoint ?? 0,
    expiringPoint: user?.rank?.point ?? 0,
    expiredAt: user?.rank?.downRankDate ?? '',
  }

  const handleChangeTab = (tab: PointHistoryTab) => {
    setActiveTab(tab)
    setPage(1)
  }

  const fetchHistories = async (type: PointHistoryTab, currentPage: number) => {
    try {
      setIsHistoryLoading(true)
      setIsHistoryError(false)

      const response = await getPointHistories(type, currentPage, PAGE_SIZE)

      if (!response.success) {
        throw new Error(response.message || 'Get point histories failed')
      }

      setHistories(response.data.items)
      setTotalPage(response.data.totalPage)
    } catch {
      setIsHistoryError(true)
    } finally {
      setIsHistoryLoading(false)
    }
  }

  useEffect(() => {
    fetchHistories(activeTab, page)
  }, [activeTab, page])

  const emptyTitle =
    activeTab === 'earned'
      ? 'Chưa có điểm nào được nhận'
      : 'Chưa sử dụng điểm nào'

  const emptyDescription =
    activeTab === 'earned'
      ? 'Hiện tại bạn chưa có điểm thưởng nào'
      : 'Hiện tại bạn chưa sử dụng điểm thưởng nào'

  return (
    <>
      <div className="flex h-full flex-1 flex-col items-center rounded-md bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
        <div className="flex w-full p-4">
          <h2 className="font-nunito text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Lịch sử điểm thưởng
          </h2>
        </div>
        <hr className="h-[1px] w-full bg-[#E5E5E5]" />

        <div className="flex h-full w-full flex-col items-center justify-start gap-6 p-4">
          <PointSummaryCard data={summary} />

          <div className="flex w-full flex-col items-center justify-center gap-4">
            <PointHistoryTabs value={activeTab} onChange={handleChangeTab} />

            {isHistoryLoading ? (
              <div className="flex w-full flex-1 items-center justify-center">
                <Loader />
              </div>
            ) : isHistoryError ? (
              <PointHistoryError
                title="Không thể tải danh sách điểm"
                description="Vui lòng thử lại sau."
                onRetry={() => fetchHistories(activeTab, page)}
              />
            ) : histories.length > 0 ? (
              <>
                <PointHistoryList items={histories} />

                <PaginationCustom
                  currentPage={page}
                  totalPages={totalPage}
                  onPageChange={setPage}
                />
              </>
            ) : (
              <EmptyPointState
                title={emptyTitle}
                description={emptyDescription}
              />
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default PointHistory
