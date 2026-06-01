'use client'
import { updateAddress } from "@/actions/common";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form";
import { appImages } from "@/constants/appInfo";
import { useDebounce } from "@/hook/useDebounce";
import { useProvinces } from "@/hook/useProvinces";
import { useWards } from "@/hook/useWards";
import { saveAddressToStorage, saveGuestAddressesToStorage } from "@/lib/helper";
import { getProfile } from "@/redux/store/slices/auth/auth.action";
import { setGuestAddress } from "@/redux/store/slices/auth/authSlice.reducer";
import { AppDispatch, RootState } from "@/redux/store/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { SelectViewport } from "@radix-ui/react-select";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import CustomCheckbox from "../checkbox/CustomCheckbox";
import CornerTagSelector from "../tag/CornerTagSelector";
import { showCustomToast } from "../toast/CustomToast";
import { Input } from "../ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";
import AddressMap from "./AddressMap";
import { addressTypes } from "./data";
import { AddressFormValues, addressSchema } from "./schema";
import { ERROR_CODE } from "@/constants/error";

interface Props {
  isOpen: boolean;
  editingAddress?: any;
  onClose: () => void;
  onSuccess?: () => void;
  isAuth?: boolean;
  addressList?: any[];
}

export default function AddressModal(props: Props) {
    const {
        isOpen,
        editingAddress,
        onClose,
        isAuth = true,
        onSuccess,
        addressList = [],
    } = props
    const dispatch = useDispatch<AppDispatch>();
    const user = useSelector((state: RootState) => state.auth.user);
    const [selectedCityId, setSelectedCityId] = useState<number | null>(null);
    const [isSubmit, setIsSubmit] = useState(false);
    const [wardKeyword, setWardKeyword] = useState("");
    const [selectedWardId, setSelectedWardId] = useState<number | null>(null);
    const [selectedProvinceCode, setSelectedProvinceCode] = useState<string | null>(null);
    const [selectedWardCode, setSelectedWardCode] = useState<string | null>(null);
    const [isWardOpen, setIsWardOpen] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState<{
        lat: string;
        long: string;
        fullAddress: string;
    } | null>(null);
    const { provinces, loadMore, loading } = useProvinces(isOpen);
    const isPrefillingEditRef = useRef(false);
    const wardDropdownRef = useRef<HTMLDivElement | null>(null);
    const form = useForm<AddressFormValues>({
        resolver: zodResolver(addressSchema),
            defaultValues: {
            name: "",
            phone: "",
            city: "",
            ward: "",
            address: "",
            type: "home",
            isDefault: !isAuth ? true : user?.defaultAddress ? false : true,
        },
    });
    const selectedWard = form.watch("ward");
    const debouncedWardKeyword = useDebounce(wardKeyword, 300);
    const effectiveTargetWard = debouncedWardKeyword.trim() ? null : editingAddress?.ward || null;
    const {
        wards,
        loadMore: loadMoreWard,
        loading: loadingWard,
        hasMore: hasMoreWard,
        isEmpty: isWardEmpty,
    } = useWards(
        selectedCityId,
        debouncedWardKeyword,
        effectiveTargetWard
    );


    const normalizedProvince = useMemo(() => {
        return String(editingAddress?.province || "").trim().toLowerCase();
    }, [editingAddress?.province]);
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wardDropdownRef.current && !wardDropdownRef.current.contains(event.target as Node)) {
                setIsWardOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    useEffect(() => {
        if (!isOpen) {
            isPrefillingEditRef.current = false;
            form.reset({
                name: "",
                phone: "",
                city: "",
                ward: "",
                address: "",
                type: "home",
                isDefault: user?.defaultAddress ? false : true,
            });
            setSelectedCityId(null);
            setSelectedLocation(null);
            return;
        }

        if (editingAddress) {
            isPrefillingEditRef.current = true;

            const matchedProvince = provinces.find(
                (item) => item.name.trim().toLowerCase() === normalizedProvince
            );

            setSelectedCityId(matchedProvince?.id ?? null);

            form.reset({
                name: editingAddress.customerName || "",
                phone: editingAddress.phone || "",
                city: matchedProvince?.name || editingAddress.province || "",
                ward: "",
                address: editingAddress.address || "",
                type: editingAddress.addressType?.toLowerCase() || "home",
                isDefault: !!editingAddress.isDefault,
            });

            return;
        }

        isPrefillingEditRef.current = false;

        form.reset({
            name: user?.fullName || "",
            phone: user?.phone || "",
            city: "",
            ward: "",
            address: "",
            type: "home",
            isDefault: user?.defaultAddress ? false : true,
        });
        setSelectedCityId(null);
        setSelectedWardId(null);
    }, [isOpen, editingAddress, user, provinces, normalizedProvince, form]);

    useEffect(() => {
        if (!isOpen || !editingAddress || !isPrefillingEditRef.current) 
            return;
        if (!wards.length) 
            return;

        const matchedWard = wards.find((item) => item.name.trim().toLowerCase() === String(editingAddress.ward || "").trim().toLowerCase());
        form.setValue("ward", matchedWard?.name || editingAddress.ward || "");
        isPrefillingEditRef.current = false;
    }, [isOpen, editingAddress, wards, form]);

    // const onSubmit = async (data: AddressFormValues) => {
    //     setIsSubmit(true);
    //     try {
    //         const newAddress = {
    //             ...(editingAddress || {}),
    //             fullAddress: data.address,
    //             address: data.address,
    //             ward: data.ward,
    //             province: data.city,
    //             phone: data.phone,
    //             isDefault: data.isDefault,
    //             customerName: data.name,
    //             addressType: data.type,
    //             lat: selectedLocation?.lat || "10.801527660573356",
    //             long: selectedLocation?.long || "106.64133429618474",
    //         };

    //         let updatedAddressList = [...addressList];

    //         if (data.isDefault) {
    //             updatedAddressList = updatedAddressList.map((address) => ({
    //                 ...address,
    //                 isDefault: false,
    //             }));
    //         }

    //         if (editingAddress?.id) {
    //             updatedAddressList = updatedAddressList.map((address) =>
    //                 address.id === editingAddress.id ? newAddress : address
    //             );
    //         } else {
    //             updatedAddressList = [...updatedAddressList, newAddress];
    //         }
    //         if(!isAuth){
    //             const payload = {
    //                 fullAddress: data.address,
    //                 address: data.address,
    //                 province: data.city,
    //                 ward: data.ward,
    //                 lat: selectedLocation.lat,
    //                 long: selectedLocation.long
    //             }
    //             saveGuestAddressesToStorage(payload);
    //             dispatch(setGuestAddress(payload));
    //             showCustomToast({
    //                 message: "Thêm địa chỉ thành công",
    //                 type: "success",
    //             });
    //             onSuccess?.();
    //             onClose();
    //             return;
    //         }
    //     const res = await updateAddress(updatedAddressList);

    //     if (res?.success) {
    //         saveAddressToStorage(data.address);
    //         dispatch(getProfile());
    //         showCustomToast({
    //         message: editingAddress ? "Cập nhật địa chỉ thành công" : "Thêm địa chỉ thành công",
    //         type: "success",
    //         });
    //         onSuccess?.();
    //         onClose();
    //     }
    //     } catch (error: any) {
    //         console.log(error);
    //         if(error?.errors?.[0]?.code === ERROR_CODE.PREDICATE_VALIDATOR){
    //             showCustomToast({
    //                 message: error?.errors?.[0]?.message,
    //                 type: "error",
    //             });
    //         }else{
    //             showCustomToast({
    //                 message: editingAddress ? "Cập nhật địa chỉ thất bại" : "Thêm địa chỉ thất bại",
    //                 type: "error",
    //             });
    //         }
    //     } finally {
    //         setIsSubmit(false);
    //     }
    // };
    const onSubmit = async (data: AddressFormValues) => {
        if (!selectedLocation) {
            form.setError(
                "address",
                {
                    type: "manual",
                    message: "Vui lòng chọn địa chỉ từ danh sách gợi ý.",
                },
                { shouldFocus: true }
            );

            return;
        }

        setIsSubmit(true);

        try {
            const newAddress = {
                ...(editingAddress || {}),
                fullAddress: data.address,
                address: data.address,
                ward: data.ward,
                province: data.city,
                phone: data.phone,
                isDefault: data.isDefault,
                customerName: data.name,
                addressType: data.type,
                lat: selectedLocation.lat,
                long: selectedLocation.long,
            };
            let updatedAddressList = [...addressList];

            if (data.isDefault) {
                updatedAddressList = updatedAddressList.map((address) => ({
                    ...address,
                    isDefault: false,
                }));
            }

            if (editingAddress?.id) {
                updatedAddressList = updatedAddressList.map((address) =>
                    address.id === editingAddress.id ? newAddress : address
                );
            } else {
                updatedAddressList = [...updatedAddressList, newAddress];
            }
            if(!isAuth){
                const payload = {
                    fullAddress: data.address,
                    address: data.address,
                    province: data.city,
                    ward: data.ward,
                    lat: selectedLocation.lat,
                    long: selectedLocation.long
                }
                saveGuestAddressesToStorage(payload);
                dispatch(setGuestAddress(payload));
                showCustomToast({
                    message: "Thêm địa chỉ thành công",
                    type: "success",
                });
                onSuccess?.();
                onClose();
                return;
            }
            const res = await updateAddress(updatedAddressList);

            if (res?.success) {
                saveAddressToStorage(data.address);
                dispatch(getProfile());
                showCustomToast({
                    message: editingAddress ? "Cập nhật địa chỉ thành công" : "Thêm địa chỉ thành công",
                    type: "success",
                });
                onSuccess?.();
                onClose();
            }
        } catch (error: any) {
            if (error?.errors?.[0]?.code === ERROR_CODE.PREDICATE_VALIDATOR) {
                showCustomToast({
                    message: "Số lượng địa tối đa 5 địa chỉ.",
                    type: "error",
                });
            } else {
                showCustomToast({
                    message: editingAddress
                        ? "Cập nhật địa chỉ thất bại"
                        : "Thêm địa chỉ thất bại",
                    type: "error",
                });
            }
        } finally {
            setIsSubmit(false);
        }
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
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {/* <div className="relative w-full max-w-[450px] h-[90vh] bg-white rounded-[10px] shadow-lg flex flex-col overflow-hidden"> */}
                        <div className="relative w-full max-w-[450px] bg-white rounded-[10px] shadow-lg flex flex-col max-h-full h-fit overflow-hidden">
                            <div className="px-6 pt-5 pb-4">
                                <h3 className="text-lg font-bold leading-none text-[#0A0A0A]">
                                    {editingAddress ? 'Cập nhật địa chỉ' : 'Thêm địa chỉ mới'}
                                </h3>
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                            <div className="flex-1 overflow-y-auto px-6">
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
                                                            <div className="absolute left-3 top-1/2 z-20 -translate-y-1/2 ">
                                                                <Image
                                                                    src={appImages.iconUser}
                                                                    alt="user"
                                                                    width={16}
                                                                    height={16}
                                                                />
                                                            </div>
                                                            <Input
                                                                {...field}
                                                                placeholder="Nhập họ và tên"
                                                                onChange={(e) => {
                                                                    field.onChange(e.target.value.replace(/^\s+/, ""));
                                                                }}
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
                                                            <div className="absolute left-3 top-1/2 z-20 -translate-y-1/2 ">
                                                                <Image
                                                                    src={appImages.iconPhoneLogin}
                                                                    alt="phone"
                                                                    width={16}
                                                                    height={16}
                                                                />
                                                            </div>

                                                            <Input
                                                                {...field}
                                                                maxLength={10}
                                                                inputMode="numeric"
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

                                                        <Select
                                                            value={field.value}
                                                            onValueChange={(value) => {
                                                                const selectedProvince = provinces.find((item) => item.name === value);

                                                                field.onChange(value);
                                                                setSelectedCityId(selectedProvince?.id ?? null);
                                                                setSelectedProvinceCode(selectedProvince?.code ?? null);
                                                                setSelectedWardCode(null);
                                                                setSelectedWardId(null);

                                                                form.setValue("ward", "");
                                                                form.setValue("address", "");
                                                                setWardKeyword("");
                                                                setIsWardOpen(false);
                                                                setSelectedLocation(null);
                                                            }}
                                                        >
                                                            <FormControl>
                                                                <SelectTrigger className="h-10 rounded-[8px] border-[#E5E5E5] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] !ring-0 !ring-offset-0 data-[state=open]:!ring-1 ring-[#EB5E25]">
                                                                    <SelectValue placeholder="Chọn Tỉnh/Thành phố" />
                                                                </SelectTrigger>
                                                            </FormControl>

                                                            <SelectContent className="max-h-[260px]">
                                                                <SelectViewport
                                                                    className="max-h-[260px] overflow-y-auto"
                                                                    onScroll={(e) => {
                                                                        const target = e.currentTarget;
                                                                        const isNearBottom = target.scrollTop + target.clientHeight >= target.scrollHeight - 20;

                                                                        if (isNearBottom) {
                                                                            loadMore();
                                                                        }
                                                                    }}
                                                                >
                                                                    {provinces.map((city) => (
                                                                        <SelectItem
                                                                            key={city.id}
                                                                            value={city.name}
                                                                            className="focus:bg-[#FFF8F5] cursor-pointer focus:text-[#0A0A0A]"
                                                                        >
                                                                            {city.name}
                                                                        </SelectItem>
                                                                    ))}

                                                                    {loading && (
                                                                        <div className="p-2 text-center text-sm text-gray-400">
                                                                            Loading...
                                                                        </div>
                                                                    )}
                                                                </SelectViewport>
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                           
                                           <FormField
                                                control={form.control}
                                                name="ward"
                                                render={({ field, fieldState }) => (
                                                    <FormItem>
                                                        <div className="relative" ref={wardDropdownRef}>
                                                            <button
                                                                type="button"
                                                                disabled={!selectedCityId}
                                                                onClick={() => {
                                                                    if (!selectedCityId) return;
                                                                    setIsWardOpen((prev) => !prev);
                                                                }}
                                                                className={`w-full h-10 text-sm rounded-[8px] border px-3 text-left shadow-[0px_1px_2px_rgba(0,0,0,0.05)] ${
                                                                    fieldState.error ? "border-red-500" : "border-[#E5E5E5]"
                                                                } ${!selectedCityId ? "bg-gray-100 text-gray-400" : "bg-white text-[#0A0A0A]"}`}
                                                            >
                                                                {field.value || "Chọn Phường/Xã"}
                                                            </button>

                                                            {selectedCityId && isWardOpen && (
                                                                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 rounded-[8px] border border-[#E5E5E5] bg-white shadow-lg">
                                                                    <div className="p-2 border-b border-[#E5E5E5]">
                                                                        <Input
                                                                            value={wardKeyword}
                                                                            onChange={(e) => setWardKeyword(e.target.value)}
                                                                            placeholder="Tìm Phường/Xã"
                                                                            autoFocus
                                                                            className="h-9 rounded-[8px] border-[#E5E5E5] focus-visible:ring-[#EB5E25]"
                                                                        />
                                                                    </div>

                                                                    <div
                                                                        className="max-h-[180px] overflow-y-auto"
                                                                        onScroll={(e) => {
                                                                            const target = e.currentTarget;
                                                                            const isNearBottom = target.scrollTop + target.clientHeight >= target.scrollHeight - 20;

                                                                            if (isNearBottom && hasMoreWard && !loadingWard) {
                                                                                loadMoreWard();
                                                                            }
                                                                        }}
                                                                    >
                                                                        {isWardEmpty && !loadingWard ? (
                                                                            <div className="p-3 text-sm text-gray-400">
                                                                                Không tìm thấy phường / xã
                                                                            </div>
                                                                        ) : (
                                                                            wards.map((w) => {
                                                                                const isSelected = field.value === w.name;

                                                                                return (
                                                                                    <button
                                                                                        key={w.id}
                                                                                        type="button"
                                                                                        onClick={() => {
                                                                                            const currentWard = field.value;

                                                                                            field.onChange(w.name);
                                                                                            setSelectedWardId(w.id);
                                                                                            setSelectedWardCode(w.code ?? null);
                                                                                            setWardKeyword("");
                                                                                            setIsWardOpen(false);
                                                                                            setSelectedLocation(null);

                                                                                            if (currentWard !== w.name) {
                                                                                                form.setValue("address", "", {
                                                                                                    shouldDirty: true,
                                                                                                    shouldValidate: true,
                                                                                                });
                                                                                                form.clearErrors("address");
                                                                                            }
                                                                                        }}
                                                                                        className={`w-full px-3 py-2 text-left text-sm transition-colors ${
                                                                                            isSelected
                                                                                            ? "bg-[#FFF8F5] text-[#EB5E25]"
                                                                                            : "hover:bg-[#FFF8F5] text-[#0A0A0A]"
                                                                                        }`}
                                                                                    >
                                                                                        {w.name}
                                                                                    </button>
                                                                                );
                                                                            })
                                                                        )}

                                                                        {loadingWard && (
                                                                            <div className="p-3 text-center text-sm text-gray-400">
                                                                                Đang tải phường / xã...
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>

                                                        <FormMessage>{fieldState.error?.message}</FormMessage>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="address"
                                                render={({ field, fieldState }) => (
                                                    <FormItem>
                                                        <FormControl>
                                                            <div className="space-y-2">
                                                                <div className="relative">
                                                                    <div className="absolute left-3 top-1/2 z-20 -translate-y-1/2">
                                                                        <Image
                                                                            src={appImages.iconMapPinBlur}
                                                                            alt="map-pin"
                                                                            width={16}
                                                                            height={16}
                                                                        />
                                                                    </div>
                                                                    <Input
                                                                        {...field}
                                                                        maxLength={255}
                                                                        disabled={!selectedWard}
                                                                        placeholder="Địa chỉ cụ thể"
                                                                        onChange={(e) => {
                                                                            field.onChange(e.target.value);
                                                                            setSelectedLocation(null);
                                                                            form.clearErrors("address");
                                                                        }}
                                                                        onBlur={() => {
                                                                            field.onBlur();
                                                                            const value = field.value?.trim();
                                                                            if (value && !selectedLocation) {
                                                                                form.setError("address", {
                                                                                    type: "manual",
                                                                                    message: "Vui lòng chọn địa chỉ từ danh sách gợi ý.",
                                                                                });
                                                                            }
                                                                        }}
                                                                        className={`pl-9 h-10 rounded-[8px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] focus-visible:ring-[#EB5E25]
                                                                        ${fieldState.error ? "border-red-500" : "border-[#E5E5E5]"}`}
                                                                    />
                                                                </div>
                                                                <FormMessage />
                                                                <AddressMap
                                                                    value={field.value}
                                                                    province={form.watch("city")}
                                                                    ward={form.watch("ward")}
                                                                    provinceCode={selectedProvinceCode}
                                                                    wardCode={selectedWardCode}
                                                                    disabled={!selectedCityId || !selectedWard}
                                                                    onSelect={({ lat, lng, fullAddress, province, ward }) => {
                                                                        field.onChange(fullAddress);

                                                                        setSelectedLocation({
                                                                            lat: String(lat),
                                                                            long: String(lng),
                                                                            fullAddress,
                                                                        });

                                                                        if (province) {
                                                                            const matchedProvince = provinces.find(
                                                                            (item) =>
                                                                                String(item.code) === String(province.id) ||
                                                                                item.name === province.name ||
                                                                                item.name === province.fullName
                                                                            );

                                                                            form.setValue("city", matchedProvince?.name || province.fullName || province.name || "", {
                                                                            shouldDirty: true,
                                                                            shouldValidate: true,
                                                                            });

                                                                            setSelectedCityId(matchedProvince?.id ?? Number(province.id) ?? null);
                                                                            setSelectedProvinceCode(matchedProvince?.code ?? String(province.id));
                                                                        }

                                                                        if (ward) {
                                                                            form.setValue("ward", ward.name || ward.fullName || "", {
                                                                                shouldDirty: true,
                                                                                shouldValidate: true,
                                                                            });

                                                                            setSelectedWardId(Number(ward.id) || null);
                                                                            setSelectedWardCode(String(ward.id));
                                                                        }
                                                                        form.clearErrors(["city", "ward", "address"]);
                                                                        form.clearErrors("address");
                                                                    }}
                                                                    onReverseInvalid={(message) => {
                                                                        setSelectedLocation(null);
                                                                         form.setError("address", {
                                                                            type: "manual",
                                                                            message,
                                                                        });
                                                                    }}
                                                                />
                                                            </div>
                                                        </FormControl>
                                                        
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                        {isAuth && (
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
                                        )}
                                        {isAuth && (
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
                                        )}
                                    </form>
                                </Form>
                            </div>
                            <div className="shrink-0 px-6 py-4 bg-white">
                                <div className="flex justify-end gap-3">
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="h-10 px-5 rounded-[8px] border border-[#EB5E25] text-sm text-[#EB5E25]"
                                    >
                                        Hủy
                                    </button>
                                    <button
                                        type="submit"
                                        onClick={form.handleSubmit(onSubmit)}
                                        className="h-10 px-5 rounded-[8px] bg-[#EB5E25] text-sm text-white"
                                    >
                                        Lưu địa chỉ
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}