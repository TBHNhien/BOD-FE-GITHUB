'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { appImages } from '@/constants/appInfo'
import { Dialog, DialogContent } from '../ui/dialog'
import { Form } from '@/components/ui/form'

import PhoneForm from '@/components/auth/register/PhoneForm'
import OtpForm from '@/components/auth/register/OtpForm'
import PasswordForm from '@/components/auth/register/PasswordForm'
import {
    Step,
    PhoneForm as PhoneFormType,
    PasswordForm as PasswordFormType,
    phoneSchema,
    passwordSchema,
    RegisterModalProps,
    OtpFormValues,
    RegisterByOtpPayload,
} from '@/views/Register/types'
import { Separator } from '@/components/ui/separator'
import { useIsMobile } from '@/hook/useIsMobile'
import { verifyOtpApi, register } from '@/views/Register/service/register.service'



const MOCK_PHONE = '0889948313'
const MOCK_OTP = ['1', '2', '3', '4']

export default function RegisterModal({
    open,
    onClose,
    onSwitchToLogin,
}: RegisterModalProps) {
    const [step, setStep] = useState<Step>('phone')
    const [phoneValue, setPhoneValue] = useState(MOCK_PHONE)
    const [otp, setOtp] = useState(MOCK_OTP)
    const [verificationToken, setVerificationToken] = useState<string>('')
    const [otpError, setOtpError] = useState('')
    const [countdown, setCountdown] = useState(59)
    const [showPassword, setShowPassword] = useState(false)
    const [showRePassword, setShowRePassword] = useState(false)
    const isMobile = useIsMobile()

    const otpRefs = useRef<Array<HTMLInputElement | null>>([])

    const phoneForm = useForm<PhoneFormType>({
        resolver: zodResolver(phoneSchema),
        mode: 'onTouched',
        defaultValues: { phone: MOCK_PHONE },
    })

    const passwordForm = useForm<PasswordFormType>({
        resolver: zodResolver(passwordSchema),
        mode: 'onTouched',
        defaultValues: { email: '', password: '', confirmPassword: '' },
    })

    const otpForm = useForm<OtpFormValues>({
        defaultValues: { otpCode: '' },
        mode: 'onTouched',
    })

    const password = passwordForm.watch('password') || ''
    const rules = useMemo(
        () => ({
            min6: password.length >= 6,
            upper: /[A-Z]/.test(password),
            special: /[^A-Za-z0-9]/.test(password),
        }),
        [password]
    )

    useEffect(() => {
        if (!open || step !== 'otp' || countdown <= 0) return
        const timer = setInterval(() => setCountdown((s) => s - 1), 1000)
        return () => clearInterval(timer)
    }, [open, step, countdown])

    const resetAll = () => {
        setStep('phone')
        setPhoneValue('')
        setOtp(['', '', '', ''])
        setOtpError('')
        setCountdown(59)
        setShowPassword(false)
        setShowRePassword(false)
        phoneForm.reset()
        passwordForm.reset()
        otpForm.reset()
    }

    const handleClose = () => {
        resetAll()
        onClose()
    }

    const submitPhone = (data: PhoneFormType) => {
        setPhoneValue(data.phone)
        setStep('otp')
        setOtp(['', '', '', ''])
        setOtpError('')
        setCountdown(59)
        setTimeout(() => otpRefs.current[0]?.focus(), 0)

    }

    const handleOtpChange = (index: number, value: string) => {
        const digit = value.replace(/\D/g, '').slice(-1)
        const next = [...otp]
        next[index] = digit
        setOtp(next)
        setOtpError('')
        if (digit && index < 3) otpRefs.current[index + 1]?.focus()
    }

    const handleOtpKeyDown = (
        index: number,
        e: React.KeyboardEvent<HTMLInputElement>
    ) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpRefs.current[index - 1]?.focus()
        }
    }

    const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault()
        const txt = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4)
        if (!txt) return

        const arr = txt.split('')
        const next = ['', '', '', '']
        arr.forEach((ch, i) => {
            next[i] = ch
        })
        setOtp(next)

        const focusIdx = Math.min(arr.length, 3)
        otpRefs.current[focusIdx]?.focus()
    }

    {/* otp chuẩn khi có api thật để tạm nào có mở lên sài sau :V tạm thời e comment lại để tạm cho mockdata nha a*/ }
    // const submitOtp = async () => {
    //     const code = otp.join('')

    //     if (!code) {
    //       setOtpError('Vui lòng nhập mã OTP.')
    //       return
    //     }
    //     if (code.length < 4) {
    //       setOtpError('Mã xác thực không chính xác. Vui lòng nhập lại.')
    //       return
    //     }

    //     try {
    //       const res = await verifyOtpApi({
    //         phoneNumber: phoneValue,
    //         otpCode: code,
    //         purpose: 'Register',
    //       })

    //       setVerificationToken(res.data.verificationToken)  
    //       setOtpError('')
    //       setStep('password')
    //     } catch (error: any) {
    //       const message = error?.response?.data?.message

    //       if (message === 'OTP_EXPIRED') {
    //         setOtpError('Mã xác thực không còn hiệu lực. Vui lòng bấm Gửi lại mã.')
    //       } else {
    //         setOtpError('Mã xác thực không chính xác. Vui lòng nhập lại.')
    //       }
    //     }
    //   }

    // const resendOtp = async () => {
    //     if (countdown > 0) return

    //     try {
    //       await verifyOtpApi({ phoneNumber: phoneValue, otpCode: otp.join('') })
    //       setCountdown(59)
    //         setOtp(['', '', '', ''])
    //         setOtpError('')
    //         setTimeout(() => otpRefs.current[0]?.focus(), 0)
    //     } catch (error: any) {
    //         const message = error?.response?.data?.message
    //         setOtpError(message)
    //     }
    // }

    const submitOtp = () => {
        const code = otp.join('')
        if (code.length < 4) {
            setOtpError('Vui lòng nhập mã xác thực.')
            return
        }
        if (code !== '1234') {
            setOtpError('Mã xác thực không chính xác. Vui lòng nhập lại.')
            return
        }
        setOtpError('')
        setStep('password')
    }


    const resendOtp = () => {
        if (countdown > 0) return
        setCountdown(59)
        setOtp(MOCK_OTP)
        setOtpError('')
        setTimeout(() => otpRefs.current[0]?.focus(), 0)
    }

    const submitPassword = async (data: PasswordFormType) => {
        const payload: RegisterByOtpPayload = {
            phoneNumber: phoneValue,
            verificationToken: verificationToken,
            password: data.password,
            confirmPassword: data.confirmPassword,
            email: data.email || null,
        }

        try {
            await register(payload)
            handleClose()
        } catch (error: any) {
            const message = error?.response?.data?.message

            if (message === 'OTP_EXPIRED') {
                setOtpError('Mã xác thực không còn hiệu lực. Vui lòng bấm Gửi lại mã.')
                setStep('otp')
            } else if (message === 'OTP_INVALID') {
                setOtpError('Mã xác thực không chính xác. Vui lòng nhập lại.')
                setStep('otp')
            } else {
                setOtpError('Có lỗi xảy ra, vui lòng thử lại.')
                setStep('otp')
            }
        }
    }

    return (
        <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
            <DialogContent
                className={isMobile
                    ? 'w-[calc(100vw-16px)] max-w-[calc(100vw-16px)] rounded-xl p-0 border-0 max-h-[90dvh] overflow-y-auto [&>button]:right-2 [&>button]:top-2'
                    : 'w-[calc(100vw-24px)] max-w-md rounded-lg p-0 border-0 [&>button]:right-3 [&>button]:top-3'
                }
            >
                <div className="px-6 py-6 sm:px-6 sm:py-6 flex flex-col gap-2 overflow-x-hidden">
                    <div className="relative flex justify-center">
                        <Image src={appImages.logoMebiFarm} alt="MebiFarm" width={68} height={68} />
                    </div>

                    <Separator className="border-t text-[#E5E5E5]" />

                    <div className="flex flex-col gap-4">
                        <h2 className="text-center text-2xl sm:text-3xl font-semibold">Đăng ký</h2>

                        {step === 'phone' && (
                            <Form {...phoneForm}>
                                <PhoneForm
                                    control={phoneForm.control}
                                    onSubmit={phoneForm.handleSubmit(submitPhone)}
                                />
                            </Form>
                        )}

                        {step === 'otp' && (
                            <Form {...otpForm}>
                                <OtpForm
                                    control={otpForm.control}
                                    phoneValue={phoneValue}
                                    otp={otp}
                                    otpError={otpError}
                                    countdown={countdown}
                                    otpRefs={otpRefs}
                                    onOtpChange={handleOtpChange}
                                    onOtpKeyDown={handleOtpKeyDown}
                                    onOtpPaste={handleOtpPaste}
                                    onResend={resendOtp}
                                    onContinue={submitOtp}
                                />
                            </Form>
                        )}

                        {step === 'password' && (
                            <Form {...passwordForm}>
                                <PasswordForm
                                    control={passwordForm.control}
                                    showPassword={showPassword}
                                    showRePassword={showRePassword}
                                    setShowPassword={setShowPassword}
                                    setShowRePassword={setShowRePassword}
                                    rules={rules}
                                    onSubmit={passwordForm.handleSubmit(submitPassword)}
                                />
                            </Form>
                        )}

                        <div className="flex flex-col gap-2 ">
                            <p className="text-center pb-2 sm:pb-4 text-sm sm:text-base">
                                Đã có tài khoản?{' '}
                                <button
                                    type="button"
                                    className="text-[#EB5E25] font-medium"
                                    onClick={onSwitchToLogin}
                                >
                                    Đăng nhập
                                </button>
                            </p>

                            <p className="text-center text-xs sm:text-sm text-[#64748B]">
                                Bằng việc đăng kí, bạn đã đồng ý với Mebifarm về{' '}
                                <span className="text-blue-500">Điều khoản dịch vụ</span> &{' '}
                                <span className="text-blue-500">Chính sách bảo mật.</span>
                            </p>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}