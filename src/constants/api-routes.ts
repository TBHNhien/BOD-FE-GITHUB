import { GET } from "@/app/api/auth/[...nextauth]/route"

const API_URL = process.env.NEXT_PUBLIC_API_URL
const API = '/api/v1'
const BASE_URL = `${API_URL + API}`

export const ApiRouters = {
    REGISTER : `${BASE_URL}/auth/register`,
    VERIFY_OTP : `${BASE_URL}/auth/verify-otp`,
    LOGIN: `${BASE_URL}/auth/login`
}
