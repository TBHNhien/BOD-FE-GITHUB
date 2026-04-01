'use client';
import React from 'react'
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';
import { ChevronRight, Ticket } from 'lucide-react';

interface Props {
    onAddVoucher: (val: string) => void;
}

const voucherSchema = z.object({
  voucher: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập mã giảm giá"),
});

type VoucherFormValues = z.infer<typeof voucherSchema>;


const VoucherCart = (props: Props) => {
    const { onAddVoucher } = props;
    const form = useForm<VoucherFormValues>({
        resolver: zodResolver(voucherSchema),
            defaultValues: {
            voucher: "",
        },
    });

    const onSubmit = (data: VoucherFormValues) => {
        onAddVoucher?.(data.voucher)
    };

    return (
        <div className='w-full rounded-[8px] flex flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]'>
            <div className='p-4 border-b'>
                <h3 className='text-base text-[#0A0A0A] font-bold'>Mã giảm giá</h3>
            </div>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="flex items-start gap-3 px-4 py-3"
                >
                    <FormField
                        control={form.control}
                        name="voucher"
                        render={({ field }) => (
                            <FormItem className="flex-1 flex flex-col">
                            <FormControl>
                                <div className="relative">
                                <Input
                                    placeholder="Nhập mã voucher (nếu có)"
                                    className="pl-10 h-10 rounded-[8px] border-[#E5E5E5] focus-visible:ring-[#EB5E25] focus-visible:border-[#EB5E25]"
                                    {...field}
                                />
                                <Image
                                    src={appImages.iconSearch}
                                    alt="search"
                                    width={18}
                                    height={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 opacity-60"
                                />
                                </div>
                            </FormControl>

                            <FormMessage className="min-h-[20px] text-[#DC2626] text-sm mt-1" />
                            </FormItem>
                        )}
                    />

                    <Button
                        type="submit"
                        variant="outline"
                        className="h-10 px-4 py-2 btn-hover-glow rounded-[8px] border-[#EB5E25] text-[#EB5E25] hover:text-[#EB5E25] hover:bg-transparent"
                    >
                        Áp dụng
                    </Button>
                </form>
            </Form>
            <div className='py-2 px-4'>
                <div className='h-[40px] w-full rounded-[8px] flex gap-3 items-center bg-[#FFF8F5] py-2 px-4 cursor-pointer hover:bg-[#EB5E25]/15 transition-colors'>
                    <div className='w-[5%]'>
                        <Ticket className="w-4 h-4 shrink-0 text-[#EB5E25]" />
                    </div>
                    <div className='flex-1'>
                        <h3 className='text-sm font-medium text-[#EB5E25]'>Chọn mã khuyến mãi</h3>
                    </div>
                    <div className='w-[5%]'>
                        <ChevronRight
                            className={'w-4 h-4 shrink-0 text-[#EB5E25] transition-transform'}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VoucherCart