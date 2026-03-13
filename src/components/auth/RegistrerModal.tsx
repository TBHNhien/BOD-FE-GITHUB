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
import RegisterOtpStep from "./Register/RegisterOtpStep"
import RegisterPhoneStep from "./Register/RegisterPhoneStep"
import { showCustomToast } from "../toast/CustomToast"

interface Props {
  isOpen: boolean
  onSwitchLogin: () => void
  onClose: () => void
}

export default function RegisterModal({ isOpen, onClose, onSwitchLogin }: Props) {
    const dispatch = useDispatch<AppDispatch>()
    const { loading, errors } = useSelector((state:RootState)=>state.auth)
    const [step, setStep] = useState<"phone" | "otp" | "complete">("phone")
    const [phone, setPhone] = useState("")
    const [verificationToken, setVerificationToken] = useState("")

    const handleSendOtp = async(phone: string) => {
        try {
            await dispatch(sendOtp(phone))
            setPhone(phone)
            setStep("otp")
        } catch (error) {
            showCustomToast({ message: error, type: 'error' })
            console.log(error)
        }
    }

    const handleVerifyOtp = async (otp: string) => {
        try {

            const result = await dispatch(
                verifyOtp({
                    phoneNumber: phone,
                    otpCode: otp,
                    purpose: "Register"
                })
            )

            const { verificationToken, userExists } = result
            setVerificationToken(verificationToken)

            if (!userExists) {
                setStep("complete")
            } else {
                dispatch(openLogin())
            }
        } catch (error) {
            showCustomToast({ message: error, type: 'error' })
        }
    }

    const handleRegister = async(data: UserRegister) => {
        try {
            const result = await dispatch(register(data));
            if(result.success){
                showCustomToast({ message: "Đăng ký thành công", type: 'success' })
                dispatch(openLogin())
            }
        } catch (error) {
            showCustomToast({ message: error, type: 'error' })
        }
    }
    
    useEffect(() => {
        if (!isOpen) {
            setStep("phone")
            setPhone("")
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
                        className="fixed inset-0 z-50 flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="relative bg-white rounded-[8px] w-[90%] md:w-[450px] p-6">
                            <button
                                className="absolute right-4 top-4 text-gray-600"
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

                            <Separator className="mt-4 mb-[15px]" />

                            {step === "phone" && (
                                <RegisterPhoneStep
                                    loading={loading}
                                    onSubmit={(phone) => handleSendOtp(phone)}
                                    onSwitchLogin={onSwitchLogin}
                                />
                            )}
                            {step === "otp" && (
                                <RegisterOtpStep
                                    phone={phone}
                                    onVerify={(otp) => handleVerifyOtp(otp)}
                                    onResend={() => {
                                        console.log("resend otp")
                                    }}
                                    onSwitchLogin={onSwitchLogin}
                                    error={errors}
                                />
                            )}
                            {step === "complete" && (
                                <RegisterCompleteStep
                                    phone={phone}
                                    token={verificationToken}
                                    onSubmit={handleRegister}
                                />
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}

function verifyOTP(arg0: { phoneNumber: string; otpCode: string; purpose: string }): any {
    throw new Error("Function not implemented.")
}
