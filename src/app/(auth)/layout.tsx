import type { ReactNode } from "react";
import { AuthBackdrop } from "@/app/_components/AuthBackdrop";
import { ThemeToggle } from "@/shared/components";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-background relative flex min-h-dvh items-center justify-center overflow-x-hidden px-4 py-8 sm:p-6">
      <AuthBackdrop />
      <div className="absolute top-4 right-4 z-20 sm:top-6 sm:right-6">
        <ThemeToggle />
      </div>
      <div className="relative z-10 flex w-full justify-center">{children}</div>
    </div>
  );
}
