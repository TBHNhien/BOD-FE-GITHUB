import { Suspense } from "react";
import { LoginSkeleton, LoginView } from "@/features/auth";

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginSkeleton />}>
      <LoginView />
    </Suspense>
  );
}
