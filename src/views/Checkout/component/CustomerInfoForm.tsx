'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Control, UseFormWatch } from 'react-hook-form';

import {
    FormControl,
    FormField,
    FormItem
} from '@/components/ui/form';

import CustomCheckbox from '@/components/checkbox/CustomCheckbox';
import { InputCustom } from '@/components/input/InputCustom';
import { CheckoutCustomerFormValues } from '../schema';
import { appImages } from '@/constants/appInfo';

interface CustomerInfoFormProps {
  control: Control<CheckoutCustomerFormValues>;
  watch: UseFormWatch<CheckoutCustomerFormValues>;
};

const CustomerInfoForm = (props: CustomerInfoFormProps) => {
    const { control, watch } = props;
    const isRedInvoice = watch('isRedInvoice');

    return (
        <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                    control={control}
                    name="fullName"
                    render={({ field }) => (
                        <InputCustom
                            {...field}
                            label="Họ và tên"
                            required
                            placeholder="Nhập họ và tên"
                            iconAlt="icon-full-name"
                            iconSrc={appImages.iconUser}
                        />
                    )}
                />

                <FormField
                    control={control}
                    name="phone"
                    render={({ field }) => (
                        <InputCustom
                            {...field}
                            maxLength={10}
                            onChange={(e) => {
                                field.onChange(e.target.value.replace(/\D/g, ''))
                            }}
                            label="Số điện thoại"
                            required
                            placeholder="Nhập số điện thoại"
                            iconAlt="icon-phone"
                            iconSrc={appImages.iconPhoneLogin}
                        />
                    )}
                />
            </div>

            <div className="mt-4">
                <FormField
                    control={control}
                    name="email"
                    render={({ field }) => (
                        <InputCustom
                            {...field}
                            label="Email"
                            required
                            placeholder="Nhập email"
                            iconAlt="icon-email"
                            iconSrc={appImages.iconMailSignIn}
                        />
                    )}
                />
            </div>

        <div className="mt-4">
            <FormField
                control={control}
                name="isRedInvoice"
                render={({ field }) => (
                    <FormItem className="flex items-center gap-2 mt-1">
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
                            Xuất hoá đơn đỏ
                        </label>
                    
                    </FormItem>
                )}
            />
        </div>

        <AnimatePresence initial={false}>
            {isRedInvoice && (
                <motion.div
                    initial={{ height: 0, opacity: 0, y: -8 }}
                    animate={{ height: 'auto', opacity: 1, y: 0 }}
                    exit={{ height: 0, opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden"
                >
                    <div className="mt-4 rounded-[8x] bg-[#F9FAFB] p-4 md:p-5">
                        <p className="text-sm font-semibold text-[#737373] mb-4">
                            Vui lòng nhập thông tin xuất hoá đơn đỏ
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                                control={control}
                                name="companyName"
                                render={({ field }) => (
                                    <InputCustom
                                        {...field}
                                        label="Tên công ty"
                                        required
                                        placeholder="Nhập tên công ty"
                                        iconAlt="icon-company-name"
                                        iconSrc={appImages.iconBuilding}
                                    />
                                )}
                            />

                            <FormField
                                control={control}
                                name="taxCode"
                                render={({ field }) => (
                                    <InputCustom
                                        {...field}
                                        label="Mã số thuế"
                                        required
                                        placeholder="Nhập mã số thuế"
                                        iconAlt="icon-tax-code"
                                        iconSrc={appImages.iconHash}
                                    />
                                )}
                            />

                            <FormField
                                control={control}
                                name="companyAddress"
                                render={({ field }) => (
                                    <InputCustom
                                        {...field}
                                        label="Địa chỉ công ty"
                                        required
                                        placeholder="Nhập địa chỉ công ty"
                                        iconAlt="icon-company-address"
                                        iconSrc={appImages.iconMapPinCart}
                                    />
                                )}
                            />

                            <FormField
                                control={control}
                                name="invoiceEmail"
                                render={({ field }) => (
                                    <InputCustom
                                        {...field}
                                        label="Email nhận hoá đơn điện tử"
                                        required
                                        placeholder="Nhập email nhận hoá đơn"
                                        iconAlt="icon-invoice-email"
                                        iconSrc={appImages.iconMailSignIn}
                                    />
                                )}
                            />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
        </div>
    );
};

export default CustomerInfoForm;