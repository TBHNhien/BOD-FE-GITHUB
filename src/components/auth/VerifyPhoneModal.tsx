"use client"

import { Separator } from "@/components/ui/separator"
import { appImages } from "@/constants/appInfo"
import { sendOtp, verifyOtp } from "@/redux/store/slices/auth/auth.action"
import { openLogin } from "@/redux/store/slices/auth/authModal.reducer"
import { AppDispatch, RootState } from "@/redux/store/store"
import { AnimatePresence, motion } from "framer-motion"
import Image from "next/image"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import RegisterPhoneStep from "./Register/RegisterPhoneStep"
import RegisterOtpStep from "./Register/RegisterOtpStep"
import VerifyPhoneWarningStep from "./VerifyPhoneNumber/VerifyPhoneWarningStep"
import { showCustomToast } from "../toast/CustomToast"
import authenticationapi from "@/actions/auth"
import { AUTH_PURPOSE } from "@/constants/auth"
import { SSO_PROVIDERS } from "@/redux/store/slices/auth/type"
import { ERROR_CODE } from "@/constants/error"

interface VerifyPhoneModalProps {
  isOpen: boolean
  onSwitchLogin: (phone?: string) => void
  onClose: () => void
  title?: string
}

export default function VerifyPhoneModal({ 
  isOpen,
  onClose, 
  onSwitchLogin, 
  title = "Xác thực số điện thoại" }: VerifyPhoneModalProps) {
    
  const dispatch = useDispatch<AppDispatch>()
  const { loading, user } = useSelector((state: RootState) => state.auth)

  const [step, setStep] = useState<"phone" | "otp" | "exists-warning">("phone")
  const [phone, setPhone] = useState("")
  const [phoneError, setPhoneError] = useState<any>(undefined)
  const [otpError, setOtpError] = useState<any>(undefined)
  const [isCheckingPhone, setIsCheckingPhone] = useState(false)
  const [warningType, setWarningType] = useState<"provider" | "no_provider">("provider")
  const [resendLoading, setResendLoading] = useState(false)

  const getPurpose = () => {
    let purpose: string = AUTH_PURPOSE.REGISTER
    if (user) {
      const providers = user.userOAuths || user.ssoProviders
      if (providers && Array.isArray(providers)) {
        const oauths = providers.map(p => p.toLowerCase())
        if (oauths.includes(SSO_PROVIDERS.GOOGLE.toLowerCase())) {
          purpose = AUTH_PURPOSE.GOOGLE_REGISTER
        } else if (oauths.includes(SSO_PROVIDERS.FACEBOOK.toLowerCase())) {
          purpose = AUTH_PURPOSE.FACEBOOK_REGISTER
        }
      }
    }
    return purpose
  }

  const proceedSendOtp = async (phoneVal: string, purposeVal: string) => {
    try {
      await dispatch(sendOtp(phoneVal, purposeVal))
      setPhone(phoneVal)
      setStep("otp")
    } catch (error) {
      setPhoneError(error)
      setStep("phone")
    }
  }

  const handleVerifyOtp = async (otpCode: string) => {
    try {
      setOtpError(undefined)
      const purposeVal = getPurpose()
      const result = await dispatch(
        verifyOtp({
          phoneNumber: phone,
          otpCode,
          purpose: purposeVal,
        })
      )
      const { isLinked } = result
      if (isLinked) {
        showCustomToast({ message: "Xác thực số điện thoại thành công", type: "success" })
        onClose()
      }
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || error?.message || "Xác thực OTP thất bại"
      setOtpError(errorMsg)
    }
  }

  const handleResendOtp = async () => {
    if (!phone || resendLoading) return
    try {
      setResendLoading(true)
      setOtpError(undefined)
      const purposeVal = getPurpose()
      await dispatch(sendOtp(phone, purposeVal))
      showCustomToast({
        message: "Đã gửi lại mã OTP",
        type: "success",
      })
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || error?.message || "Không thể gửi mã OTP"
      setOtpError(errorMsg)
    } finally {
      setResendLoading(false)
    }
  }

  const handleSendOtp = async (phone: string) => {
    setIsCheckingPhone(true)
    setPhoneError(undefined)
    try {
      setPhone(phone)
      const purpose = getPurpose()

      const response = await authenticationapi.checkPhone({ 
        phoneNumber: phone, 
        purpose 
      })
      const resData = response.data
      const isExistPhone = resData?.isExistPhone
      const isHaveProvider = resData?.isHaveProvider

      if (isExistPhone) {
        setWarningType(isHaveProvider ? "provider" : "no_provider")
        setStep("exists-warning")
      } else {
        await proceedSendOtp(phone, purpose)
      }
    } catch (error: any) {
      const errorCode = error?.errorCode || error?.response?.data?.errorCode
      let errorMsg = ""
      if (errorCode === ERROR_CODE.AUTH_ACCOUNT_DISABLED) {
        errorMsg = "Tài khoản của bạn đã bị vô hiệu hóa."
      } else {
        errorMsg = error?.response?.data?.message || error?.message || "Kiểm tra số điện thoại thất bại"
      }
      setPhoneError(errorMsg)
    } finally {
      setIsCheckingPhone(false)
    }
  }

  const handleConfirmLinkPhone = async () => {
    setIsCheckingPhone(true)
    try {
      const purpose = getPurpose()
      await proceedSendOtp(phone, purpose)
    } catch (error) {
      
    } finally {
      setIsCheckingPhone(false)
    }
  }

  useEffect(() => {
    if (!isOpen) {
      setStep("phone")
      setPhone("")
      setPhoneError(undefined)
      setOtpError(undefined)
      setIsCheckingPhone(false)
      setResendLoading(false)
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-[100] bg-[rgba(0,0,0,0.5)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center py-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative bg-white rounded-[8px] w-[90%] md:w-[450px] max-h-full overflow-hidden flex flex-col">
              <button
                className="absolute right-4 top-4 text-gray-600 z-10 bg-white/80 rounded-full w-4 h-4 flex items-center justify-center"
                onClick={onClose}
              >
                ✕
              </button>

              <div className="p-6 overflow-y-auto flex-1 [scrollbar-width:none]">
                <div className="flex justify-center">
                  <Image
                    src={appImages.logoMebiFarm}
                    alt="Mebi Farm"
                    width={64}
                    height={64}
                  />
                </div>

                <Separator className="mt-4 mb-[15px]" />

                {step === "phone" && (
                  <RegisterPhoneStep
                    loading={loading || isCheckingPhone}
                    onSubmit={(phone) => handleSendOtp(phone)}
                    onSwitchLogin={() => onSwitchLogin(phone)}
                    error={phoneError}
                    onClearError={() => setPhoneError(undefined)}
                    title={title}
                    hideFooter={true}
                  />
                )}

                {step === "otp" && (
                  <RegisterOtpStep
                    phone={phone}
                    onVerify={handleVerifyOtp}
                    onResend={handleResendOtp}
                    resendLoading={resendLoading}
                    onSwitchLogin={() => onSwitchLogin(phone)}
                    error={otpError}
                    onClearError={() => setOtpError(undefined)}
                    title={title}
                    hideFooter={true}
                  />
                )}

                {step === "exists-warning" && (
                  <VerifyPhoneWarningStep
                    warningType={warningType}
                    phone={phone}
                    onUseOtherPhone={() => setStep("phone")}
                    onConfirmLink={handleConfirmLinkPhone}
                    onSwitchLogin={onSwitchLogin}
                  />
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
