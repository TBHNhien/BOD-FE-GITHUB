'use client';
import React, { useEffect } from 'react'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Input } from '@/components/ui/input';
import { LeadFormValues, leadSchema } from '../schema';
import CustomCheckbox from '@/components/checkbox/CustomCheckbox';
import { Textarea } from '@/components/ui/textarea';
import { getCommentUserInfo, saveCommentUserInfo } from '@/lib/helper';


const LeadForm = () => {
    const form = useForm<LeadFormValues>({
        resolver: zodResolver(leadSchema),
        defaultValues: {
            name: "",
            email: "",
            comment: "",
            remember: false,
        },
    });
    const onSubmit = (data: LeadFormValues) => {
        const payload = {
            name: data.name,
            email: data.email
        }
        saveCommentUserInfo(payload, data.remember);
        form.reset()
        console.log("data:", data);
    };

    useEffect(() => {
        const data = getCommentUserInfo();
        if (data) {
            form.setValue("name", data.name);
            form.setValue("email", data.email);
            form.setValue("remember", true);
        }
    }, [])

    return (
        <div className='w-full flex flex-col min-h-[348px] bg-[#FFF8F5] p-4 rounded-[8px]'>
            <h3 className='text-base font-bold text-[#0A0A0A]'>Để lại một bình luận</h3>
            <p className='text-xs font-normal text-[#737373]'>Email của bạn sẽ không được hiển thị công khai.</p>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="flex flex-col gap-4 mt-3"
                >
                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <label className="text-sm font-medium text-[#0A0A0A]">
                                        Tên <span className='text-red-500'>*</span>
                                    </label>

                                    <FormControl>
                                        <Input
                                            placeholder="Nhập họ tên của bạn..."
                                            {...field}
                                        />
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <label className="text-sm font-medium text-[#0A0A0A]">
                                        Email<span className='text-red-500'>*</span>
                                    </label>

                                    <FormControl>
                                        <Input
                                            placeholder="Nhập email của bạn..."
                                            {...field}
                                        />
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                    </div>

                    <FormField
                        control={form.control}
                        name="comment"
                        render={({ field }) => (
                            <FormItem>
                                <label className="text-sm font-medium text-[#0A0A0A]">
                                    Bình luận<span className='text-red-500'>*</span>
                                </label>

                                <FormControl>
                                    <Textarea
                                        placeholder="Viết bình luận của bạn tại đây..."
                                        className="min-h-[120px]"
                                        {...field}
                                    />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="remember"
                        render={({ field }) => (
                            <FormItem className="flex items-center gap-2">

                                <FormControl>
                                    <CustomCheckbox
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                    />
                                </FormControl>

                                <label
                                    className="text-sm text-[#0A0A0A] cursor-pointer !m-0"
                                    onClick={() => field.onChange(!field.value)}
                                >
                                    Lưu tên của tôi, email, và trang web trong trình duyệt này cho lần bình luận kế tiếp của tôi.
                                </label>

                            </FormItem>
                        )}
                    />

                    {/* Button */}
                    <button
                        type="submit"
                        className="w-[117px] h-[36px] bg-[#F05A22] hover:opacity-85 text-white text-sm mx-auto rounded-[8px] font-semibold mt-2"
                    >
                        Gửi bình luận
                    </button>

                </form>
            </Form>
        </div>
    )
}

export default LeadForm