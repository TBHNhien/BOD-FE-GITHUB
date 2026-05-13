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
import { ChevronRight, Ticket, X } from 'lucide-react';
import { Voucher } from '@/interface/cart';

interface Props {
    onAddVoucher: (val: string) => void;
    onDeleteVoucher?:() => void;
    onOpenModal?: () => void;
    isLoading?: boolean;
    voucher?: Voucher;
}

const voucherSchema = z.object({
  voucher: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập mã giảm giá"),
});

type VoucherFormValues = z.infer<typeof voucherSchema>;


const VoucherCart = (props: Props) => {
    const { isLoading, voucher, onAddVoucher, onOpenModal, onDeleteVoucher } = props;
    const form = useForm<VoucherFormValues>({
        resolver: zodResolver(voucherSchema),
            defaultValues: {
            voucher: "",
        },
    });

    const onSubmit = (data: VoucherFormValues) => {
        onAddVoucher?.(data.voucher)
        form.reset(); 
    };

    return (
        <div className='w-full rounded-[8px] flex flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]'>
            <div className='px-4 py-3 border-b'>
                <h3 className='text-sm leading-5 md:text-base md:leading-6 text-[#0A0A0A] font-bold'>Mã giảm giá</h3>
            </div>
            <Form {...form}>
                <div className="flex items-start gap-2 px-4 py-3">
                    <FormField
                        control={form.control}
                        name="voucher"
                        render={({ field }) => (
                            <FormItem className="flex-1 flex flex-col">
                                <FormControl>
                                    <div className="relative">
                                        <Input
                                            placeholder="Nhập mã voucher (nếu có)"
                                            className="pl-10 h-8 md:h-10 rounded-[8px] text-sm placeholder:text-[#737373] border-[#E5E5E5] focus-visible:ring-[#EB5E25] focus-visible:border-[#EB5E25]"
                                            {...field}
                                        />
                                        <Image
                                            src={appImages.iconSearch}
                                            alt="search"
                                            width={16}
                                            height={16}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 opacity-60 "
                                        />
                                    </div>
                                </FormControl>
                                <FormMessage className="min-h-[20px] text-[#DC2626] text-sm mt-1" />
                            </FormItem>
                        )}
                    />

                    <Button
                        disabled={isLoading}
                        loading={isLoading}
                        type="button"
                        onClick={form.handleSubmit(onSubmit)}
                        variant="outline"
                        className="h-8 w-[79px] md:w-[87px] md:h-10 px-4 py-2 btn-hover-glow rounded-[8px] border-[#EB5E25] text-[#EB5E25] hover:text-[#EB5E25] hover:bg-transparent"
                    >
                        Áp dụng
                    </Button>
                </div>
            </Form>
            {voucher !== null && (
                <div className='pt-1 pb-3 px-4'>
                    <div className='h-[40px] w-full rounded-[8px] flex gap-3 border border-[#BBF7D0] items-center bg-[#F0FDF4] py-2 px-4 cursor-pointer hover:opacity-85 transition-colors'>
                        <div className='flex-1'>
                            <h3 className='text-sm font-bold text-[#16A34A]'>{voucher?.code}</h3>
                        </div>
                        <div className='w-[5%]' onClick={onDeleteVoucher}>
                            <X
                                stroke='#0A0A0A'
                                className={'w-4 h-4 shrink-0 transition-transform'}
                            />
                        </div>
                    </div>
                </div>
            )}
            <div className='py-2 px-4'>
                <div className='h-8 md:h-10 w-full rounded-[8px] flex gap-3 items-center bg-[#FFF8F5] py-2 px-4 cursor-pointer hover:bg-[#EB5E25]/15 transition-colors'>
                    <div className='w-[5%]'>
                        <Ticket className="w-4 h-4 shrink-0 text-[#EB5E25]" />
                    </div>
                    <div className='flex-1' onClick={onOpenModal}>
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