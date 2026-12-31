import { Suspense } from "react";
import { cookies } from "next/headers";
import { LoginSkeleton, LoginView } from "@/features/auth";
import { LOGIN_EMAIL_COOKIE_NAME } from "@/shared/auth/auth.types";

export default async function LoginPage() {
  const rememberedEmail = (await cookies()).get(LOGIN_EMAIL_COOKIE_NAME)?.value;

  return (
    <Suspense fallback={<LoginSkeleton />}>
      <LoginView rememberedEmail={rememberedEmail} />
    </Suspense>
  );
}
