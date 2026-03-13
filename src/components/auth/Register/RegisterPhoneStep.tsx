"use client"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { appImages } from "@/constants/appInfo"
import { zodResolver } from "@hookform/resolvers/zod"
import Image from "next/image"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

const schema = z.object({
  phone: z
    .string()
    .min(8, "Số điện thoại không hợp lệ")
    .max(15, "Số điện thoại không hợp lệ")
    .regex(/^\d{8,15}$/, "Số điện thoại không hợp lệ"),
})

type FormData = z.infer<typeof schema>

interface Props {
  onSubmit: (phone: string) => void
  onSwitchLogin: () => void
  loading: boolean
}

export default function RegisterPhoneStep(props:Props) {
    const { onSubmit, onSwitchLogin, loading } = props;
    const [msgError, setMsgError] = useState("")

    const form = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            phone: "",
        },
    })

    useEffect(() => {
        form.setFocus("phone");
    }, [form]);

    const handleSubmit = async (data: FormData) => {
        try {
            setMsgError("")
            console.log("send otp", data.phone)
            onSubmit(data.phone)
        } catch (err: any) {
            setMsgError("Không thể gửi mã OTP")
        } 
    }

    return (
        <>
            <h2 className="text-center text-lg font-bold mb-4">
                Đăng ký
            </h2>

            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(handleSubmit)}
                    className="space-y-3"
                >

                <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                    <FormItem>

                        <label className="text-sm font-medium">
                            Số điện thoại<span className="text-red-500">*</span>
                        </label>

                        <FormControl>
                            <div className="relative">

                                <div className="absolute left-3 top-3.5 h-4 w-4 z-10">
                                    <Image
                                        src={appImages.iconPhoneLogin}
                                        alt="icon-phone"
                                        width={16}
                                        height={16}
                                    />
                                </div>

                                <Input
                                    {...field}
                                    placeholder="Nhập số điện thoại"
                                    className="pl-9 h-10 border-[#E5E5E5] rounded-[8px]
                                    focus-visible:ring-[#EB5E25]
                                    focus-visible:border-[#EB5E25]"
                                />

                            </div>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />

                {msgError && (
                    <p className="text-red-500 text-sm">{msgError}</p>
                )}

                <Button
                    type="submit"
                    loading={loading}
                    className="w-full h-10 rounded-[8px]
                        bg-[#EB5E25]
                        hover:bg-[#EB5E25]
                        hover:opacity-85
                        text-[#FAFAFA]
                        font-medium text-sm"
                >
                    {loading ? "Đang gửi..." : "Gửi mã xác thực"}
                </Button>
                </form>
            </Form>
            <p className="text-center text-sm text-[#0A0A0A] mt-5">
                Đã có tài khoản?{" "}
                <span
                    className="text-[#EB5E25] font-medium cursor-pointer hover:opacity-85"
                    onClick={onSwitchLogin}
                >
                    Đăng nhập
                </span>
            </p>

            <p className="mt-3 text-center text-xs text-[#737373]">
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