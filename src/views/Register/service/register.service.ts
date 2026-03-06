import callApi from "@/apis/handleApi"
import { ApiRouters } from "@/constants/api-routes"
import {  RegisterByOtpPayload, SendOtpPayload, VerifyOtpPayload } from "../types"


export const sendOtpApi = (  payload: SendOtpPayload) => {
    const url = ApiRouters.SEND_OTP
    return callApi<any>(url, payload, 'post')
  }

export const verifyOtpApi = (payload: VerifyOtpPayload) => {
  const url = ApiRouters.VERIFY_OTP
  return callApi<any>(url, payload, 'post')
}

export const register = (payload: RegisterByOtpPayload) => {
    const url = ApiRouters.REGISTER
    return callApi<any>(url, payload, 'post')
  
} 