"use client"

import { Button } from "@/components/ui/button"
import OTPInput from "@/components/ui/otp-input"
import { formatCountdown } from "@/lib/helper"
import { formatVnPhoneToE164 } from "@/lib/utils"
import { useEffect, useState } from "react"

interface Props {
    phone: string
    onVerify: (otp: string) => void
    onResend?: () => Promise<void> | void
    onSwitchLogin?: () => void
    error?: string
    onClearError?: () => void
    resendLoading?: boolean
    title?: string
    hideFooter?: boolean
}

export default function RegisterOtpStep(props: Props) {
    const {
        phone,
        onVerify,
        onResend,
        onSwitchLogin,
        error,
        resendLoading = false,
        onClearError,
        title = "Đăng ký",
        hideFooter = false
    } = props;

    const [otp, setOtp] = useState("")
    const [timeLeft, setTimeLeft] = useState(90)
    const [focus, setFocus] = useState(true)

    useEffect(() => {
        if (timeLeft <= 0)
            return

        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1)
        }, 1000)
        return () => clearInterval(timer)
    }, [timeLeft])

    const handleResend = () => {
        setTimeLeft(90)
        setOtp("")
        setFocus(false)
        setTimeout(() => setFocus(true), 0) 
        onResend?.()
    }

    const handleChangeOtp = (value: string) => {
        setOtp(value);
        onClearError?.();
    }


    const handleSubmit = () => {
        const cleanOtp = otp.replace(/\s/g, "")
        if (cleanOtp.length !== 4)
            return
        onVerify(cleanOtp)
    }

    return (
        <div className="flex flex-col items-center gap-4">
            <h2 className="text-center text-lg font-bold leading-7 text-[#0A0A0A] pb-[6px]">
                {title}
            </h2>
            <div className="flex flex-col items-center gap-4 w-full">
                <div>
                    <p className="text-center text-sm font-normal leading-5 text-[#737373]">
                        Mã xác thực đã được gửi đến số điện thoại
                    </p>
                    <p className="text-center text-sm font-bold leading-5 text-[#737373]">
                        {formatVnPhoneToE164(phone)}
                    </p>
                    <p className="text-center text-sm leading-5 text-[#737373]">
                        Vui lòng kiểm tra tin nhắn và nhập mã xác thực vào đây
                    </p>
                </div>

                <OTPInput value={otp} onChange={handleChangeOtp} onComplete={handleSubmit} error={!!error} focus={focus}/>
                {error && (
                    <p className="text-sm text-red-500 text-center">{error}</p>
                )}
                <p className="text-sm font-normal leading-5 text-[#0A0A0A]">
                    Không nhận được mã?{' '}
                    {timeLeft > 0 ? (
                        <>
                            <span className="font-medium text-[#EB5E25]">Gửi lại mã</span>
                            <span className="font-normal text-[#737373]">
                                {` (${formatCountdown(timeLeft)}) `}
                            </span>
                        </>
                    ) : (
                        <button
                            type="button"
                            onClick={handleResend}
                            disabled={resendLoading}
                            className="font-bold text-[#EB5E25] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {resendLoading ? "Đang gửi..." : "Gửi lại mã"}
                        </button>
                    )}
                </p>
                <Button
                    onClick={handleSubmit}
                    disabled={otp.replace(/\s/g, "").length < 4}
                    className="w-full h-11 rounded-[8px] bg-[#EB5E25] hover:bg-[#EB5E25] hover:opacity-85 text-[#FAFAFA] text-sm font-medium cursor-pointer"
                >
                    Tiếp Tục
                </Button>

                {!hideFooter && (
                    <>
                        <p className="text-center text-sm ">
                            Đã có tài khoản?{" "}
                            <span
                                className="text-[#EB5E25] font-medium cursor-pointer"
                                onClick={onSwitchLogin}
                            >
                                Đăng nhập
                            </span>
                        </p>
                    </>
                )}
            </div>

            {!hideFooter && (
                <p className="text-center text-xs text-[#737373]">
                    Bằng việc đăng kí, bạn đã đồng ý với Mebifarm về{" "}
                    <a href="/privacy" target="_blank" className="text-[#3B82F6]">
                        Điều khoản dịch vụ
                    </a>{" "}
                    &{" "}
                    <a href="/privacy" target="_blank" className="text-[#3B82F6]">
                        Chính sách bảo mật
                    </a>
                </p>
            )}

        </div>
    )
}