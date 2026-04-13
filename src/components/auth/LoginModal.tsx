"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Eye, EyeOff, Phone, Lock, XCircle } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState, store } from "@/redux/store/store";
import { getProfile, loginUser, updateCookie } from "@/redux/store/slices/auth/auth.action";
import { closeAuthModal } from "@/redux/store/slices/auth/authModal.reducer";
import { Alert, AlertDescription } from "../ui/alert";
import Image from "next/image";
import { appImages } from "@/constants/appInfo";
import { Button } from "../ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import { getCustomerRefFromUser } from "@/lib/analytics/customer-ref";
import { trackLogin } from "@/lib/analytics/ecommerce";

const loginSchema = z.object({
  phone: z
    .string()
    .regex(/^(03|05|07|08|09)\d{8}$/, "Số điện thoại không hợp lệ"),
  password: z.string().min(1, "Mật khẩu không được để trống"),
});

type LoginFormData = z.infer<typeof loginSchema>;

interface Props {
  isOpen: boolean;
  onSwitchRegister: () => void;
  onSwitchForgotPassword: () => void;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose, onSwitchRegister, onSwitchForgotPassword }: Props) {
  const [showPassword, setShowPassword] = useState(false);
  const { loading } = useSelector((state: RootState) => state.auth);
  const [msgError, setMsgError] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: "",
      password: "",
    },
  });
  const phone = form.watch("phone");
  const password = form.watch("password");

  const onSubmit = async (data: LoginFormData) => {
    try {
      await dispatch(loginUser(data));
      try {
        await dispatch(updateCookie());
      } catch (cookieError) {
        console.error(cookieError);
      }
      await dispatch(getProfile());
      const currentUser = store.getState().auth.user;
      const customerRef = getCustomerRefFromUser(currentUser);
      trackLogin({method: 'phone', }, customerRef);

      const redirect = searchParams.get("redirect");

      dispatch(closeAuthModal());

      if (redirect) {
        router.push(redirect);
        return;
      }

      router.refresh();
    } catch (e) {
      setMsgError(e);
    }
  };

  useEffect(() => {
      if (!isOpen) {
        form.reset()
        setMsgError("")
      }else {
        form.setFocus("phone");
      }
  }, [isOpen, form])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-40 bg-[rgba(0,0,0,0.5)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative bg-white rounded-[8px] w-[90%] md:w-[450px] p-6">
              <button
                className="absolute right-4 top-4 text-gray-600 w-4 h-4"
                onClick={onClose}
              >
                ✕
              </button>

              <div className="flex justify-center">
                <Image
                  src={appImages.logoMebiFarm}
                  alt="Mebi Farm"
                  width={64}
                  height={64}
                />
              </div>

              <Separator className="my-4 h-[2px]" />

              <h2 className="text-center text-lg font-bold mb-4 md:mb-6 leading-7">
                Đăng nhập
              </h2>

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-4"
                >
                  {msgError && (
                    <div className="h-[64px] flex items-start gap-3 border border-[#E5E5E5] bg-white px-4 py-3 rounded-[10px] shadow-sm">
                      <XCircle size={16} className="!text-[#DC2626] shrink-0" />
                      <p className="text-[#DC2626] text-sm leading-5">
                        {msgError}
                      </p>
                    </div>
                  )}
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field, fieldState }) => (
                      <FormItem >
                        <label className="block h-[14px] text-sm font-medium leading-[14px]">
                          Số điện thoại<span className="text-[#DC2626]">*</span>
                        </label>

                        <FormControl>
                          <div className="relative">
                            <div className="absolute left-3 top-3.5 h-4 w-4 z-10">
                              <Image 
                                src={appImages.iconPhoneLogin}
                                alt="icon-phone"
                                className="w-4 h-4"
                              />
                            </div>

                            <Input
                              {...field}
                              maxLength={10}
                              onChange={(e) => {
                                field.onChange(e.target.value.replace(/\D/g, ''))
                              }}
                              placeholder="Nhập số điện thoại"
                              className={`pl-9 h-10 border-[#E5E5E5] rounded-[8px] focus-visible:ring-[#EB5E25] focus-visible:border-[#EB5E25] text-[#0A0A0A] placeholder:text-[#737373] 
                                ${fieldState.error || msgError ? "border-[#DC2626]" : ""}
                                `}
                            />
                          </div>
                        </FormControl>

                        <FormMessage className="text-[#DC2626] leading-5 font-normal" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field, fieldState }) => (
                      <FormItem>
                        <div className="flex justify-between items-center">
                          <label className="block h-[14px] text-sm font-medium leading-[14px]">
                            Mật khẩu<span className="text-[#DC2626]">*</span>
                          </label>

                          <button
                            type="button"
                            className="text-sm text-[#3B82F6] font-nunito  cursor-pointer hover:opacity-85 font-medium h-[14px] leading-[14px]"
                            onClick={onSwitchForgotPassword}
                          >
                            Quên mật khẩu?
                          </button>
                        </div>

                        <FormControl>
                          <div className="relative">
                            <div className="absolute left-3 top-3.5 h-4 w-4 z-10">
                              <Image 
                                src={appImages.iconLock}
                                alt="icon-phone"
                                className="w-4 h-4"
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
                              className={`pl-9 pr-9 h-10 rounded-[8px] focus-visible:ring-[#EB5E25] focus-visible:border-[#EB5E25] text-[#0A0A0A] placeholder:text-[#737373] ${
                                fieldState.error || msgError ? "border-[#DC2626]" : "border-[#E5E5E5]"
                              }`}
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

                        <FormMessage className="text-[#DC2626] leading-5 font-normal"/>
                      </FormItem>
                    )}
                  />
                  {/* {msgError && <p className="text-red-500 text-sm">{msgError}</p>} */}
                  <Button
                    type="submit"
                    loading={loading}
                    disabled={!phone || phone.length !== 10 || !password}
                    className="w-full h-8 md:h-10 bg-[#EB5E25] hover:bg-[#EB5E25] cursor-pointer hover:opacity-85 text-[#FAFAFA] font-nunito font-medium text-xs md:text-sm"
                  >
                    Đăng nhập
                  </Button>
                </form>
              </Form>

              <p className="text-center text-sm text-[#0A0A0A] font-nunito font-normal mt-5 leading-5">
                Chưa có tài khoản?{" "}
                <span className="text-[#EB5E25] font-medium cursor-pointer hover:opacity-85" onClick={onSwitchRegister}>
                  Đăng ký ngay
                </span>
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}