import { ApiRouters } from '@/constants/api-routes'
import { FaqParams } from '../types'
import callApi from '@/apis/handleApi'

export const getListFaqs = async (params?: FaqParams) => {
  const url = ApiRouters.FAQ
  return callApi(url,params)
}
export const getCategory  = async() =>{
  const url = `${ApiRouters.FAQ}/categories`
  return callApi(url)
}