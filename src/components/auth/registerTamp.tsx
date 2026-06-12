"use client"

import { Separator } from "@/components/ui/separator"
import { appImages } from "@/constants/appInfo"
import { UserRegister } from "@/interface/auth"
import { register, sendOtp, verifyOtp } from "@/redux/store/slices/auth/auth.action"
import { openLogin } from "@/redux/store/slices/auth/authModal.reducer"
import { AppDispatch, RootState } from "@/redux/store/store"
import { AnimatePresence, motion } from "framer-motion"
import Image from "next/image"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import RegisterCompleteStep from "./Register/RegisterCompleteStep"
import RegisterPhoneStep from "./Register/RegisterPhoneStep"
import RegisterOtpStep from "./Register/RegisterOtpStep"
import { showCustomToast } from "../toast/CustomToast"

interface Props {
  isOpen: boolean
  onSwitchLogin: () => void
  onClose: () => void
  title?: string
  hideFooter?: boolean
}

export default function RegisterModal({ isOpen, onClose, title, hideFooter, onSwitchLogin }: Props) {
  const dispatch = useDispatch<AppDispatch>()
  const { loading } = useSelector((state: RootState) => state.auth)

  const [step, setStep] = useState<"phone" | "otp" | "complete">("phone")
  const [phone, setPhone] = useState("")
  const [verificationToken, setVerificationToken] = useState("")

  const [phoneError, setPhoneError] = useState<any>(undefined)
  const [otpError, setOtpError] = useState<any>(undefined)
  const [registerError, setRegisterError] = useState(undefined)
  const [resendLoading, setResendLoading] = useState(false)
  const [resendCount, setResendCount] = useState(0);

  const handleSendOtp = async (phoneNumber: string) => {
    try {
      await dispatch(sendOtp(phoneNumber))

      setPhone(phoneNumber)
      setStep("otp")
    } catch (error) {
      setPhoneError(error)
    }
  }

  const handleResendOtp = async() => {
    if(!phone || resendLoading)
      return;
    try {
      setResendLoading(true);
      setOtpError(undefined);
      await dispatch(sendOtp(phone));
      setResendCount((prev) => prev + 1);
      showCustomToast({
        message: "Đã gửi lại mã OTP",
        type: "success",
      })
    } catch (error) {
      setOtpError(error)
    } finally{
      setResendLoading(false)
    }
  }

  const handleVerifyOtp = async (otpCode: string) => {
    try {
      const result = await dispatch(
        verifyOtp({
          phoneNumber: phone,
          otpCode,
          purpose: "Register",
        })
      )

      const { verificationToken, userExists } = result

      if (userExists) {
        dispatch(openLogin())
        return
      }

      setVerificationToken(verificationToken)
      setStep("complete")
    } catch (error) {
      setOtpError(error)
    }
  }

  const handleRegister = async (data: UserRegister) => {
    try {
      const result = await dispatch(register(data))

      if (result.success) {
        showCustomToast({ message: "Đăng ký thành công", type: "success" })
        dispatch(openLogin())
      }
    } catch (error) {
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
      setResendCount(0)
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-40 bg-[rgba(0,0,0,0.5)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center py-4"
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
                    onSwitchLogin={onSwitchLogin}
                    error={phoneError}
                    onClearError={() => setPhoneError(undefined)}
                    title={title}
                    hideFooter={hideFooter}
                  />
                )}

                {step === "otp" && (
                  <RegisterOtpStep
                    phone={phone}
                    onVerify={(otp) => handleVerifyOtp(otp)}
                    onResend={handleResendOtp}
                    resendLoading={resendLoading}
                    onSwitchLogin={onSwitchLogin}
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