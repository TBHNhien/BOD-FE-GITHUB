"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { AppButton, InputField, SelectField } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { loginSchema, type LoginFormValues } from "../schemas/login.schema";
import { loginWithCredentials } from "../services/auth.service";

export const LoginView = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tAuth = useTranslations("auth");
  const tCommon = useTranslations("common");
  const setUser = useAuthStore((s) => s.setUser);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "thinh.truong@mebisoft.vn",
      password: "mebisoft2026",
      roleKey: "bod",
    },
  });

  const roleOptions = [
    { value: "bod", label: tCommon("roleBod") },
    { value: "viewer", label: tCommon("roleViewer") },
  ];

  const { submitForm, isPending } = useFormAction({
    form,
    action: loginWithCredentials,
    successMessage: tAuth("loginSuccess"),
    onSuccess: (user) => {
      setUser(user);
      const redirectTarget = searchParams.get("redirect") || PATHS.HOME;
      router.push(redirectTarget);
      router.refresh();
    },
  });

  return (
    <div className="border-border bg-card w-full max-w-md rounded-3xl border p-8 shadow-lg">
      <div className="mb-6 text-center">
        <div className="text-brand text-3xl font-extrabold tracking-tight">Mebisoft</div>
        <p className="text-muted-foreground mt-1 text-xs font-medium">{tCommon("brandSubtitle")}</p>
        <h1 className="text-foreground mt-5 text-xl font-bold">{tAuth("title")}</h1>
        <p className="text-muted-foreground mt-1 text-xs">{tAuth("subtitle")}</p>
      </div>

      <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-3 text-xs text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
        <Sparkles className="mt-0.5 size-4 shrink-0 text-emerald-600" />
        <span>{tAuth("demoHint")}</span>
      </div>

      <FormProvider {...form}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitForm();
          }}
          className="space-y-4"
        >
          <InputField<LoginFormValues> name="email" type="email" label={tAuth("email")} required />
          <InputField<LoginFormValues>
            name="password"
            type="password"
            label={tAuth("password")}
            required
          />
          <SelectField<LoginFormValues>
            name="roleKey"
            label={tCommon("switchRoleDemo")}
            options={roleOptions}
          />

          <AppButton
            type="submit"
            loading={isPending}
            leftIcon={<ShieldCheck className="size-4" />}
            className="mt-2 h-10 w-full"
          >
            {tAuth("loginButton")}
          </AppButton>
        </form>
      </FormProvider>
    </div>
  );
};
