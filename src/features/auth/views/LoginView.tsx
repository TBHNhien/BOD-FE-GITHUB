"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Check, KeyRound, ShieldCheck, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { resetLogoutGuard } from "@/shared/api/http-client";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { AppButton, BrandMark, InputField } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { cn } from "@/shared/utils/cn";
import { RippleSubmitButton } from "../components/RippleSubmitButton";
import {
  changePasswordSchema,
  loginSchema,
  type ChangePasswordFormValues,
  type LoginFormValues,
} from "../schemas/login.schema";
import { changePasswordWithCredentials, loginWithCredentials } from "../services/auth.service";
import "../styles/auth-card.css";

type AuthMode = "login" | "changePassword";

const RIM_Z_OFFSETS = [-4, -2, 0, 2, 4] as const;
const FLIP_DURATION_MS = 1000; // khớp --auth-flip-duration trong auth-card.css

export const LoginView = ({ rememberedEmail = "" }: { rememberedEmail?: string }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tAuth = useTranslations("auth");
  const tCommon = useTranslations("common");
  const setUser = useAuthStore((s) => s.setUser);

  const [mode, setMode] = useState<AuthMode>("login");
  const [isFlipping, setIsFlipping] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const flipTimerRef = useRef<number | null>(null);

  const isChangePassword = mode === "changePassword";

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: rememberedEmail, password: "" },
  });

  const changePasswordForm = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      email: "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
    };
  }, []);

  const switchMode = (nextMode: AuthMode) => {
    if (nextMode === mode) {
      return;
    }
    setMode(nextMode);
    setIsFlipping(true);
    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
    }
    flipTimerRef.current = window.setTimeout(() => {
      setIsFlipping(false);
      flipTimerRef.current = null;
    }, FLIP_DURATION_MS);
  };

  const handleLocalAutofill = () => {
    if (isChangePassword) {
      switchMode("login");
    }
    loginForm.reset(
      {
        email: "root@mebisoft.vn",
        password: "Admin@2026",
      },
      { keepDefaultValues: false },
    );
  };

  const { submitForm: submitLogin, isPending: isLoggingIn } = useFormAction({
    form: loginForm,
    action: (values) => loginWithCredentials({ ...values, rememberMe }),
    successMessage: tAuth("loginSuccess"),
    onSuccess: (user) => {
      resetLogoutGuard();
      setUser(user);
      const redirectTarget = searchParams.get("redirect") || PATHS.HOME;
      router.replace(redirectTarget);
      router.refresh();
    },
  });

  const { submitForm: submitChangePassword, isPending: isChangingPassword } = useFormAction({
    form: changePasswordForm,
    action: changePasswordWithCredentials,
    onSuccess: () => {
      const usedEmail = changePasswordForm.getValues("email").trim();
      changePasswordForm.reset({
        email: "",
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      if (usedEmail) {
        loginForm.setValue("email", usedEmail, { shouldValidate: false });
      }
      loginForm.setValue("password", "", { shouldValidate: false });
      switchMode("login");
    },
  });

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-5 sm:gap-6">
      <header className="flex flex-col items-center gap-3 text-center">
        <BrandMark width={176} />
        <div aria-hidden="true" className="flex items-center gap-2.5">
          <span className="via-border to-border/80 h-px w-14 bg-linear-to-r from-transparent" />
          <span className="bg-primary/70 size-1.5 rotate-45 rounded-xs" />
          <span className="from-border/80 via-border h-px w-14 bg-linear-to-r to-transparent" />
        </div>
      </header>

      <div
        className="auth-card-stage relative w-full"
        data-flipping={isFlipping ? "true" : "false"}
      >
        {/* Bóng đổ cùng hình thẻ, lệch dưới-trái như video; phần dưới thẻ hiện xuyên kính để lộ chất kính. */}
        <div
          aria-hidden="true"
          className="auth-card-shadow pointer-events-none absolute inset-0 rounded-3xl blur-xl"
        />

        <div
          aria-hidden="true"
          className="auth-card-glass-lens pointer-events-none absolute inset-0 rounded-3xl"
        />

        <div className="auth-card-perspective relative w-full">
          <div data-mode={mode} className="auth-card-rotor relative grid w-full rounded-3xl">
            {RIM_Z_OFFSETS.map((z) => (
              <div
                key={z}
                aria-hidden="true"
                className="auth-card-rim"
                style={{ transform: `translateZ(${z}px)` }}
              />
            ))}

            {/* Mặt trước: Đăng nhập */}
            <section
              aria-label={tAuth("loginHeading")}
              aria-hidden={isChangePassword}
              inert={isChangePassword}
              className="auth-card-face auth-card-face-front col-start-1 row-start-1 flex w-full flex-col justify-center rounded-[inherit] p-6 sm:p-8"
            >
              <div className="relative z-10 w-full">
                <h1 className="text-foreground mb-6 text-center text-2xl font-bold tracking-tight">
                  {tAuth("loginHeading")}
                </h1>

                <FormProvider {...loginForm}>
                  <form
                    noValidate
                    onSubmit={(event) => {
                      event.preventDefault();
                      submitLogin();
                    }}
                    className="space-y-4"
                  >
                    <InputField<LoginFormValues>
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder={tAuth("emailPlaceholder")}
                      label={tAuth("email")}
                      className="auth-glass-input h-10 rounded-full px-4"
                      required
                    />
                    <InputField<LoginFormValues>
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      placeholder={tAuth("passwordPlaceholder")}
                      label={tAuth("password")}
                      className="auth-glass-input h-10 rounded-full px-4"
                      required
                    />

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <label className="group inline-flex cursor-pointer items-center gap-2 select-none">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(event) => setRememberMe(event.target.checked)}
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={cn(
                            "peer-focus-visible:ring-ring flex size-4 items-center justify-center rounded-xs border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2",
                            rememberMe
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-input bg-card/60 text-transparent",
                          )}
                        >
                          <Check className="size-3 stroke-3" />
                        </span>
                        <span className="text-foreground/80 group-hover:text-foreground text-xs font-medium transition-colors">
                          {tAuth("rememberMe")}
                        </span>
                      </label>

                      <AppButton
                        type="button"
                        variant="outline"
                        size="sm"
                        leftIcon={<KeyRound className="text-primary size-3.5" />}
                        onClick={() => switchMode("changePassword")}
                        className="auth-glass-pill text-foreground h-8 rounded-full px-3.5 text-xs font-semibold"
                      >
                        {tAuth("switchToChangePassword")}
                      </AppButton>
                    </div>

                    <div className="pt-1.5">
                      <RippleSubmitButton
                        className="h-12"
                        loading={isLoggingIn}
                        leftIcon={<ShieldCheck className="size-4" />}
                      >
                        {tAuth("loginButton")}
                      </RippleSubmitButton>
                    </div>
                  </form>
                </FormProvider>
              </div>
            </section>

            {/* Mặt sau: Đổi mật khẩu */}
            <section
              aria-label={tAuth("changePasswordHeading")}
              aria-hidden={!isChangePassword}
              inert={!isChangePassword}
              className="auth-card-face auth-card-face-back col-start-1 row-start-1 flex w-full flex-col justify-center rounded-[inherit] p-6 sm:p-8"
            >
              <div className="relative z-10 w-full">
                <h2 className="text-foreground mb-5 text-center text-2xl font-bold tracking-tight">
                  {tAuth("changePasswordHeading")}
                </h2>

                <FormProvider {...changePasswordForm}>
                  <form
                    onSubmit={(event) => {
                      event.preventDefault();
                      submitChangePassword();
                    }}
                    className="space-y-3.5"
                  >
                    <InputField<ChangePasswordFormValues>
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder={tAuth("emailPlaceholder")}
                      label={tAuth("email")}
                      className="auth-glass-input h-10 rounded-full px-4"
                      required
                    />
                    <InputField<ChangePasswordFormValues>
                      name="currentPassword"
                      type="password"
                      autoComplete="current-password"
                      placeholder={tAuth("currentPasswordPlaceholder")}
                      label={tAuth("currentPassword")}
                      className="auth-glass-input h-10 rounded-full px-4"
                      required
                    />
                    <InputField<ChangePasswordFormValues>
                      name="newPassword"
                      type="password"
                      autoComplete="new-password"
                      placeholder={tAuth("newPasswordPlaceholder")}
                      label={tAuth("newPassword")}
                      className="auth-glass-input h-10 rounded-full px-4"
                      required
                    />
                    <InputField<ChangePasswordFormValues>
                      name="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      placeholder={tAuth("confirmPasswordPlaceholder")}
                      label={tAuth("confirmPassword")}
                      className="auth-glass-input h-10 rounded-full px-4"
                      required
                    />

                    <div className="pt-0.5">
                      <AppButton
                        type="button"
                        variant="outline"
                        size="sm"
                        leftIcon={<ArrowLeft className="text-primary size-3.5" />}
                        onClick={() => switchMode("login")}
                        className="auth-glass-pill text-foreground h-8 rounded-full px-3.5 text-xs font-semibold"
                      >
                        {tAuth("backToLoginPrompt")}
                      </AppButton>
                    </div>

                    <div className="pt-1">
                      <RippleSubmitButton
                        loading={isChangingPassword}
                        leftIcon={<KeyRound className="size-4" />}
                      >
                        {tAuth("changePasswordButton")}
                      </RippleSubmitButton>
                    </div>
                  </form>
                </FormProvider>
              </div>
            </section>
          </div>
        </div>
      </div>

      {ENV.IS_LOCAL && (
        <AppButton
          type="button"
          variant="outline"
          size="sm"
          leftIcon={<Zap className="text-warning size-3.5" />}
          onClick={handleLocalAutofill}
        >
          {tCommon("autofill")}
        </AppButton>
      )}
    </div>
  );
};
