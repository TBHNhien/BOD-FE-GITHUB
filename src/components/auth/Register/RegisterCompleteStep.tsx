"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage
} from "@/components/ui/form"

import { Input } from "@/components/ui/input"
import { registerSchema, RegisterFormData } from "./schema"
import PasswordRules from "@/components/input/PasswordRules"
import Image from "next/image"
import { appImages } from "@/constants/appInfo"
import { Eye, EyeOff } from "lucide-react"

interface Props {
    phone: string
    token: string
    error?: string
    onClearError?: () => void
    onSubmit: (data: any) => void
    onSwitchLogin: () => void
}

export default function RegisterCompleteStep({
    phone,
    token,
    error,
    onClearError,
    onSubmit,
    onSwitchLogin
}: Props) {

    const [showPassword, setShowPassword] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)

    const form = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            email: "",
            fullName: "",
            password: "",
            confirmPassword: ""
        }
    })

    useEffect(() => {
        form.setFocus("email");
    }, [form]);

    const handleSubmit = (data: RegisterFormData) => {
        const payload = {
            phone,
            token,
            fullName: data.fullName,
            email: data.email,
            password: data.password
        }
        onSubmit(payload)
    }

    return (
        <>
        <h2 className="text-center text-lg font-bold mb-6 leading-7">
            Đăng ký
        </h2>
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(handleSubmit)}
                className="space-y-4"
            >
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem className="">
                            <label className="block h-[14px] text-sm font-medium leading-[14px]">
                                Email<span className="text-red-500">*</span>
                            </label>
                            <FormControl>
                                <div className="relative">
                                    <div className="absolute left-3 top-3.5 h-4 w-4 z-10">
                                        <Image
                                            src={appImages.iconMailSignIn}
                                            alt="icon-phone"
                                        />
                                    </div>
                                    <Input
                                        {...field}
                                        placeholder="Nhập email"
                                        className="pl-9 pr-9 pt-3 h-10 border-[#E5E5E5] rounded-[8px] focus-visible:ring-[#EB5E25] focus-visible:border-[#EB5E25]"
                                    />
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                        <FormItem className="">
                            <label className="block h-[14px] text-sm font-medium leading-[14px]">
                                Họ và tên<span className="text-red-500">*</span>
                            </label>
                            <FormControl>
                                <div className="relative">
                                    <div className="absolute left-3 top-3.5 h-4 w-4 z-10">
                                        <Image
                                            src={appImages.iconMailSignIn}
                                            alt="icon-phone"
                                        />
                                    </div>
                                    <Input
                                        {...field}
                                        placeholder="Nhập họ và tên"
                                        className="pl-9 pr-9 pt-3 h-10 border-[#E5E5E5] rounded-[8px] focus-visible:ring-[#EB5E25] focus-visible:border-[#EB5E25]"
                                    />
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            <label className="block h-[14px] text-sm font-medium leading-[14px]">
                                Mật khẩu<span className="text-red-500">*</span>
                            </label>
                            <FormControl>
                                <div className="relative">
                                    <div className="absolute left-3 top-3.5 h-4 w-4 z-10">
                                        <Image
                                            src={appImages.iconLock}
                                            alt="icon-phone"
                                        />
                                    </div>
                                    <Input
                                        {...field}
                                        maxLength={16}
                                        onChange={(e) => {
                                            field.onChange(e.target.value.replace(/[^\x21-\x7E]/g, ''))
                                        }}
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Nhập mật khẩu"
                                        className="pl-9 pt-3 pr-9 h-10 border-[#E5E5E5] rounded-[8px] focus-visible:ring-[#EB5E25] focus-visible:border-[#EB5E25]"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        className="absolute right-3 top-3"
                                    >
                                        {showPassword ? (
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
                    name="confirmPassword"
                    render={({ field }) => (
                        <FormItem>
                            <label className="block h-[14px] text-sm font-medium leading-[14px]">
                                Nhập lại mật khẩu<span className="text-red-500">*</span>
                            </label>
                            <FormControl>
                                <div className="relative">
                                    <div className="absolute left-3 top-3.5 h-4 w-4 z-10">
                                        <Image
                                            src={appImages.iconLock}
                                            alt="icon-phone"
                                        />
                                    </div>
                                    <Input
                                        {...field}
                                        type={showConfirm ? "text" : "password"}
                                        placeholder="Nhập lại mật khẩu"
                                        className="pl-9 pt-3 pr-9 h-10 border-[#E5E5E5] rounded-[8px] focus-visible:ring-[#EB5E25] focus-visible:border-[#EB5E25]"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirm(!showConfirm)
                                        }
                                        className="absolute right-3 top-3"
                                    >
                                        {showConfirm ? (
                                            <Eye size={16} className="text-[#737373]"/>
                                        ) : (
                                            <EyeOff size={16} className="text-[#737373]"/>
                                        )}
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
                <PasswordRules password={form.watch("password") || ""} />
                <Button
                    type="submit"
                    className="w-full bg-[#EB5E25] hover:bg-[#EB5E25] text-white"
                >
                    Đăng ký
                </Button>
            </form>
        </Form>
        <p className="text-center text-sm text-[#0A0A0A] mt-4 leading-5">
            Đã có tài khoản?{" "}
            <span
                className="text-[#EB5E25] font-medium cursor-pointer hover:opacity-85"
                onClick={onSwitchLogin}
            >
                Đăng nhập
            </span>
        </p>

        <p className="mt-6 text-center text-xs text-[#737373] leading-4">
            Bằng việc đăng kí, bạn đã đồng ý với Mebifarm về{" "}
            <a
                href="/privacy"
                target="_blank"
                className="text-[#3B82F6]"
            >
                Điều khoản dịch vụ
            </a>{" "}
                &{" "}
            <a
                href="/privacy"
                target="_blank"
                className="text-[#3B82F6]"
            >
                Chính sách bảo mật
            </a>
        </p>
        </>
    )
}