import { formatDate } from "@/lib/utils"
import { CollaboratorHistoryFilterTab } from "./type"
import { COLLABORATOR_STATUS } from "@/constants/account.constant"

export const getStatusBadge = (status: string) => {
  switch (status?.toUpperCase()) {
    case COLLABORATOR_STATUS.PENDING.toUpperCase():
      return { text: 'Chờ duyệt', className: 'bg-[#FFFBEB] text-[#D97706]' }
    case COLLABORATOR_STATUS.REJECTED.toUpperCase():
      return { text: 'Từ chối', className: 'bg-[#FEF2F2] text-[#EF4444]' }
    case COLLABORATOR_STATUS.ACTIVE.toUpperCase():
      return { text: 'Đang hoạt động', className: 'bg-[#EBFDF5] text-[#10B981]' }
    case COLLABORATOR_STATUS.APPROVED.toUpperCase():
      return { text: 'Chờ xác nhận', className: 'bg-[#EFF6FF] text-[#2563EB]' }
    case COLLABORATOR_STATUS.INACTIVE.toUpperCase():
      return { text: 'Ngừng hoạt động', className: 'bg-[#F5F5F5] text-[#737373]' }
    default:
      return { text: 'Chờ duyệt', className: 'bg-[#FFFBEB] text-[#D97706]' }
  }
}


export const getMonthRangeString = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth()
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  
  return `${formatDate(firstDay)} - ${formatDate(lastDay)}`
}

export const getHistoryStatusBadge = (status: CollaboratorHistoryFilterTab) => {
  switch (status) {
    case CollaboratorHistoryFilterTab.COMPLETED:
      return {
        text: 'Hoàn thành',
        className: 'bg-[#F6FFED] text-[#389E0D]',
      }
    case CollaboratorHistoryFilterTab.PENDING:
      return {
        text: 'Chờ xử lý',
        className: 'bg-[#E6F7FF] text-[#1890FF]',
      }
    case CollaboratorHistoryFilterTab.REJECTED:
      return {
        text: 'Từ chối',
        className: 'bg-[#FFF1F0] text-[#FF4D4F]',
      }
    case CollaboratorHistoryFilterTab.CANCELLED:
      return {
        text: 'Đã hủy',
        className: 'bg-[#FFF7E6] text-[#FA8C16]',
      }
    default:
      return {
        text: '',
        className: '',
      }
  }
}


export const getStatusLabel = (status: string) => {
  switch (status?.toUpperCase()) {
    case 'ACTIVE':
    case 'APPROVED':
      return 'Hoạt động'
    case 'INACTIVE':
      return 'Ngừng hoạt động'
    case 'PENDING':
      return 'Chờ duyệt'
    case 'REJECTED':
      return 'Bị từ chối'
    default:
      return 'Hoạt động'
  }
}