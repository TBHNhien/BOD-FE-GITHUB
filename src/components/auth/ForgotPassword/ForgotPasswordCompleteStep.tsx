'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import PasswordRules from '@/components/input/PasswordRules'
import { ForgotPasswordFormData, forgotPasswordSchema } from './schema'


interface Props {
  phone: string
  token: string
  error?: string
  onClearError?: () => void
  onSubmit: (data: any) => void
}

export default function ForgotPasswordCompleteStep({
  phone,
  token,
  error,
  onClearError,
  onSubmit,
}: Props) {
  
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
    },
  })

  useEffect(() => {
      form.setFocus("newPassword");
  }, [form]);

  const handleSubmit = (data: ForgotPasswordFormData) => {
    const payload = {
      phone,
      token,
      newPassword: data.newPassword,
      confirmPassword: data.confirmPassword,
    }
    onSubmit(payload)
  }

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-center text-lg font-bold leading-7 text-[#0A0A0A]">
        Khôi phục mật khẩu
      </h2>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="newPassword"
            render={({ field, fieldState }) => (
              <FormItem>
                <label className="block h-[14px] text-sm font-medium leading-[14px]">
                  Mật khẩu<span className="text-red-500">*</span>
                </label>
                <FormControl>
                  <div className="relative">
                    <div className="absolute left-3 top-3.5 z-10 h-4 w-4">
                      <Image src={appImages.iconLock} alt="icon-phone" />
                    </div>
                    <Input
                      {...field}
                      maxLength={16}
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Nhập mật khẩu"
                      onChange={(e) => {
                        field.onChange(e.target.value.replace(/[\s\u00C0-\u024F\u1E00-\u1EFF]/g, ''))
                        onClearError?.()
                      }
                      }
                      className={`h-10 rounded-[8px] border-[#E5E5E5] pl-9 pr-9 pt-3 focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25]
                        ${fieldState.error || error? 'border-[#DC2626]' : ''}
                        `}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3"
                    >
                      {showPassword ? <Eye size={16} className='text-[#737373]' /> : <EyeOff size={16} className='text-[#737373]'/>}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field, fieldState }) => (
              <FormItem>
                <label className="block h-[14px] text-sm font-medium leading-[14px]">
                  Nhập lại mật khẩu<span className="text-red-500">*</span>
                </label>
                <FormControl>
                  <div className="relative">
                    <div className="absolute left-3 top-3.5 z-10 h-4 w-4">
                      <Image src={appImages.iconLock} alt="icon-phone" />
                    </div>
                    <Input
                      {...field}
                      maxLength={16}
                      type={showConfirm ? 'text' : 'password'}
                      placeholder="Nhập lại mật khẩu"
                      onChange={(e) => {
                        field.onChange(e.target.value.replace(/[\s\u00C0-\u024F\u1E00-\u1EFF]/g, ''))
                        onClearError?.()
                      }}
                      className={`h-10 rounded-[8px] border-[#E5E5E5] pl-9 pr-9 pt-3 focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25]
                        ${fieldState.error || error? 'border-[#DC2626]' : ''}
                        `}
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-3"
                    >
                      {showConfirm ? <Eye size={16} className='text-[#737373]' /> : <EyeOff size={16} className='text-[#737373]'/>}
                    </button>
                  </div>
                </FormControl>
                  {
                    error ? (
                      <p className="text-sm text-[#DC2626] leading-5 font-normal">{error}</p>
                    ) : (
                      <FormMessage className="font-normal leading-5 text-[#DC2626]" />
                    )
                  }
              </FormItem>
            )}
          />
          <PasswordRules password={form.watch('newPassword') || ''} />
          <Button
            type="submit"
            disabled={!form.formState.isValid}
            className="w-full bg-[#EB5E25] text-white hover:bg-[#EB5E25]"
          >
            Đổi mật khẩu
          </Button>
        </form>
      </Form>
    </div>
  )
}
