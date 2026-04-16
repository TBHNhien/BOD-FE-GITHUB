import { z } from 'zod'

const PHONE_DIGITS_MIN = 8
const PHONE_DIGITS_MAX = 15

export type PartnerFormMessages = {
  nameMin: string
  nameMax: string
  countryCode: string
  countryCodeInvalid: string
  phoneRequired: string
  phoneDigitsOnly: string
  phoneInvalid: string
  emailRequired: string
  emailInvalid: string
  emailMax: string
  messageMax: string
}

export function createPartnerSchema(m: PartnerFormMessages) {
  return z.object({
    name: z
      .string()
      .transform((s) => s.trim())
      .pipe(
        z
          .string()
          .min(2, m.nameMin)
          .max(100, m.nameMax),
      ),
    countryCode: z
      .string()
      .transform((s) => s.trim().toLowerCase())
      .pipe(
        z
          .string()
          .length(2, m.countryCode)
          .regex(/^[a-z]{2}$/, m.countryCodeInvalid),
      ),
    phone: z
      .string()
      .transform((s) => s.trim())
      .pipe(
        z
          .string()
          .min(1, m.phoneRequired)
          .regex(/^\d+$/, m.phoneDigitsOnly)
          .refine(
            (val) =>
              val.length >= PHONE_DIGITS_MIN && val.length <= PHONE_DIGITS_MAX,
            m.phoneInvalid,
          ),
      ),
    email: z
      .string()
      .transform((s) => s.trim().toLowerCase())
      .pipe(
        z
          .string()
          .min(1, m.emailRequired)
          .email(m.emailInvalid)
          .max(254, m.emailMax),
      ),
    message: z
      .string()
      .transform((s) => s.trim())
      .pipe(z.string().max(2000, m.messageMax)),
  })
}

