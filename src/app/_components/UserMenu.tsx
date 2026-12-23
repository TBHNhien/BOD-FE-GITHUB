"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { ChevronDown, Globe, LogOut } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi, handleApiResponse } from "@/shared/api/handle-api";
import { prepareForLogout } from "@/shared/api/http-client";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { Skeleton, toast, TruncatedText } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

export const useSwitchLocale = () => {
  const router = useRouter();
  const locale = useLocale();

  return async () => {
    const nextLocale = locale === "vi" ? "en" : "vi";
    const res = await callApi(ApiRouters.LOCALE.SET, { locale: nextLocale }, "post");
    if (handleApiResponse(res, { showSuccess: false })) router.refresh();
  };
};

/** Menu tài khoản dùng chung cho thanh trên desktop và mobile/tablet. */
export const UserMenu = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const locale = useLocale();
  const switchLocale = useSwitchLocale();
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const tAuth = useTranslations("auth");
  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  const handleLogout = async () => {
    await prepareForLogout();
    let serverRevoked = true;
    let logoutMessage = "";

    try {
      const res = await callApi<{ serverRevoked?: boolean }>(
        ApiRouters.AUTH.LOGOUT,
        undefined,
        "post",
      );
      logoutMessage = res.message;
      if (!res.result || res.data?.serverRevoked === false) serverRevoked = false;
    } catch {
      serverRevoked = false;
    }

    clearAuth();
    queryClient.clear();

    if (serverRevoked) {
      toast.success(tAuth("logoutSuccess"));
    } else {
      toast.warning(logoutMessage || tAuth("logoutUnconfirmed"));
    }

    router.replace(PATHS.AUTH.LOGIN);
    router.refresh();
  };

  const roleLabel = user?.roleName || tNav("userRole");
  const initials = user?.initials ?? "MB";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Account menu"
          className="focus-visible:ring-ring/50 hover:bg-muted/60 flex cursor-pointer items-center gap-2.5 rounded-full text-left outline-none focus-visible:ring-2 lg:py-1 lg:pr-2 lg:pl-1"
        >
          {user?.avatarUrl ? (
            <Image
              src={user.avatarUrl}
              alt={user.fullName}
              width={40}
              height={40}
              unoptimized
              className="size-9 shrink-0 rounded-full object-cover shadow-2xs lg:size-10"
            />
          ) : (
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#199e68] to-[#0a754a] text-xs font-bold text-white shadow-2xs lg:size-10">
              {initials}
            </span>
          )}
          <span className="hidden max-w-44 min-w-0 leading-tight xl:block">
            {user ? (
              <>
                <TruncatedText
                  lines={1}
                  text={user.fullName}
                  className="text-foreground text-sm font-semibold"
                />
                <TruncatedText
                  lines={1}
                  text={roleLabel}
                  className="text-muted-foreground text-xs"
                />
              </>
            ) : (
              <span className="block space-y-1.5 py-0.5">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="h-3 w-20" />
              </span>
            )}
          </span>
          <ChevronDown className="text-muted-foreground hidden size-4 shrink-0 lg:block" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        {user && (
          <>
            <div className="px-2 py-1.5">
              <TruncatedText
                lines={1}
                text={user.fullName}
                className="text-foreground text-xs font-semibold"
              />
              {user.email && (
                <TruncatedText
                  lines={1}
                  text={user.email}
                  className="text-muted-foreground text-xs"
                />
              )}
            </div>
            <DropdownMenuSeparator />
          </>
        )}
        {/* Dưới lg không có nút ngôn ngữ riêng trên thanh trên nên đặt trong menu này. */}
        <DropdownMenuItem
          onClick={() => void switchLocale()}
          className="cursor-pointer gap-2 text-xs lg:hidden"
        >
          <Globe className="size-3.5" />
          {tCommon("language")}
          <span className="ml-auto font-mono font-semibold uppercase">{locale}</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          variant="destructive"
          onClick={() => void handleLogout()}
          className="mt-2 cursor-pointer gap-2 text-xs lg:mt-0"
        >
          <LogOut className="size-3.5" />
          {tCommon("logout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
