import type { User } from '@/interface/auth'
import type { CustomerRef } from './types'

export const getCustomerRefFromUser = (user?: User | null ): CustomerRef | undefined => {
  if (!user) 
    return undefined

  if (user.email) {
    return {
      email: user.email,
    }
  }

  if (user.phone) {
    return {
      phone: user.phone,
    }
  }

  return undefined
}