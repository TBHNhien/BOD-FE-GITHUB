import { z } from "zod";
import { USER_AI_PERMISSION_CODES } from "@/shared/config/user-ai-permissions";

const codeSchema = z.enum(USER_AI_PERMISSION_CODES);

export const userAiPermissionsPayloadSchema = z.object({
  permissionCodes: z.array(codeSchema).refine((codes) => new Set(codes).size === codes.length),
});

export const userAiPermissionsResponseSchema = z
  .object({
    userId: z.number().int().positive(),
    isSuperAdministrator: z.boolean(),
    hasAiChat: z.boolean(),
    assignedCodes: z.array(codeSchema),
    permissions: z
      .array(
        z.object({
          code: codeSchema,
          name: z.string(),
          nameEn: z.string(),
          module: z.literal("Ai"),
          moduleName: z.string(),
          moduleNameEn: z.string(),
          isAssigned: z.boolean(),
        }),
      )
      .length(USER_AI_PERMISSION_CODES.length),
  })
  .refine((data) => {
    const codes = new Set(data.permissions.map((item) => item.code));
    const assigned = new Set(data.assignedCodes);
    return (
      codes.size === USER_AI_PERMISSION_CODES.length &&
      assigned.size === data.assignedCodes.length &&
      (data.isSuperAdministrator ||
        data.permissions.every((item) => item.isAssigned === assigned.has(item.code)))
    );
  });

export type UserAiPermissionsResponse = z.infer<typeof userAiPermissionsResponseSchema>;
export type UserAiPermissionsPayload = z.infer<typeof userAiPermissionsPayloadSchema>;

export const userAiPermissionsFormSchema = z.object({
  assignments: z
    .array(z.object({ code: codeSchema, enabled: z.boolean() }))
    .length(USER_AI_PERMISSION_CODES.length)
    .refine((items) => new Set(items.map((item) => item.code)).size === items.length),
});

export type UserAiPermissionsFormValues = z.infer<typeof userAiPermissionsFormSchema>;

export const toUserAiPermissionsForm = (
  response: UserAiPermissionsResponse,
): UserAiPermissionsFormValues => ({
  assignments: response.permissions.map((item) => ({
    code: item.code,
    enabled: response.isSuperAdministrator || item.isAssigned,
  })),
});

export const toUserAiPermissionsPayload = (
  values: UserAiPermissionsFormValues,
): UserAiPermissionsPayload => ({
  permissionCodes: values.assignments.filter((item) => item.enabled).map((item) => item.code),
});
