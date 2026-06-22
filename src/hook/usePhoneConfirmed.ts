'use client';

import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store/store'

export const usePhoneConfirmed = () => {
  const auth = useSelector((state: RootState) => state.auth.user)
  if (!auth) return true
  const isConfirmed = !!(auth?.phoneNumberConfirmed || auth?.phone)

  return isConfirmed
}
