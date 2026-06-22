"use client";
import Breadcrumb from '@/components/layout/breadcrumb';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import React, { useEffect, useState } from 'react'
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactFormValues, contactSchema } from './ContactSchema';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';
import { createContact } from './contact.service';
import { showCustomToast } from '@/components/toast/CustomToast';
import { User, Phone, Mail, MessageSquare } from 'lucide-react';

const Contact = () => {
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setCrumb({
            name: "Liên hệ",
            pathname: "#"
        })
    }, [setCrumb])

    const form = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            fullName: "",
            phoneNumber: "",
            email: "",
            message: "",
        },
    })

    const onSubmit = async(data: ContactFormValues) => {
        setIsLoading(true);
        try {
            const res = await createContact(data);
            if(res?.success) {
                showCustomToast({ message: "Gửi yêu cầu thành công!", type: 'success' });
                form.reset();
            }
        } catch (error) {
            showCustomToast({ message: error?.errors[0]?.message || "Gửi yêu cầu thất bại. Vui lòng thử lại sau.", type: 'error' });
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className='bg-[#FFF8F5] w-full py-3'>
            <div className='container-page py-3 flex flex-col gap-2'>
                <Breadcrumb />
                <div
                    className='flex flex-col gap-2 w-full max-w-[650px] bg-white p-4 md:p-6 mx-auto rounded-[8px] border shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)]'
                >
                    <h3 className='font-bold font-nunito text-2xl text-[#EB5E25]'>Công ty cổ phần <span className='text-nowrap'>MEBI FARM</span> </h3>
                    <p className='font-nunito font-normal text-base text-[#737373]'>
                        Nếu bạn có bất kỳ câu hỏi, góp ý hoặc cần hỗ trợ về sản phẩm, vui lòng để lại thông tin. Đội ngũ Mebi Farm sẽ phản hồi trong thời gian sớm nhất.
                    </p>
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className='space-y-4 my-2'
                        >
                            <div 
                                className="flex gap-3 flex-col md:flex-row"
                            >
                                <FormField
                                    control={form.control}
                                    name="fullName"
                                    render={({ field, fieldState }) => (
                                        <FormItem className="flex-1 space-y-0 flex flex-col justify-start gap-2">
                                            <FormLabel className='leading-[14px] text-sm h-[14px] inline-flex items-center'>
                                                Họ và tên <span className="text-red-500 ml-1">*</span>
                                            </FormLabel>

                                            <FormControl>
                                                <Input
                                                    placeholder="Họ và tên"
                                                    startIcon={<User size={16} className="text-[#737373]" />}
                                                    {...field}
                                                    className={`
                                                        rounded-[8px]
                                                        border
                                                        ${
                                                            fieldState.error
                                                                ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-200"
                                                                : "border-[#E5E5E5] focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25]"
                                                        }
                                                    `}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="phoneNumber"
                                    render={({ field, fieldState }) => (
                                        <FormItem className="flex-1 space-y-0 flex flex-col justify-start gap-2">
                                            <FormLabel className='font-nunito leading-[14px] text-sm h-[14px] inline-flex items-center'>
                                                Số điện thoại <span className="text-red-500 ml-1">*</span>
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Số điện thoại"
                                                    startIcon={<Phone size={16} className="text-[#737373]" />}
                                                    {...field}
                                                    className={`
                                                        rounded-[8px]
                                                        border
                                                        ${
                                                            fieldState.error
                                                                ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-200"
                                                                : "border-[#E5E5E5] focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25]"
                                                        }
                                                    `}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field, fieldState }) => (
                                    <FormItem className="flex-1 space-y-0 flex flex-col justify-start gap-2">
                                        <FormLabel className='leading-[14px] text-sm h-[14px] inline-flex items-center'>
                                            Email <span className="text-red-500 ml-1">*</span>
                                        </FormLabel>

                                        <FormControl>
                                            <Input
                                                placeholder="Email"
                                                startIcon={<Mail size={16} className="text-[#737373]" />}
                                                {...field}
                                                className={`
                                                    rounded-[8px]
                                                    border
                                                    ${
                                                        fieldState.error
                                                            ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-200"
                                                            : "border-[#E5E5E5] focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25]"
                                                    }
                                                `}
                                            />
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="message"
                                render={({ field, fieldState }) => (
                                    <FormItem className="flex-1 space-y-0 flex flex-col justify-start gap-2">
                                        <FormLabel className='leading-[14px] text-sm h-[14px] inline-flex items-center'>
                                            Nội dung lời nhắn <span className="text-red-500 ml-1">*</span>
                                        </FormLabel>

                                        <FormControl>
                                            <div className="relative w-full">
                                                <div className="absolute left-3 top-3 transform">
                                                    <MessageSquare size={16} className="text-[#737373]" />
                                                </div>
                                                <Textarea
                                                    placeholder="Để lại lời nhắn"
                                                    {...field}
                                                    rows={5}
                                                    className={`
                                                        pl-10
                                                        max-h-[200px]
                                                        rounded-[8px]
                                                        border
                                                        ${
                                                            fieldState.error
                                                                ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-200"
                                                                : "border-[#E5E5E5] focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25]"
                                                        }
                                                    `}
                                                />
                                            </div>
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <button
                                type="submit"
                                disabled={form.formState.isSubmitting}
                                className="w-full h-10 mt-2 bg-[#EB5E25] text-[#FAFAFA] font-medium text-sm rounded-[8px] transition hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                {form.formState.isSubmitting ? "Đang gửi..." : "Gửi yêu cầu"}
                            </button>
                        </form>
                    </Form>
                    <div className='h-[1px] bg-[#E5E5E5] w-full my-3'/>
                    <div className='flex flex-col gap-4'>
                        <h3 className='text-[#0A0A0A] font-bold font-nunito text-base'>Hoặc liên hệ với chúng tôi qua:</h3>
                        <div className='w-full flex flex-col md:flex-row gap-2 justify-between items-start md:items-center'>
                            <div className='flex gap-2 items-center justify-center'>
                                <Image 
                                    src={appImages.iconPhone}
                                    alt='icon-phone'
                                    width={32}
                                    height={32}
                                />
                                <a href="tel:1900 588 874">1900 588 874</a>
                            </div>
                            <div className='flex gap-2 items-center justify-center'>
                                <Image 
                                    src={appImages.iconMail}
                                    alt='icon-mail'
                                    width={32}
                                    height={32}
                                />
                                <a href="mailto:1900 588 874" className='text-[#3B82F6] font-nunito underline text-base font-normal'>info@mebifarm.vn</a>
                            </div>
                            <div className='flex gap-2 items-center justify-center'>
                                <Image 
                                    src={appImages.iconWebsite}
                                    alt='icon-web'
                                    width={32}
                                    height={32}
                                />
                                <a href="https://mebifarm.vn/" className='text-[#3B82F6] font-nunito underline text-base font-normal' target='_blank'>mebifarm.vn</a>
                            </div>
                        </div>
                        <div className='flex gap-2 items-center'>
                            <Image 
                                src={appImages.iconAddress}
                                alt='icon-address'
                                width={32}
                                height={32}
                            />
                            <p className='text-[#0A0A0A] font-nunito text-base font-normal'>Thôn Hiệp Hòa, Xã Sơn Mỹ, Tỉnh Lâm Đồng</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact