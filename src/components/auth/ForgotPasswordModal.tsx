'use client'

import { appImages } from '@/constants/appInfo'
import { UserForgotPassword } from '@/interface/auth'
import {
  forgotPassword,
  sendOtp,
  verifyOtp,
} from '@/redux/store/slices/auth/auth.action'
import { openLogin } from '@/redux/store/slices/auth/authModal.reducer'
import { AppDispatch, RootState } from '@/redux/store/store'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { Separator } from '@/components/ui/separator'

import { showCustomToast } from '../toast/CustomToast'
import ForgotPasswordCompleteStep from './ForgotPassword/ForgotPasswordCompleteStep'
import ForgotPasswordPhoneStep from './ForgotPassword/ForgotPasswordPhoneStep'

interface Props {
  isOpen: boolean
  onSwitchLogin: () => void
  onClose: () => void
}

export default function ForgotPasswordModal({
  isOpen,
  onClose,
  onSwitchLogin,
}: Props) {
  const dispatch = useDispatch<AppDispatch>()
  const { loading } = useSelector((state: RootState) => state.auth)
  const [loadingPhone, setLoadingPhone] = useState(false);
  const [step, setStep] = useState<'phone' | 'complete'>('phone')
  const [phone, setPhone] = useState('')
  const [verificationToken, setVerificationToken] = useState('')
  const [phoneError, setPhoneError] = useState<any>(undefined)
  const [newPasswordError, setNewPasswordError] = useState<any>(undefined)

  const handleSendOtp = async (phone: string) => {
    setLoadingPhone(true)
    try {
      await dispatch(sendOtp(phone, 'ResetPassword'))
      const result = await dispatch(
        verifyOtp({
          phoneNumber: phone,
          otpCode: '1111',
          purpose: 'ResetPassword',
        })
      )

      const { verificationToken, userExists } = result
      setPhone(phone)
      setVerificationToken(verificationToken)
      if (userExists) {
        setStep('complete')
      } else {
        showCustomToast({
          message: 'Số điện thoại chưa được đăng ký',
          type: 'error',
        })
      }
    } catch (error) {
      setPhoneError(error)
    } finally{
      setLoadingPhone(false)
    }
  }

  const handleForgotPassword = async (data: UserForgotPassword) => {
    try {
      const result = await dispatch(forgotPassword(data))
      if (result.success) {
        showCustomToast({
          message: 'Khôi phục mật khẩu thành công',
          type: 'success',
        })
        dispatch(openLogin())
      }
    } catch (error) {
      setNewPasswordError(error)
    }
  }

  useEffect(() => {
    if (!isOpen) {
      setStep('phone')
      setPhone('')
      setVerificationToken('')
      setPhoneError(undefined)
      setNewPasswordError(undefined)
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="bg-black/40 fixed inset-0 z-[100] bg-[rgba(0,0,0,0.5)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative w-[90%] rounded-[8px] bg-white p-6 md:w-[450px]">
              <button
                className="absolute right-4 top-4 h-4 w-4 text-gray-600"
                onClick={onClose}
              >
                ✕
              </button>

              <div className="flex justify-center">
                <Image
                  src={appImages.logoMebiFarm}
                  alt="Mebi Farm"
                  width={64}
                  height={64}
                />
              </div>

              <Separator className="my-[15.5px] h-[1px]" />

              {step === 'phone' && (
                <ForgotPasswordPhoneStep
                  loading={loadingPhone}
                  onSubmit={(phone) => handleSendOtp(phone)}
                  onSwitchLogin={onSwitchLogin}
                  error={phoneError}
                  onClearError={() => setPhoneError(undefined)}
                />
              )}

              {step === 'complete' && (
                <ForgotPasswordCompleteStep
                  phone={phone}
                  token={verificationToken}
                  error={newPasswordError}
                  onClearError={() => setNewPasswordError(undefined)}
                  onSubmit={handleForgotPassword}
                />
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}