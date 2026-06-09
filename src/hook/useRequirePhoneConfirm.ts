'use client';

import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/redux/store/store'
import { openVerifyPhone } from '@/redux/store/slices/auth/authModal.reducer'

export const useRequirePhoneConfirm = () => {
  const dispatch = useDispatch()
  const auth = useSelector((state: RootState) => state.auth.user)

  const isConfirmed = !!(auth?.phoneNumberConfirmed || auth?.phone)

  const checkPhoneConfirmed = (onSuccess?: () => void) => {
    if (auth && !isConfirmed) {
      dispatch(openVerifyPhone())
    } else {
      onSuccess?.()
    }
  }

  return {
    checkPhoneConfirmed,
    phoneNumberConfirmed: isConfirmed,
  }
}
