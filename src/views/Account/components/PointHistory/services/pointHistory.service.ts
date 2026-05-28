import { mockPointHistories } from '../pointHistory.mock'
import { PointHistoryTab } from '../types'

// export const getPointHistories = async (
//   type: PointHistoryTab,
//   page: number,
//   pageSize: number
// ) => {
//   const params = new URLSearchParams({
//     page: String(page),
//     page_size: String(pageSize),
//     type,
//   })

//   const url = `${ApiRouters.POINT_HISTORIES}?${params.toString()}`
//   return callApi(url);
// }

export const getPointHistories = async (
  type: PointHistoryTab,
  page: number,
  pageSize: number
) => {
  const filteredData = mockPointHistories.filter((item) => item.type === type)

  const total = filteredData.length
  const totalPage = Math.ceil(total / pageSize)

  const startIndex = (page - 1) * pageSize
  const endIndex = startIndex + pageSize

  return {
    message: null,
    success: true,
    errors: [],
    errorCode: null,
    data: {
      totalPage,
      total,
      pageSize,
      page,
      nextPage: page < totalPage ? page + 1 : null,
      previousPage: page > 1 ? page - 1 : null,
      items: filteredData.slice(startIndex, endIndex),
    },
  }
}
