import { toast as sonnerToast } from "sonner";
import { tm } from "@/shared/utils/message.utils";

export const toast = {
  success: (message: string, description?: string) =>
    sonnerToast.success(tm(message), description ? { description: tm(description) } : undefined),
  /** Same `id`: the new toast replaces the one on screen instead of stacking. */
  error: (message: string, description?: string, id?: string) =>
    sonnerToast.error(
      tm(message),
      description || id ? { description: description && tm(description), id } : undefined,
    ),
  warning: (message: string, description?: string) =>
    sonnerToast.warning(tm(message), description ? { description: tm(description) } : undefined),
  info: (message: string, description?: string) =>
    sonnerToast.info(tm(message), description ? { description: tm(description) } : undefined),
};
