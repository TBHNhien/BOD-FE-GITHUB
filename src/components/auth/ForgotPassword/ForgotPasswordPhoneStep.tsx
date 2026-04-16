import { appImages } from '@/constants/appInfo'
import { zodResolver } from '@hookform/resolvers/zod'
import Image from 'next/image'
import { useEffect, useState } from 'react'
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

import { showCustomToast } from '@/components/toast/CustomToast'
import { PhoneForgotPasswordFormData, phoneForgotPasswordSchema } from './schema'

interface Props {
  onSubmit: (phone: string) => Promise<void>
  onSwitchLogin: () => void
  loading: boolean
  error?: string
  onClearError?: () => void
}

export default function ForgotPasswordPhoneStep(props: Props) {
  const { onSubmit, onSwitchLogin, loading, error, onClearError } = props
  const [msgError, setMsgError] = useState('')

  const form = useForm<PhoneForgotPasswordFormData>({
    resolver: zodResolver(phoneForgotPasswordSchema),
    defaultValues: {
      phone: '',
    },
  })

  useEffect(() => {
    form.setFocus("phone");
  }, [form]);


  const handleSubmit = async (data: PhoneForgotPasswordFormData) => {
    try {
      setMsgError('')
      await onSubmit(data.phone)
    } catch (err: any) {
      showCustomToast({ message: err, type: 'error' })
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-center text-lg font-bold leading-7">
        Khôi phục mật khẩu
      </h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-0">
          <div className="flex flex-col gap-4">
            <FormField
              control={form.control}
              name="phone"
              render={({ field, fieldState }) => (
                <FormItem>
                  <label className="block h-[14px] text-sm font-medium leading-[14px]">
                    Số điện thoại<span className="text-[#DC2626]">*</span>
                  </label>

                  <FormControl>
                    <div className="relative">
                      <div className="absolute left-3 top-3.5 z-10 h-4 w-4">
                        <Image
                          src={appImages.iconPhoneLogin}
                          alt="icon-phone"
                          className="h-4 w-4"
                        />
                      </div>

                      <Input
                        {...field}
                        placeholder="Nhập số điện thoại"
                        maxLength={10}
                        inputMode="numeric"
                        onChange={(e) => {
                            field.onChange(e.target.value.replace(/\D/g, ''))
                            onClearError?.()
                          }
                        }
                        className={`h-10 rounded-[8px] border-[#E5E5E5] pl-9 text-[#0A0A0A] placeholder:text-[#737373] focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25] 
                                ${fieldState.error || error? 'border-[#DC2626]' : ''}
                                `}
                      />
                    </div>
                  </FormControl>
                  {
                    error ? (
                      <p className="text-sm text-[#DC2626] leading-5 font-normal">Có lỗi vui lòng thử lại sau!</p>
                    ) : (
                      <FormMessage className="font-normal leading-5 text-[#DC2626]" />
                    )
                  }
                </FormItem>
              )}
            />
            <div className="flex flex-col gap-4">
              <Button
                type="submit"
                disabled={!form.formState.isValid}
                loading={loading}
                className="h-8 w-full cursor-pointer bg-[#EB5E25] font-nunito text-sm font-medium text-[#FAFAFA] hover:bg-[#EB5E25] hover:opacity-85 md:h-10"
              >
                Tiếp tục
              </Button>
              <p
                className="cursor-pointer text-center font-nunito text-sm font-medium leading-5 text-[#EB5E25] hover:opacity-85"
                onClick={onSwitchLogin}
              >
                Quay lại đăng nhập
              </p>
            </div>
          </div>
        </form>
      </Form>
    </div>
  )
}
