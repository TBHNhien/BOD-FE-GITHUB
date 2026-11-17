import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { AuthUser } from "@/shared/auth/auth.types";
import type { LoginFormValues } from "../schemas/login.schema";

export const loginWithCredentials = (payload: LoginFormValues) =>
  callApi<AuthUser>(ApiRouters.AUTH.LOGIN, payload, "post");
