import { z } from "zod";


export const partnerSchema = z.object({
    fullName: z.string(),
    countryCode: z.string(),
    phone: z.string(),
    email: z.string().email("Vui lòng nhập email hợp lệ"),
    message: z.string(),
})
