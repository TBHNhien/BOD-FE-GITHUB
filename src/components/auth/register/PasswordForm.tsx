'use client'

import { Eye, EyeOff, Lock, Mail, Phone } from 'lucide-react'
import { Control } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import type { PasswordForm as PasswordFormType } from '@/views/Register/types'

interface PasswordFormProps {
  control: Control<PasswordFormType>
  showPassword: boolean
  showRePassword: boolean
  setShowPassword: React.Dispatch<React.SetStateAction<boolean>>
  setShowRePassword: React.Dispatch<React.SetStateAction<boolean>>
  rules: { min6: boolean; upper: boolean; special: boolean }
  onSubmit: (e?: React.BaseSyntheticEvent) => void
}

export default function PasswordForm({
  control,
  showPassword,
  showRePassword,
  setShowPassword,
  setShowRePassword,
  rules,
  onSubmit,
}: PasswordFormProps) {
  return (
    <form className="space-y-3" onSubmit={onSubmit}>
      <FormField
        control={control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 transform">
                  <Mail className="h-4 w-4 text-[#737373]" />
                </div>
                <input
                  placeholder="Nhập email"
                  {...field}
                  onChange={(e) => {
                    const filtered = e.target.value.replace(
                      /[^\x20-\x7E]/g,
                      ''
                    )
                    field.onChange(filtered)
                  }}
                  className={`flex h-10 w-full rounded-md border border-input bg-background px-4 py-2 pl-10 text-sm shadow-md ring-offset-background placeholder:text-[#737373] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:bg-gray-ed disabled:opacity-50 ${control._formState.errors?.email
                    ? '!border-[#DC2626] focus-visible:!ring-[#FDDDC9]'
                    : 'focus-visible:ring-[#EB5E25]'
                    }`}
                />
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="password"
        render={({ field }) => (
          <FormItem>
            <FormLabel required>Mật khẩu</FormLabel>
            <FormControl>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 transform">
                  <Lock className="h-4 w-4 text-[#737373]" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Nhập mật khẩu"
                  className={`flex h-10 w-full rounded-md border border-input bg-background px-4 py-2 pl-10 text-sm shadow-md ring-offset-background placeholder:text-[#737373] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:bg-gray-ed disabled:opacity-50 ${control._formState.errors?.password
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
                  }}
                  minLength={7}
                  maxLength={16}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="confirmPassword"
        render={({ field }) => (
          <FormItem>
            <FormLabel required>Nhập lại mật khẩu</FormLabel>
            <FormControl>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 transform">
                  <Lock className="h-4 w-4 text-[#737373]" />
                </div>
                <input
                  type={showRePassword ? 'text' : 'password'}
                  placeholder="Nhập lại mật khẩu"
                  className={`flex h-10 w-full rounded-md border border-input bg-background px-4 py-2 pl-10 text-sm shadow-md ring-offset-background placeholder:text-[#737373] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:bg-gray-ed disabled:opacity-50 ${control._formState.errors?.confirmPassword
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
                  }}
                  minLength={7}
                  maxLength={16}

                />
                <button
                  type="button"
                  onClick={() => setShowRePassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showRePassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />



      <div className="flex flex-col gap-4 pt-1">
        <div className="rounded-lg border bg-gray-50 p-3 text-sm space-y-1">
          <p className={rules.min6 ? 'text-green-600' : 'text-gray-500'}>✓ Nhiều hơn 6 ký tự</p>
          <p className={rules.upper ? 'text-green-600' : 'text-gray-500'}>✓ Ít nhất 1 ký tự viết hoa</p>
          <p className={rules.special ? 'text-green-600' : 'text-gray-500'}>✓ Ít nhất 1 ký tự đặc biệt</p>
        </div>
        <Button type="submit" className="w-full bg-[#EB5E25] hover:bg-[#FE7B2A] text-white h-11 rounded-lg">
          Đăng ký
        </Button>
      </div>
    </form>
  )
}