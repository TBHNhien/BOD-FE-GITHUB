"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { appImages } from "@/constants/appInfo";
import { getCustomerRefFromUser } from "@/lib/analytics/customer-ref";
import { trackLogin } from "@/lib/analytics/ecommerce";
import { getProfile, loginUser, updateCookie } from "@/redux/store/slices/auth/auth.action";
import { closeAuthModal } from "@/redux/store/slices/auth/authModal.reducer";
import { AppDispatch, RootState, store } from "@/redux/store/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, EyeOff, XCircle, Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { z } from "zod";
import { Button } from "../ui/button";
import { signIn } from "next-auth/react";
import { SSO_PROVIDERS } from "@/redux/store/slices/auth/type";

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
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [isFacebookLoading, setIsFacebookLoading] = useState(false)
  const [msgError, setMsgError] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const tempPhone = useSelector((state: RootState) => state.authModal.tempPhone);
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

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true)
    try {
      await signIn(SSO_PROVIDERS.GOOGLE)
    } catch (error) {
      console.error(error)
      setIsGoogleLoading(false)
    }
  }

  const handleFacebookSignIn = async () => {
    setIsFacebookLoading(true)
    try {
      await signIn(SSO_PROVIDERS.FACEBOOK)
    } catch (error) {
      console.error(error)
      setIsFacebookLoading(false)
    }
  }

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true)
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

      const affiliateStatus = store.getState().auth.affiliate.status;
      if (affiliateStatus === 'Active') {
        router.push('/affiliate');
        return;
      }

      if (redirect) {
        router.push(redirect);
        return;
      }

      router.refresh();
    } catch (e) {
      setMsgError(e);
    } finally{
      setIsLoading(false)
    }
  };

  useEffect(() => {
      if (!isOpen) {
        form.reset()
        setMsgError("")
        setIsGoogleLoading(false)
        setIsFacebookLoading(false)
      }else {
        if (tempPhone) {
          form.setValue("phone", tempPhone)
        }
        form.setFocus("phone");
      }
  }, [isOpen, form, tempPhone])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-[100] bg-[rgba(0,0,0,0.5)]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />

          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center"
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
                    <div className="h-fit flex items-start gap-3 border border-[#E5E5E5] bg-white px-4 py-3 rounded-[10px] shadow-sm">
                      <XCircle size={16} className="!text-[#DC2626] shrink-0 mt-[1px]" />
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
                    loading={isLoading}
                    disabled={!phone || phone.length !== 10 || !password}
                    className="w-full h-8 md:h-10 bg-[#EB5E25] hover:bg-[#EB5E25] cursor-pointer hover:opacity-85 text-[#FAFAFA] font-nunito font-medium text-xs md:text-sm"
                  >
                    Đăng nhập
                  </Button>
                </form>
              </Form>

              <div className="flex items-center my-4">
                <div className="flex-1 border-t border-[#E5E5E5]"></div>
                <span className="px-4 text-sm text-[#737373] font-nunito">Hoặc</span>
                <div className="flex-1 border-t border-[#E5E5E5]"></div>
              </div>

              <div className="flex gap-3 mb-5">
                <Button
                  type="button"
                  variant="outline"
                  disabled={isLoading || isGoogleLoading || isFacebookLoading}
                  className="w-full h-10 border-[#E5E5E5] font-medium cursor-pointer hover:bg-transparent hover:text-[#0A0A0A] hover:border-[#D4D4D4] flex items-center justify-center"
                  onClick={handleGoogleSignIn}
                >
                  {isGoogleLoading ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#EB5E25]" />
                  ) : (
                    <Image
                      src={appImages.iconLoginGoogle}
                      alt="Google"
                      width={24}
                      height={24}
                      className="mr-2"
                    />
                  )}
                  Google
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={isLoading || isGoogleLoading || isFacebookLoading}
                  className="w-full h-10 border-[#E5E5E5] font-medium cursor-pointer hover:bg-transparent hover:text-[#0A0A0A] hover:border-[#D4D4D4] flex items-center justify-center"
                  onClick={handleFacebookSignIn}
                >
                  {isFacebookLoading ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#EB5E25]" />
                  ) : (
                    <Image
                      src={appImages.iconLoginFacebook}
                      alt="Facebook"
                      width={24}
                      height={24}
                      className="mr-2"
                    />
                  )}
                  Facebook
                </Button>
              </div>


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