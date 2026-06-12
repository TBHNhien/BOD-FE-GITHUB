"use client"

import { Separator } from "@/components/ui/separator"
import { appImages } from "@/constants/appInfo"
import { AUTH_PURPOSE } from "@/constants/auth"
import { UserRegister } from "@/interface/auth"
import { register, sendOtp, verifyOtp } from "@/redux/store/slices/auth/auth.action"
import { openLogin } from "@/redux/store/slices/auth/authModal.reducer"
import { AppDispatch, RootState } from "@/redux/store/store"
import { AnimatePresence, motion } from "framer-motion"
import Image from "next/image"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { showCustomToast } from "../toast/CustomToast"
import RegisterCompleteStep from "./Register/RegisterCompleteStep"
import RegisterOtpStep from "./Register/RegisterOtpStep"
import RegisterPhoneStep from "./Register/RegisterPhoneStep"

interface Props {
  isOpen: boolean
  onSwitchLogin: (phone?: string) => void
  onClose: () => void
  title?: string
  hideFooter?: boolean
}

export default function RegisterModal(props: Props) {
  const {
    isOpen,
    onClose,
    onSwitchLogin,
    title,
    hideFooter,
  } = props;
  const dispatch = useDispatch<AppDispatch>()
  const { loading } = useSelector((state: RootState) => state.auth)
  const [step, setStep] = useState<"phone" | "otp" | "complete">("phone")
  const [phone, setPhone] = useState("")
  const [verificationToken, setVerificationToken] = useState("")

  const [phoneError, setPhoneError] = useState<any>(undefined)
  const [otpError, setOtpError] = useState<any>(undefined)
  const [registerError, setRegisterError] = useState<any>(undefined)
  const [resendLoading, setResendLoading] = useState(false)

  const handleSendOtp = async (phoneNumber: string) => {
    setPhoneError(undefined)
    try {
      const purpose = AUTH_PURPOSE.REGISTER
      await dispatch(sendOtp(phoneNumber, purpose))
      setPhone(phoneNumber)
      setStep("otp")
    } catch (error: any) {
      setPhoneError(error)
      setStep("phone")
    }
  }

  const handleVerifyOtp = async (otpCode: string) => {
    setOtpError(undefined)
    try {
      const purpose = AUTH_PURPOSE.REGISTER

      const result = await dispatch(
        verifyOtp({
          phoneNumber: phone,
          otpCode,
          purpose,
        })
      )

      const { verificationToken, userExists } = result

      setVerificationToken(verificationToken)

      if (!userExists) {
        setStep("complete")
      } else {
        dispatch(openLogin())
      }
    } catch (error: any) {
      setOtpError(error)
    }
  }

  const handleResendOtp = async () => {
    if (!phone || resendLoading) return

    setResendLoading(true)
    setOtpError(undefined)

    try {
      const purpose = AUTH_PURPOSE.REGISTER

      await dispatch(sendOtp(phone, purpose))

      showCustomToast({
        message: "Đã gửi lại mã OTP",
        type: "success",
      })
    } catch (error: any) {
      setOtpError(error)
    } finally {
      setResendLoading(false)
    }
  }

  const handleRegister = async (data: UserRegister) => {
    setRegisterError(undefined)

    try {
      const result = await dispatch(register(data))

      if (result.success) {
        showCustomToast({ message: "Đăng ký thành công", type: "success" })
        dispatch(openLogin())
      }
    } catch (error: any) {
      setRegisterError(error)
    }
  }

  useEffect(() => {
    if (!isOpen) {
      setStep("phone")
      setPhone("")
      setVerificationToken("")
      setPhoneError(undefined)
      setOtpError(undefined)
      setRegisterError(undefined)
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
                    loading={loading}
                    onSubmit={handleSendOtp}
                    onSwitchLogin={() => onSwitchLogin(phone)}
                    error={phoneError}
                    onClearError={() => setPhoneError(undefined)}
                    title={title}
                    hideFooter={hideFooter}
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
                  />
                )}

                {step === "complete" && (
                  <RegisterCompleteStep
                    phone={phone}
                    token={verificationToken}
                    onSubmit={handleRegister}
                    error={registerError}
                    onClearError={() => setRegisterError(undefined)}
                    onSwitchLogin={() => onSwitchLogin(phone)}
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