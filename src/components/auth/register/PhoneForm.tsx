'use client'

import { Phone } from 'lucide-react'
import { Control } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import type { PhoneForm as PhoneFormType } from '@/views/Register/types'

interface PhoneFormProps {
    control: Control<PhoneFormType>
    onSubmit: (e?: React.BaseSyntheticEvent) => void
}

export default function PhoneForm({ control, onSubmit }: PhoneFormProps) {
    return (
        <form className="space-y-3 pb-0" onSubmit={onSubmit}>
            <FormField
                control={control}
                name="phone"
                render={({ field }) => (
                    <FormItem className="space-y-1 pb-2">
                        <FormLabel required className="text-sm font-medium">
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
                                    placeholder="Nhập số điện thoại"
                                    className={`flex h-10 w-full rounded-md border border-input bg-background px-4 py-2 pl-10 text-sm shadow-md ring-offset-background placeholder:text-[#737373] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:bg-gray-ed disabled:opacity-50 ${control._formState.errors?.phone
                                        ? '!border-[#EB5E25] focus-visible:!ring-[#FDDDC9]'
                                        : 'focus-visible:ring-[#EB5E25]'
                                        }`}
                                    {...field}
                                    onChange={(e) => {
                                        const onlyNums = e.target.value.replace(
                                            /[^0-9]/g,
                                            ''
                                        )
                                        field.onChange(onlyNums)
                                    }}
                                    maxLength={10}
                                />
                            </div>
                        </FormControl>
                        <FormMessage className="text-sm text-[#EB5E25]" />
                    </FormItem>
                )}
            />

            <Button
                type="submit"
                className="w-full h-11 rounded-lg bg-[#EB5E25] text-white hover:bg-[#FE7B2A]"
            >
                Gửi mã xác thực
            </Button>
        </form>
    )
}