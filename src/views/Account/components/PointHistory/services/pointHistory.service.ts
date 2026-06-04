import { ApiRouters } from '@/constants/api-routes'
import { PointStatus } from '../types'
import callApi from '@/apis/handleApi'

export const getPointHistories = async (
  type: PointStatus | 'All',
  page: number,
  pageSize: number
) => {
  const params = new URLSearchParams({
    page: String(page),
    page_size: String(pageSize),
  })

  if (type !== 'All') {
    params.append('type', type)
  }

  const url = `${ApiRouters.POINT_HISTORIES}?${params.toString()}`
  return callApi(url);
}

