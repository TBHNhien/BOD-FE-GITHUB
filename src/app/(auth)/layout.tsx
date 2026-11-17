import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="via-background dark:via-background flex min-h-dvh items-center justify-center bg-gradient-to-br from-emerald-50/70 to-orange-50/50 p-4 dark:from-slate-950 dark:to-slate-900">
      {children}
    </div>
  );
}
