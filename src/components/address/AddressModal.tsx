"use client";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form";
import { appImages } from "@/constants/appInfo";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useForm } from "react-hook-form";
import CustomCheckbox from "../checkbox/CustomCheckbox";
import CornerTagSelector from "../tag/CornerTagSelector";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { addressTypes, cities, districts, wards } from "./data";
import { AddressFormValues, addressSchema } from "./schema";
import { useEffect } from "react";
import { saveAddressToStorage } from "@/lib/helper";
import { useProvinces } from "@/hook/useProvinces";
import { useWards } from "@/hook/useWards";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}
export default function AddressModal({ isOpen, onClose }: Props) {
    const { provinces, loadMore, loading } = useProvinces();
    const form = useForm<AddressFormValues>({
        resolver: zodResolver(addressSchema),
        defaultValues: {
            name: "",
            phone: "",
            city: "",
            ward: "",
            address: "",
            type: "home",
            isDefault: false,
        },
    });
    const selectedCity = form.watch("city");
    const { wards, loadMore: loadMoreWard, loading: loadingWard } = useWards(selectedCity);

    useEffect(() => {
        if(!isOpen)
            form.reset();
    }, [isOpen])
    useEffect(() => {
        form.setValue("ward", "");
    }, [selectedCity]);
    const onSubmit = (data: AddressFormValues) => {
        console.log("Address data", data);
        console.log(data.address);
        saveAddressToStorage(data.address);
        onClose();
    };


    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className="fixed inset-0 z-40 bg-black/50 bg-[rgba(0,0,0,0.5)]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <div
                            className="relative bg-white w-[90%] md:w-[450px] h-auto overflow-y-auto 2xl:overflow-y-hidden p-6 rounded-[10px] shadow-[0px_4px_6px_-4px_rgba(0,0,0,0.1),0px_10px_15px_-3px_rgba(0,0,0,0.1)]"
                        >
                            <button
                                className="absolute right-4 top-4 text-[#0A0A0A]"
                                onClick={onClose}
                            >
                                ✕
                            </button>

                            <h3 className="font-bold text-lg mb-4">
                                Thêm địa chỉ mới
                            </h3>

                            <Form {...form}>
                                <form
                                    onSubmit={form.handleSubmit(onSubmit)}
                                    className="flex flex-col gap-2"
                                >
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field, fieldState }) => (
                                            <FormItem>
                                                <label className="text-sm font-medium">
                                                    Họ và tên<span className="text-red-500">*</span>
                                                </label>
                                                <FormControl>
                                                    <div className="relative">
                                                        <div className="absolute left-3 top-3.5 z-20">
                                                            <Image
                                                                src={appImages.iconUser}
                                                                alt="user"
                                                                width={16}
                                                                height={16}
                                                            />
                                                        </div>
                                                        <Input
                                                            {...field}
                                                            placeholder="Tên khách hàng"
                                                            className={`pl-9 h-10 rounded-[8px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] focus-visible:ring-[#EB5E25]
                                                            ${fieldState.error ? "border-red-500" : "border-[#E5E5E5]"}`}
                                                        />
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="phone"
                                        render={({ field, fieldState }) => (
                                            <FormItem>
                                                <label className="text-sm font-medium">
                                                    Số điện thoại<span className="text-red-500">*</span>
                                                </label>
                                                <FormControl>
                                                    <div className="relative">
                                                        <div className="absolute left-3 top-3.5 z-20">
                                                            <Image
                                                                src={appImages.iconPhoneLogin}
                                                                alt="phone"
                                                                width={16}
                                                                height={16}
                                                            />
                                                        </div>

                                                        <Input
                                                            {...field}
                                                            placeholder="Nhập số điện thoại"
                                                            className={`pl-9 h-10 rounded-[8px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] focus-visible:ring-[#EB5E25]
                                                            ${fieldState.error ? "border-red-500" : "border-[#E5E5E5]"}`}
                                                        />
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <div className="flex flex-col gap-3">
                                        <FormField
                                            control={form.control}
                                            name="city"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <label className="text-sm font-medium">
                                                        Địa chỉ<span className="text-red-500">*</span>
                                                    </label>
                                                    <FormControl>
                                                        <Select
                                                            value={field.value}
                                                            onValueChange={field.onChange}
                                                        >
                                                            <FormControl>
                                                                <SelectTrigger className="h-10 rounded-[8px] border-[#E5E5E5] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] focus-visible:ring-[#EB5E25]">
                                                                    <SelectValue placeholder="Chọn tỉnh / thành" />
                                                                </SelectTrigger>
                                                            </FormControl>

                                                           <SelectContent
                                                                className="max-h-[400px] overflow-y-auto"
                                                                onScrollCapture={(e) => {
                                                                    const target = e.currentTarget;

                                                                    const isNearBottom = target.scrollTop + target.clientHeight >= target.scrollHeight - 20;

                                                                    if (isNearBottom) {
                                                                        loadMore();
                                                                    }
                                                                }}
                                                            >
                                                                {provinces.map((city) => (
                                                                    <SelectItem key={city.id} value={city.id} className="cursor-pointer">
                                                                        {city.name}
                                                                    </SelectItem>
                                                                ))}

                                                                {loading && (
                                                                    <div className="p-2 text-center text-sm text-gray-400">
                                                                    Loading...
                                                                    </div>
                                                                )}
                                                            </SelectContent>
                                                        </Select>
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="ward"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <Select
                                                        value={field.value}
                                                        onValueChange={(value) => field.onChange(Number(value))}
                                                    >
                                                        <FormControl>
                                                            <SelectTrigger className="h-10 rounded-[8px] border-[#E5E5E5]">
                                                            <SelectValue placeholder="Chọn phường / xã" />
                                                            </SelectTrigger>
                                                        </FormControl>

                                                        <SelectContent
                                                            className="max-h-[200px] overflow-y-auto"
                                                            onScroll={(e) => {
                                                                const target = e.currentTarget;

                                                                const isNearBottom = target.scrollTop + target.clientHeight >= target.scrollHeight - 20;

                                                                if (isNearBottom) {
                                                                    loadMoreWard();
                                                                }
                                                            }}
                                                        >
                                                            {wards.map((w) => (
                                                                <SelectItem key={w.id} value={String(w.id)}>
                                                                    {w.name}
                                                                </SelectItem>
                                                            ))}

                                                            {loadingWard && (
                                                                <div className="p-2 text-center text-sm text-gray-400">
                                                                    Loading...
                                                                </div>
                                                            )}
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="address"
                                            render={({ field, fieldState }) => (
                                                <FormItem>
                                                    <FormControl>
                                                        <div className="relative">
                                                            <div className="absolute left-3 top-3.5 z-20">
                                                                <Image
                                                                    src={appImages.iconPhoneLogin}
                                                                    alt="phone"
                                                                    width={16}
                                                                    height={16}
                                                                />
                                                            </div>

                                                            <Input
                                                                {...field}
                                                                placeholder="Số nhà, tên đường..."
                                                                className={`pl-9 h-10 rounded-[8px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] focus-visible:ring-[#EB5E25]
                                                                ${fieldState.error ? "border-red-500" : "border-[#E5E5E5]"}`}
                                                            />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <div className="w-full h-[180px] border rounded-[8px] flex items-center justify-center text-sm mt-2 text-gray-400">
                                        Google Map placeholder
                                    </div>
                                    {/* <AddressMap /> */}
                                    <FormField
                                        control={form.control}
                                        name="type"
                                        render={({ field }) => (
                                            <FormItem>
                                                <p className="text-sm font-medium !m-0">Loại địa chỉ</p>
                                                <CornerTagSelector
                                                    tags={addressTypes}
                                                    value={field.value}
                                                    onChange={field.onChange}
                                                    iconCheck={appImages.iconCheck.src}
                                                />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="isDefault"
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
                                                    Đặt làm địa chỉ mặc định
                                                </label>

                                            </FormItem>
                                        )}
                                    />
                                    <div className="flex gap-3 justify-end pt-2">
                                        <button
                                            type="button"
                                            onClick={onClose}
                                            className="px-4 py-2 border rounded-[8px]"
                                        >
                                            Hủy
                                        </button>

                                        <button
                                            type="submit"
                                            className="px-4 py-2 bg-[#EB5E25] text-white rounded-[8px]"
                                        >
                                            Lưu địa chỉ
                                        </button>
                                    </div>
                                </form>
                            </Form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}