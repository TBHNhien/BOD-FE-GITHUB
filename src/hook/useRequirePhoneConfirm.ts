'use client';

import { useState } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store/store'

export const useRequirePhoneConfirm = () => {
  const auth = useSelector((state: RootState) => state.auth.user)
  const [isRegisterOpen, setIsRegisterOpen] = useState(false)

  const isConfirmed = !!(auth?.phoneNumberConfirmed || auth?.phone)

  const checkPhoneConfirmed = (onSuccess: () => void) => {
    if (auth && !isConfirmed) {
      setIsRegisterOpen(true)
    } else {
      onSuccess()
    }
  }

  return {
    isRegisterOpen,
    setIsRegisterOpen,
    checkPhoneConfirmed,
    phoneNumberConfirmed: isConfirmed,
  }
}
