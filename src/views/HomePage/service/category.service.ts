import callApi from '@/apis/handleApi'
import { ApiRouters } from '@/constants/api-routes'
import { Category } from '../types/category'

const getCategories = async (): Promise<Category[]> => {
    const url = `${ApiRouters.CATEGORIES}`
  const response = await callApi(url, null, 'get')
  return response.data.items
}

export { getCategories }