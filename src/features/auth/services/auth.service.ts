import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { AuthUser } from "@/shared/auth/auth.types";
import type { ChangePasswordFormValues, LoginFormValues } from "../schemas/login.schema";

export const loginWithCredentials = (payload: LoginFormValues & { rememberMe: boolean }) =>
  callApi<AuthUser>(ApiRouters.AUTH.LOGIN, payload, "post");

export const changePasswordWithCredentials = (payload: ChangePasswordFormValues) =>
  callApi<null>(ApiRouters.AUTH.CHANGE_PASSWORD, payload, "post");
