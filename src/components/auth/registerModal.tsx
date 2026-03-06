'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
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
    RegisterModalProps,
    OtpFormValues,
    RegisterByOtpPayload,
} from '@/views/Register/types'
import {
    PhoneForm as PhoneFormType,
    PasswordForm as PasswordFormType,
    phoneSchema,
    otpSchema as otpFormSchema,
    passwordSchema,
} from '@/views/Register/schemas'
import { Separator } from '@/components/ui/separator'
import { useIsMobile } from '@/hook/useIsMobile'
import { sendOtpApi, verifyOtpApi, register } from '@/views/Register/service/register.service'

export default function RegisterModal({
    onClose,
    onSwitchToLogin,
}: RegisterModalProps) {
    const [step, setStep] = useState<Step>('phone')
    const [currentPhone, setCurrentPhone] = useState<string>('')
    const [otp, setOtp] = useState<string[]>(['', '', '', ''])
    const [otpError, setOtpError] = useState('')
    const [verificationToken, setVerificationToken] = useState<string>('')
    const [countdown, setCountdown] = useState(59)
    const [showPassword, setShowPassword] = useState(false)
    const [showRePassword, setShowRePassword] = useState(false)
    const isMobile = useIsMobile()
    const otpRefs = useRef<Array<HTMLInputElement | null>>([])

    const phoneForm = useForm<PhoneFormType>({
        resolver: zodResolver(phoneSchema),
        mode: 'onTouched',
        defaultValues: { phone: '' },
    })

    const otpForm = useForm<OtpFormValues>({
        resolver: zodResolver(otpFormSchema.pick({ otpCode: true })),
        defaultValues: { otpCode: '' },
        mode: 'onTouched',
    })

    const passwordForm = useForm<PasswordFormType>({
        resolver: zodResolver(passwordSchema),
        mode: 'onTouched',
        defaultValues: { email: '', password: '', confirmPassword: '' },
    })

    const password = passwordForm.watch('password') || ''
    const rules = useMemo(
        () => ({
            min6: password.length >= 7,
            upper: /[A-Z]/.test(password),
            special: /[^A-Za-z0-9]/.test(password),
        }),
        [password]
    )

    useEffect(() => {
        if (step !== 'otp' || countdown <= 0) return
        const timer = setInterval(() => setCountdown((s) => s - 1), 1000)
        return () => clearInterval(timer)
    }, [step, countdown])

    useEffect(() => {
        otpForm.setValue('otpCode', otp.join(''), { shouldDirty: true })
    }, [otp, otpForm])

    const resetAll = useCallback(() => {
        setStep('phone')
        setCurrentPhone('')
        setOtp(['', '', '', ''])
        setVerificationToken('')
        setOtpError('')
        setCountdown(59)
        setShowPassword(false)
        setShowRePassword(false)
        phoneForm.reset()
        otpForm.reset()
        passwordForm.reset()
    }, [phoneForm, otpForm, passwordForm])

    const handleClose = useCallback(() => {
        resetAll()
        onClose()
    }, [onClose, resetAll])

    const submitPhone = useCallback(async (values: PhoneFormType) => {
        try {
            setOtpError('')
            // await sendOtpApi({ phoneNumber: values.phone, purpose: 'Register' })
            setCurrentPhone(values.phone)
            setOtp(['', '', '', ''])
            setCountdown(59)
            setStep('otp')
            setTimeout(() => otpRefs.current[0]?.focus(), 0)
        } catch (error: any) {
            const message = error?.response?.data?.message
            setOtpError(message || 'Không thể gửi mã OTP. Vui lòng thử lại.')
        }
    }, [])

    const handleOtpChange = useCallback((index: number, value: string) => {
        const digit = value.replace(/\D/g, '').slice(-1)
        setOtp((prev) => {
            if (prev[index] === digit) return prev
            const next = [...prev]
            next[index] = digit
            return next
        })
        setOtpError('')
        if (digit && index < 3) otpRefs.current[index + 1]?.focus()
    }, [])

    const handleOtpKeyDown = useCallback(
        (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Backspace' && !otp[index] && index > 0) {
                otpRefs.current[index - 1]?.focus()
            }
        },
        [otp]
    )

    const handleOtpPaste = useCallback((e: React.ClipboardEvent<HTMLInputElement>) => {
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
    }, [])

    const resendOtp = useCallback(async () => {
        if (countdown > 0) return

        try {
            await sendOtpApi({ phoneNumber: currentPhone, purpose: 'Register' })
            setCountdown(59)
            setOtp(['', '', '', ''])
            setOtpError('')
            setTimeout(() => otpRefs.current[0]?.focus(), 0)
        } catch (error: any) {
            const message = error?.response?.data?.message
            setOtpError(message || 'Không thể gửi lại mã OTP. Vui lòng thử lại.')
        }
    }, [countdown, currentPhone])

    const submitOtp = useCallback(async () => {
        const payload = {
            otpCode: otp.join('').trim(),
            phoneNumber: currentPhone.trim(),
        }

        setOtpError('')

        const parsed = otpFormSchema.safeParse(payload)
        if (!parsed.success) {
            const firstError = parsed.error.issues[0]?.message
            setOtpError(firstError || 'Mã xác thực OTP đã hết hạn hoặc không hợp lệ')
            if (!payload.phoneNumber) setStep('phone')
            return
        }

        try {
            const res = await verifyOtpApi({
                phoneNumber: parsed.data.phoneNumber,
                otpCode: parsed.data.otpCode,
                purpose: 'Register',
            })

            const token = res?.data?.verificationToken
            if (!token) {
                setOtpError('Mã xác thực OTP đã hết hạn hoặc không hợp lệ')
                return
            }

            setVerificationToken(token)
            setStep('password')
        } catch (error: any) {
            const message = error?.response?.data?.message
            setOtpError(message || 'Mã xác thực OTP đã hết hạn hoặc không hợp lệ')
        }
    }, [otp, currentPhone])

    const submitPassword = useCallback(
        async (data: PasswordFormType) => {
            const payload: RegisterByOtpPayload = {
                phoneNumber: currentPhone,
                verificationToken,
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
        },
        [currentPhone, verificationToken, handleClose]
    )

    return (
        <Dialog open={true} onOpenChange={(v) => !v && handleClose()}>
            <DialogContent
                className={
                    isMobile
                        ? 'w-[calc(100vw-16px)] max-w-[calc(100vw-16px)] rounded-xl p-0 border-0 max-h-[90dvh] overflow-y-auto [&>button]:right-2 [&>button]:top-2'
                        : 'w-[calc(100vw-24px)] max-w-md rounded-lg p-0 border-0 [&>button]:right-3 [&>button]:top-3'
                }
            >
                <div className="flex flex-col gap-2 overflow-x-hidden px-6 py-6 sm:px-6 sm:py-6">
                    <div className="relative flex justify-center">
                        <Image src={appImages.logoMebiFarm} alt="MebiFarm" width={68} height={68} />
                    </div>

                    <Separator className="border-t text-[#E5E5E5]" />

                    <div className="flex flex-col gap-4">
                        <h2 className="text-center text-2xl font-semibold sm:text-3xl">Đăng ký</h2>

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
                                    phoneValue={currentPhone}
                                    otp={otp}
                                    otpError={otpError}
                                    countdown={countdown}
                                    otpRefs={otpRefs}
                                    onOtpChange={handleOtpChange}
                                    onOtpKeyDown={handleOtpKeyDown}
                                    onOtpPaste={handleOtpPaste}
                                    onResend={resendOtp}
                                    onSubmit={otpForm.handleSubmit(submitOtp)}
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

                        <div className="flex flex-col gap-2">
                            <p className="pb-2 text-center text-sm sm:pb-4 sm:text-base">
                                Đã có tài khoản?{' '}
                                <button
                                    type="button"
                                    className="font-medium text-[#EB5E25]"
                                    onClick={onSwitchToLogin}
                                >
                                    Đăng nhập
                                </button>
                            </p>

                            <p className="text-center text-xs text-[#64748B] sm:text-sm">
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
