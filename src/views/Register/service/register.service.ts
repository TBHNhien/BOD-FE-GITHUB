import callApi from "@/apis/handleApi"
import { ApiRouters } from "@/constants/api-routes"
import { RegisterByOtpPayload } from "../types"


export const verifyOtpApi = (payload: {
    phoneNumber: string
    otpCode: string
    purpose: 'Register'
  }) => {
    const url = `ApiRouters.VERIFY_OTP`
    return callApi<any>(url, payload, 'post')
  }

export const register = (payload: RegisterByOtpPayload) => {
    const url = `ApiRouters.REGISTER`
    return callApi<any>(url, payload, 'post')

} 