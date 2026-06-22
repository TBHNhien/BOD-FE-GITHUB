'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import { Control, UseFormSetValue, UseFormTrigger, UseFormWatch } from 'react-hook-form';

import {
    FormControl,
    FormField,
    FormItem
} from '@/components/ui/form';

import CustomCheckbox from '@/components/checkbox/CustomCheckbox';
import { InputCustom } from '@/components/input/InputCustom';
import { CheckoutCustomerFormValues } from '../schema';
import { appImages } from '@/constants/appInfo';
import { showCustomToast } from '@/components/toast/CustomToast';
import { Button } from '@/components/ui/button';
import { TaxInfo } from '@/views/Account/components/RecurringOrder/type';

interface CustomerInfoFormProps {
  control: Control<CheckoutCustomerFormValues>;
  watch: UseFormWatch<CheckoutCustomerFormValues>;
  setValue: UseFormSetValue<CheckoutCustomerFormValues>;
  trigger?: UseFormTrigger<CheckoutCustomerFormValues>;
  onGetTaxInfo?: (taxCode: string) => Promise<TaxInfo | null>;
};

const CustomerInfoForm = (props: CustomerInfoFormProps) => {
    const { control, watch, setValue, trigger, onGetTaxInfo } = props;
    const isRedInvoice = watch('isRedInvoice');
    const [isVerifyingTaxInfo, setIsVerifyingTaxInfo] = useState(false);

    const resetTaxInfoVerification = () => {
        setValue('isTaxCodeVerified', false, {
            shouldDirty: true,
            shouldTouch: true,
        });
    };

    const handleVerifyTaxInfo = async () => {
        const taxCode = String(watch('taxCode') || '').trim();

        if (!taxCode) {
            await trigger?.('taxCode');
            return;
        }


        try {
            setIsVerifyingTaxInfo(true);
            resetTaxInfoVerification();
            const taxInfo = await onGetTaxInfo(taxCode);

            if (taxInfo) {
                const { companyName, taxCode, address } = taxInfo;

                setValue('companyName', companyName, {
                    shouldDirty: true,
                    shouldTouch: true,
                    shouldValidate: true,
                });
                setValue('taxCode', taxCode , {
                    shouldDirty: true,
                    shouldTouch: true,
                    shouldValidate: true,
                });
                setValue('companyAddress', address, {
                    shouldDirty: true,
                    shouldTouch: true,
                    shouldValidate: true,
                });
                setValue('isTaxCodeVerified', true, {
                    shouldDirty: true,
                    shouldTouch: true,
                    shouldValidate: true,
                });

                await trigger?.(['companyName', 'taxCode', 'companyAddress']);
                showCustomToast({
                    message: 'Đã lấy thông tin mã số thuế',
                    type: 'success',
                });
                return;
            }

            showCustomToast({
                message: 'Không thể kiểm tra mã số thuế. Vui lòng thử lại.',
                type: 'error',
            });
        } catch (error) {
            showCustomToast({
                message: 'Không thể kiểm tra mã số thuế. Vui lòng thử lại.',
                type: 'error',
            });
        } finally {
            setIsVerifyingTaxInfo(false);
        }
    };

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
                                        onChange={(e) => {
                                            field.onChange(e);
                                            resetTaxInfoVerification();
                                        }}
                                        rightElement={
                                            <Button
                                                type="button"
                                                onClick={handleVerifyTaxInfo}
                                                disabled={isVerifyingTaxInfo}
                                                className="absolute right-0 top-1/2 flex h-full -translate-y-1/2 items-center gap-1 rounded-md bg-[#EB5E25]  hover:bg-[#EB5E25]/80 border border-[#EB5E25] px-6 text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
                                            >
                                                {isVerifyingTaxInfo && (
                                                    <Loader2 size={12} className="animate-spin" />
                                                )}
                                                Kiểm tra
                                            </Button>
                                        }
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
