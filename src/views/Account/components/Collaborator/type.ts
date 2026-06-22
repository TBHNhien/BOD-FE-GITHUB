
export interface TableColumn {
  key: string
  label: string
}


export enum CollaboratorHistoryFilterTab {
  ALL = 'ALL',
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
}

export interface CommissionRecord {
  id: string
  amount: number
  date: string
  status: CollaboratorHistoryFilterTab
}

export const COLLABORATOR_HISTORY_FILTER_TABS = [
  { key: CollaboratorHistoryFilterTab.ALL, label: 'Tất cả' },
  { key: CollaboratorHistoryFilterTab.PENDING, label: 'Chờ xử lý' },
  { key: CollaboratorHistoryFilterTab.COMPLETED, label: 'Hoàn thành' },
  { key: CollaboratorHistoryFilterTab.REJECTED, label: 'Từ chối' },
  { key: CollaboratorHistoryFilterTab.CANCELLED, label: 'Đã hủy' },
] as const

export const COLLABORATOR_COMMISSION_HISTORY_COLUMNS : TableColumn[]= [
  { key: 'id', label: 'Mã yêu cầu' },
  { key: 'amount', label: 'Số tiền' },
  { key: 'date', label: 'Ngày gửi' },
  { key: 'status', label: 'Trạng thái' },
] 

export interface CollaboratorInfoFormValues {
  fullName: string
  phone: string
  email: string
  createdTime: string
  reason: string
}



