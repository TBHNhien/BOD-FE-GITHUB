'use client'

import { useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useIsMobile } from '@/hook/useIsMobile'
import { LoginFormValues, loginSchema } from '@/views/Login/types'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Lock, Phone, XCircle } from 'lucide-react'
import { signIn } from 'next-auth/react'
import { FieldErrors, useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'

import { Alert, AlertDescription } from '../ui/alert'
import { Separator } from '../ui/separator'

interface LoginModalProps {
  onClose: () => void
  onSwitchToRegister?: () => void
}

export default function LoginModal({
  onClose,
  onSwitchToRegister,
}: LoginModalProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [generalError, setGeneralError] = useState('')
  const [hasFormatError, setHasFormatError] = useState(false)
  const isMobile = useIsMobile()
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phoneNumber: '',
      password: '',
    },
  })

  const REQUIRED_MESSAGES = [
    'Vui lòng nhập số điện thoại.',
    'Vui lòng nhập mật khẩu.',
  ]

  const isRequiredError = (fieldName: keyof LoginFormValues) => {
    const error = form.formState.errors[fieldName]
    if (!error) return false
    return REQUIRED_MESSAGES.includes(error.message ?? '')
  }

  const handleValidationErrors = (errors: FieldErrors<LoginFormValues>) => {
    const phoneMsg = errors.phoneNumber?.message
    const passwordMsg = errors.password?.message

    const hasError =
      (phoneMsg && !REQUIRED_MESSAGES.includes(phoneMsg)) ||
      (passwordMsg && !REQUIRED_MESSAGES.includes(passwordMsg))

    if (hasError) {
      setGeneralError(
        'Số điện thoại hoặc mật khẩu không hợp lệ. Vui lòng nhập lại.'
      )
      setHasFormatError(true)
    } else {
      setGeneralError('')
      setHasFormatError(false)
    }
  }

  const handleSubmit = async (values: LoginFormValues) => {
    setGeneralError('')
    setHasFormatError(false)
    console.log(values)
    try {
      // const result = await signIn('credentials', {
      //   phoneNumber: values.phoneNumber,
      //   password: values.password,
      //   redirect: false,
      // })
      // if (result?.error) {
      //   setGeneralError(
      //     'Đăng nhập thất bại. Vui lòng nhập lại.'
      //   )
      //   setHasFormatError(true)
      // } else if (result?.ok) {
      //   const session = await getSession()
      //   if (session) {
      //     setTokenAuth({
      //       access: session.accessToken,
      //       refresh: session.refreshToken,
      //     })
      //   }
      //   onClose()
      // }
    } catch (error) {
      setGeneralError('Đăng nhập thất bại. Vui lòng nhập lại.')
      setHasFormatError(true)
    }
  }

  return (
    <Dialog open={true} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent
        className={
          isMobile
            ? 'max-h-[90dvh] w-[calc(100vw-16px)] max-w-[calc(100vw-16px)] overflow-y-auto rounded-xl border-0 p-0 [&>button]:right-2 [&>button]:top-2'
            : 'w-[calc(100vw-24px)] max-w-md rounded-lg border-0 p-0 [&>button]:right-3 [&>button]:top-3'
        }
      >
        <div className="flex flex-col gap-4 px-6 py-6">
          <div className="flex flex-col items-center">
            <Image
              src={appImages.logoMebiFarm}
              alt="Mebi Farm"
              width={64}
              height={64}
            />
          </div>

          <Separator className="border-t text-[#E5E5E5]" />

          <div className="flex flex-col gap-4">
            <h2 className="line-height-7 text-center text-lg font-semibold">
              Đăng nhập
            </h2>

            <Form {...form}>
              <form
                className="space-y-4"
                onSubmit={form.handleSubmit(
                  handleSubmit,
                  handleValidationErrors
                )}
              >
                {generalError && (
                  <Alert className="border-[#E5E5E5] bg-white px-4 py-3 shadow-sm">
                    <XCircle className="h-4 w-4  !text-[#DC2626]" />
                    <AlertDescription className="text-[#DC2626]">
                      {generalError}
                    </AlertDescription>
                  </Alert>
                )}
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel
                        required
                        className="text-sm font-medium text-gray-800"
                      >
                        Số điện thoại
                      </FormLabel>
                      <FormControl>
                        <div className="relative flex-1">
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 transform">
                            <Phone className="h-4 w-4 text-[#737373]" />
                          </div>
                          <input
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            placeholder="Nhập số điện thoại"
                            className={`flex h-10 w-full rounded-md border border-input bg-white px-3 py-1 pl-10 text-sm shadow-sm ring-offset-background placeholder:text-[#737373] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:bg-gray-ed disabled:opacity-50 ${
                              form.formState.errors.phoneNumber
                                ? '!border-[#DC2626] focus-visible:!ring-[#FDDDC9]'
                                : 'focus-visible:ring-[#EB5E25]'
                            }`}
                            {...field}
                            onChange={(e) => {
                              const onlyNums = e.target.value.replace(
                                /[^0-9]/g,
                                ''
                              )
                              field.onChange(onlyNums)
                              setGeneralError('')
                              setHasFormatError(false)
                            }}
                          />
                        </div>
                      </FormControl>
                      {isRequiredError('phoneNumber') && <FormMessage />}
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center justify-between">
                        <FormLabel
                          required
                          className="text-sm font-medium text-gray-800"
                        >
                          Mật khẩu
                        </FormLabel>
                        <button
                          type="button"
                          className="text-sm text-[#3B82F6] hover:underline"
                        >
                          Quên mật khẩu?
                        </button>
                      </div>
                      <FormControl>
                        <div className="relative flex-1">
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 transform">
                            <Lock className="h-4 w-4 text-[#737373]" />
                          </div>
                          <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Nhập mật khẩu"
                            maxLength={16}
                            className={`flex h-10 w-full rounded-md border border-input bg-white px-4 py-2 pl-10 pr-10 text-sm shadow-sm ring-offset-background placeholder:text-[#737373] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:bg-gray-ed disabled:opacity-50 ${
                              form.formState.errors.password
                                ? '!border-[#DC2626] focus-visible:!ring-[#FDDDC9]'
                                : 'focus-visible:ring-[#EB5E25]'
                            }`}
                            {...field}
                            onChange={(e) => {
                              const filtered = e.target.value.replace(
                                /[^\x20-\x7E]/g,
                                ''
                              )
                              field.onChange(filtered)
                              setGeneralError('')
                              setHasFormatError(false)
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 transform text-[#737373]"
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </FormControl>
                      {isRequiredError('password') && <FormMessage />}
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="mt-2 h-10 w-full bg-[#EB5E25] text-[#FAFAFA] hover:bg-[#D94618]"
                >
                  Đăng nhập
                </Button>
              </form>
            </Form>

            <p className="text-center text-sm text-[#0A0A0A]">
              Chưa có tài khoản?{' '}
              <button
                type="button"
                onClick={onSwitchToRegister}
                className="text-[#EB5E25] hover:underline"
              >
                Đăng ký ngay
              </button>
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
