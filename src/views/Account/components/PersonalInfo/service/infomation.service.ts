import callApi from '@/apis/handleApi'
import { ApiRouters } from '@/constants/api-routes'

import { ChangePasswordPayload, UpdateProfilePayload } from '../types/profile'

const updateProfile = async (data: UpdateProfilePayload) => {
  const url = ApiRouters.USER
  const response = await callApi(url, data, 'put')
  return response.data
}

const uploadAvatar = async (file: File) => {
  const url = ApiRouters.FILE
  const formData = new FormData()
  formData.append('files', file)

  const response = await callApi(url, formData, 'post')
  return response.data
}

const getUrlAvatar = async ({filePath}: { filePath: string }) => {
  const url = `${ApiRouters.FILE}/${filePath}`
  const response = await callApi(url)
  return response.data
}

const changePassword = async (data: ChangePasswordPayload) => {
  const url = `${ApiRouters.USER}/${'password'}`
  const response = await callApi(url, data, 'put')
  return response.data
}


export { updateProfile, uploadAvatar, getUrlAvatar, changePassword }
