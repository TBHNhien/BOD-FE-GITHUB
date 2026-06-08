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
import { showCustomToast } from "../toast/CustomToast"
import authenticationapi from "@/actions/auth"
import { AUTH_PURPOSE } from "@/constants/auth"
import { SSO_PROVIDERS } from "@/redux/store/slices/auth/type"

interface Props {
  isOpen: boolean
  onSwitchLogin: (phone?: string) => void
  onClose: () => void
  title?: string
  hideFooter?: boolean
}

export default function RegisterModal({ isOpen, onClose, onSwitchLogin, title, hideFooter }: Props) {
  const dispatch = useDispatch<AppDispatch>()
  const { loading, user } = useSelector((state: RootState) => state.auth)

  const [step, setStep] = useState<"phone" | "complete" | "exists-warning">("phone")
  const [phone, setPhone] = useState("")
  const [verificationToken, setVerificationToken] = useState("")
  const [phoneError, setPhoneError] = useState<any>(undefined)
  const [registerError, setRegisterError] = useState<any>(undefined)
  const [isCheckingPhone, setIsCheckingPhone] = useState(false)
  const [warningType, setWarningType] = useState<"provider" | "no_provider">("provider")
  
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

      const result = await dispatch(
        verifyOtp({
          phoneNumber: phoneVal,
          otpCode: "1111",
          purpose: purposeVal,
        })
      )

      const { verificationToken, userExists, isLinked } = result

      setPhone(phoneVal)
      setVerificationToken(verificationToken)

      if (isLinked) {
        showCustomToast({ message: "Liên kết số điện thoại thành công", type: "success" })
        onClose()
        return
      }

      if (!userExists) {
        setStep("complete")
      } else {
        dispatch(openLogin())
      }
    } catch (error) {
      setPhoneError(error)
      setStep("phone")
    }
  }

  const handleSendOtp = async (phoneVal: string) => {
    setIsCheckingPhone(true)
    setPhoneError(undefined)
    try {
      setPhone(phoneVal)
      const purpose = getPurpose()

      if (purpose === AUTH_PURPOSE.REGISTER) {
        await proceedSendOtp(phoneVal, purpose)
      } else {
        const response = await authenticationapi.checkPhone({ 
          phoneNumber: phoneVal, 
          purpose 
        })
        const resData = response.data
        const isExistPhone = resData?.isExistPhone
        const isHaveProvider = resData?.isHaveProvider

        if (isExistPhone) {
          setWarningType(isHaveProvider ? "provider" : "no_provider")
          setStep("exists-warning")
        } else {
          await proceedSendOtp(phoneVal, purpose)
        }
      }
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || error?.message || "Kiểm tra số điện thoại thất bại"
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
      setRegisterError(undefined)
      setIsCheckingPhone(false)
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
                    hideFooter={hideFooter}
                  />
                )}

                {step === "exists-warning" && (
                  <div className="flex flex-col items-center text-center p-4">
                    <h3 className="text-lg font-bold text-[#0A0A0A] mb-3">
                      Số điện thoại đã tồn tại
                    </h3>
                    
                    <p className="text-sm text-[#737373] leading-5 mb-6">
                      {warningType === "provider" ? (
                        <>
                          Số điện thoại <strong className="font-bold text-[#0A0A0A]">{phone}</strong> đã được sử dụng bởi một tài khoản khác. Bạn có muốn dùng số điện thoại khác hoặc đăng nhập bằng tài khoản liên kết với số điện thoại này?
                        </>
                      ) : (
                        <>
                          Số điện thoại <strong className="font-bold text-[#0A0A0A]">{phone}</strong> đã được sử dụng bởi một tài khoản khác. Bạn có muốn đăng nhập bằng tài khoản này hoặc liên kết nó với tài khoản hiện tại của bạn?
                        </>
                      )}
                    </p>

                    <div className="flex flex-col gap-3 w-full">
                      {warningType === "provider" ? (
                        <button
                          onClick={() => setStep("phone")}
                          className="w-full h-10 border border-[#EB5E25] text-[#EB5E25] font-medium rounded-[8px] text-sm hover:bg-[#FFF8F5]"
                        >
                          Dùng số điện thoại khác
                        </button>
                      ) : (
                        <button
                          onClick={handleConfirmLinkPhone}
                          className="w-full h-10 border border-[#EB5E25] text-[#EB5E25] font-medium rounded-[8px] text-sm hover:bg-[#FFF8F5]"
                        >
                          Liên kết với tài khoản này
                        </button>
                      )}

                      <button
                        onClick={() => onSwitchLogin(phone)}
                        className="w-full h-10 bg-[#EB5E25] text-white font-medium rounded-[8px] text-sm hover:opacity-90"
                      >
                        Đăng nhập với số điện thoại này
                      </button>
                    </div>
                  </div>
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