"use client";

import { useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ThemeProvider } from "next-themes";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { ConfirmProvider } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { Toaster } from "@/shared/ui/sonner";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { PointerClickRipple } from "../_components/PointerClickRipple";
import { ActiveLocaleSync } from "./ActiveLocaleSync";
import { LocaleSwitchProvider } from "./LocaleSwitchProvider";

export const AppProviders = ({ children }: { children: ReactNode }) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <QueryClientProvider client={queryClient}>
        <LocaleSwitchProvider>
          <NuqsAdapter>
            <TooltipProvider delayDuration={200}>
              <ConfirmProvider>
                <ActiveLocaleSync>{children}</ActiveLocaleSync>
                <Toaster richColors position="top-right" />
                <PointerClickRipple />
              </ConfirmProvider>
            </TooltipProvider>
          </NuqsAdapter>
        </LocaleSwitchProvider>
        {ENV.IS_LOCAL && <ReactQueryDevtools initialIsOpen={false} />}
      </QueryClientProvider>
    </ThemeProvider>
  );
};
