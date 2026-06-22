'use client'

import authenticationapi from '@/actions/auth'
import PasswordRules from '@/components/input/PasswordRules'
import { showCustomToast } from '@/components/toast/CustomToast'
import { getErrorMessage } from '@/lib/helper'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { appImages } from '@/constants/appInfo'
import { closeAuthModal } from '@/redux/store/slices/auth/authModal.reducer'
import { AppDispatch } from '@/redux/store/store'
import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'framer-motion'
import { Eye, EyeOff } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { ChangePasswordFormData, changePasswordSchema } from './schema'

interface Props {
  isOpen: boolean
  onSwitchForgotPassword: () => void
  onClose: () => void
}

export default function ChangePasswordModal({
  isOpen,
  onClose,
  onSwitchForgotPassword,
}: Props) {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch<AppDispatch>()

  const form = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  })
  const currentPassword = form.watch('currentPassword')
  const newPassword = form.watch('newPassword')
  const confirmPassword = form.watch('confirmPassword')

  useEffect(() => {
    if (!isOpen) {
      form.reset()
    } else {
      form.setFocus('currentPassword')
    }
  }, [isOpen, form])

  const handleSubmit = async (data: ChangePasswordFormData) => {
    setLoading(true)
    const payload = {
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
    }
    try {
      await authenticationapi.changePassword(payload)
      showCustomToast({
        message: 'Đổi mật khẩu thành công',
        type: 'success',
      })
      dispatch(closeAuthModal())
    } catch (error) {
      const message = getErrorMessage(error)
      showCustomToast({ 
        message: message,
        type: 'error',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="bg-black/40 fixed inset-0 z-[100] bg-[rgba(0,0,0,0.5)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative flex w-[90%]  flex-col gap-6 rounded-[10px] bg-white p-6 shadow-lg md:w-[450px]">
              <h2 className="text-start text-lg font-bold leading-7 text-[#0A0A0A]">
                Thay đổi mật khẩu
              </h2>
              <button
                className="absolute right-4 top-4 h-4 w-4 text-gray-600"
                onClick={onClose}
              >
                ✕
              </button>

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(handleSubmit)}
                  className="space-y-4"
                >
                  <FormField
                    control={form.control}
                    name="currentPassword"
                    render={({ field, fieldState }) => (
                      <FormItem>
                        <div className="flex justify-between items-center">
                          <label className="block h-[14px] text-sm font-medium leading-[14px]">
                            Mật khẩu hiện tại
                            <span className="text-red-500">*</span>
                          </label>
                          <span
                            className="cursor-pointer text-sm leading-[100%] text-[#EB5E25] hover:opacity-85"
                            onClick={onSwitchForgotPassword}
                          >
                            Quên mật khẩu?
                          </span>
                        </div>
                        <FormControl>
                          <div className="relative">
                            <div className="absolute left-3 top-3.5 z-10 h-4 w-4">
                              <Image
                                src={appImages.iconLock}
                                alt="icon-phone"
                              />
                            </div>
                            <Input
                              {...field}
                              maxLength={16}
                              type={showCurrentPassword ? 'text' : 'password'}
                              placeholder="Nhập mật khẩu hiện tại"
                              onChange={(e) => {
                                field.onChange(
                                  e.target.value.replace(
                                    /[\s\u00C0-\u024F\u1E00-\u1EFF]/g,
                                    ''
                                  )
                                )
                              }}
                              className="h-10 rounded-[8px] border-[#E5E5E5] pl-9 pr-9 pt-3 focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25]"
                            />

                            <button
                              type="button"
                              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                              className="absolute right-3 top-3"
                            >
                              {showCurrentPassword ? (
                                <Eye size={16} className="text-[#737373]" />
                              ) : (
                                <EyeOff size={16} className="text-[#737373]" />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="newPassword"
                    render={({ field, fieldState }) => (
                      <FormItem>
                        <label className="block h-[14px] text-sm font-medium leading-[14px]">
                          Mật khẩu mới<span className="text-red-500">*</span>
                        </label>
                        <FormControl>
                          <div className="relative">
                            <div className="absolute left-3 top-3.5 z-10 h-4 w-4">
                              <Image
                                src={appImages.iconLock}
                                alt="icon-phone"
                              />
                            </div>
                            <Input
                              {...field}
                              maxLength={16}
                              type={showNewPassword ? 'text' : 'password'}
                              placeholder="Nhập mật khẩu mới"
                              onChange={(e) => {
                                field.onChange(
                                  e.target.value.replace(
                                    /[\s\u00C0-\u024F\u1E00-\u1EFF]/g,
                                    ''
                                  )
                                )
                              }}
                              className="h-10 rounded-[8px] border-[#E5E5E5] pl-9 pr-9 pt-3 focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25]"
                            />

                            <button
                              type="button"
                              onClick={() => setShowNewPassword(!showNewPassword)}
                              className="absolute right-3 top-3"
                            >
                              {showNewPassword ? (
                                <Eye size={16} className="text-[#737373]" />
                              ) : (
                                <EyeOff size={16} className="text-[#737373]" />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <PasswordRules password={form.watch('newPassword') || ''} />
                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field, fieldState }) => (
                      <FormItem>
                        <label className="block h-[14px] text-sm font-medium leading-[14px]">
                          Nhập lại mật khẩu mới
                          <span className="text-red-500">*</span>
                        </label>
                        <FormControl>
                          <div className="relative">
                            <div className="absolute left-3 top-3.5 z-10 h-4 w-4">
                              <Image
                                src={appImages.iconLock}
                                alt="icon-phone"
                              />
                            </div>
                            <Input
                              {...field}
                              maxLength={16}
                              type={showConfirmPassword ? 'text' : 'password'}
                              placeholder="Nhập lại mật khẩu mới"
                              onChange={(e) => {
                                field.onChange(
                                  e.target.value.replace(
                                    /[\s\u00C0-\u024F\u1E00-\u1EFF]/g,
                                    ''
                                  )
                                )
                              }}
                              className="h-10 rounded-[8px] border-[#E5E5E5] pl-9 pr-9 pt-3 focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25]"
                            />

                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-3"
                            >
                              {showConfirmPassword ? (
                                <Eye size={16} className="text-[#737373]" />
                              ) : (
                                <EyeOff size={16} className="text-[#737373]" />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex justify-end gap-2">
                    <Button
                      onClick={onClose}
                      disabled={loading}
                      className="h-9 rounded-md border border-[#EB5E25] bg-transparent text-[#EB5E25] hover:bg-transparent"
                    >
                      Huỷ
                    </Button>
                    <Button
                      type="submit"
                      disabled={
                        !currentPassword || !newPassword || !confirmPassword || loading
                      }
                      className="h-9 rounded-md bg-[#EB5E25] text-white hover:bg-[#EB5E25]"
                    >
                      {loading ? 'Đang xử lý...' : 'Đổi mật khẩu'}
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
