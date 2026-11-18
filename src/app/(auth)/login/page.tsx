import { Suspense } from "react";
import { LoginView } from "@/features/auth";
import { getServerEnv } from "@/shared/config/env";

export default function LoginPage() {
  const { IS_BACKEND_AUTH } = getServerEnv();

  return (
    <Suspense fallback={null}>
      <LoginView isMockAuth={!IS_BACKEND_AUTH} />
    </Suspense>
  );
}
