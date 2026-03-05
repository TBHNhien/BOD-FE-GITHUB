import { GET } from "@/app/api/auth/[...nextauth]/route"

const API_URL = process.env.NEXT_PUBLIC_API_URL
const API = '/api'
const BASE_URL = `${API_URL + API}`

export const ApiRouters = {
    LOGIN: `${BASE_URL}/auth/login`,

    CATEGORY: `${BASE_URL}/categories`,
}
