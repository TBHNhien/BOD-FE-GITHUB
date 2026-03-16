'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { UserForgotPassword } from '@/interface/auth'
import {
  forgotPassword,
  sendOtp,
  verifyOtp,
} from '@/redux/store/slices/auth/auth.action'
import { openLogin } from '@/redux/store/slices/auth/authModal.reducer'
import { AppDispatch, RootState } from '@/redux/store/store'
import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { z } from 'zod'

import { Separator } from '@/components/ui/separator'

import { showCustomToast } from '../toast/CustomToast'
import ForgotPasswordCompleteStep from './ForgotPassword/ForgotPasswordCompleteStep'
import ForgotPasswordOtpStep from './ForgotPassword/ForgotPasswordOtpStep'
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
  const { loading, errors } = useSelector((state: RootState) => state.auth)
  const [step, setStep] = useState<'phone' | 'otp' | 'complete'>('phone')
  const [phone, setPhone] = useState('')
  const [verificationToken, setVerificationToken] = useState('')
  const [phoneError, setPhoneError] = useState(undefined)
  const [otpError, setOtpError] = useState(undefined)
  const [newPasswordError, setNewPasswordError] = useState(undefined)

  const handleSendOtp = async (phone: string) => {
    try {
      await dispatch(sendOtp(phone, 'ResetPassword'))
      setPhone(phone)
      setStep('otp')
    } catch (error) {
      setPhoneError(error)
      // showCustomToast({ message: error, type: 'error' })
    }
  }

  const handleVerifyOtp = async (otp: string) => {
    try {
      const result = await dispatch(
        verifyOtp({
          phoneNumber: phone,
          otpCode: otp,
          purpose: 'ResetPassword',
        })
      )

      const { verificationToken, userExists } = result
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
      setOtpError(error)
      // showCustomToast({ message: error, type: 'error' })
    }
  }

  const handleForgotPassword = async (data: UserForgotPassword) => {
    try {
      const result = await dispatch(forgotPassword(data))
      if (result.success) {
        showCustomToast({ message: "Khôi phục mật khẩu thành công", type: 'success' })
        dispatch(openLogin())
      }
    } catch (error) {
      setNewPasswordError(error)
      // showCustomToast({ message: error, type: 'error' })
    }
  }

  const hanleBack = () => {
    if (step === 'otp') {
      setStep('phone')
    }
  }

  useEffect(() => {
    if (!isOpen) {
      setStep('phone')
      setPhone('')
      setVerificationToken('')
      setPhoneError(undefined)
      setOtpError(undefined)
      setNewPasswordError(undefined)
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="bg-black/40 fixed inset-0 z-40 bg-[rgba(0,0,0,0.5)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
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
                  loading={loading}
                  onSubmit={(phone) => handleSendOtp(phone)}
                  onSwitchLogin={onSwitchLogin}
                  error={phoneError}
                  onClearError={() => setPhoneError(undefined)}
                />
              )}
              {step === 'otp' && (
                <ForgotPasswordOtpStep
                  phone={phone}
                  onVerify={(otp) => handleVerifyOtp(otp)}
                  onResend={() => handleSendOtp(phone)}
                  onSwitchLogin={onSwitchLogin}
                  onBack={()=> hanleBack()}
                  error={otpError}
                  onClearError={() => setOtpError(undefined)}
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
