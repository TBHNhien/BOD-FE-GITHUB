"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck, Sparkles, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { resetLogoutGuard } from "@/shared/api/http-client";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { AppButton, BrandMark, InputField, SelectField } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { loginSchema, type LoginFormValues } from "../schemas/login.schema";
import { loginWithCredentials } from "../services/auth.service";

interface LoginViewProps {
  isMockAuth?: boolean;
}

export const LoginView = ({ isMockAuth = false }: LoginViewProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tAuth = useTranslations("auth");
  const tCommon = useTranslations("common");
  const setUser = useAuthStore((s) => s.setUser);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: isMockAuth
      ? {
          email: "thinh.truong@mebisoft.vn",
          password: "mebisoft2026",
          roleKey: "bod",
        }
      : {
          email: "",
          password: "",
        },
  });

  const roleOptions = [
    { value: "bod", label: tCommon("roleBod") },
    { value: "viewer", label: tCommon("roleViewer") },
  ];

  const handleLocalAutofill = () => {
    form.reset(
      {
        email: "root@mebisoft.vn",
        password: "Admin@2026",
      },
      { keepDefaultValues: false },
    );
  };

  const { submitForm, isPending } = useFormAction({
    form,
    action: loginWithCredentials,
    successMessage: tAuth("loginSuccess"),
    onSuccess: (user) => {
      resetLogoutGuard();
      setUser(user);
      const redirectTarget = searchParams.get("redirect") || PATHS.HOME;
      router.replace(redirectTarget);
      router.refresh();
    },
  });

  return (
    <div className="border-border bg-card w-full max-w-md rounded-3xl border p-8 shadow-md">
      <div className="mb-6 flex flex-col items-center text-center">
        <BrandMark width={154} height={40} />
        <p className="text-muted-foreground mt-1.5 text-xs font-medium whitespace-nowrap">
          {tCommon("brandSubtitle")}
        </p>

        <h1 className="text-foreground mt-6 text-xl font-bold tracking-tight">{tAuth("title")}</h1>
        <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">{tAuth("subtitle")}</p>
      </div>

      {isMockAuth && (
        <div className="border-border/80 text-muted-foreground mb-5 flex items-start gap-2.5 border-y py-3 text-xs leading-relaxed">
          <Sparkles className="text-primary mt-0.5 size-4 shrink-0" />
          <span>{tAuth("demoHint")}</span>
        </div>
      )}

      {!isMockAuth && ENV.IS_LOCAL && (
        <div className="mb-4 flex justify-end">
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            leftIcon={<Zap className="text-warning size-3.5" />}
            onClick={handleLocalAutofill}
          >
            {tCommon("autofill")}
          </AppButton>
        </div>
      )}

      <FormProvider {...form}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitForm();
          }}
          className="space-y-4"
        >
          <InputField<LoginFormValues>
            name="email"
            type="email"
            autoComplete="email"
            placeholder={tAuth("emailPlaceholder")}
            label={tAuth("email")}
            className="h-10"
            required
          />
          <InputField<LoginFormValues>
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder={tAuth("passwordPlaceholder")}
            label={tAuth("password")}
            className="h-10"
            required
          />

          {isMockAuth && (
            <SelectField<LoginFormValues>
              name="roleKey"
              label={tCommon("switchRoleDemo")}
              options={roleOptions}
            />
          )}

          <AppButton
            type="submit"
            loading={isPending}
            leftIcon={<ShieldCheck className="size-4" />}
            className="mt-2 h-10 w-full font-semibold"
          >
            {tAuth("loginButton")}
          </AppButton>
        </form>
      </FormProvider>
    </div>
  );
};
