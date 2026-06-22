import type { User } from '@/interface/auth'

export const getCustomerRefFromUser = (user?: User | null) => {
  if (!user) 
    return undefined

  const customerRef: Record<string, any> = {
    sourceSystem: 'mebifarm',
  }

  if (user.id) {
    customerRef.externalId = String(user.id)
  }

  if (user.phone) {
    customerRef.phone = user.phone
  }

  if (user.email) {
    customerRef.email = user.email
  }

  return Object.keys(customerRef).length > 1 ? customerRef : undefined
}