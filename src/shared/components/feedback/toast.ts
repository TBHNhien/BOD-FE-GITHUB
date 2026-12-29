import { toast as sonnerToast } from "sonner";
import { tl } from "@/shared/utils/literal.utils";

export const toast = {
  success: (message: string, description?: string) =>
    sonnerToast.success(tl(message), description ? { description: tl(description) } : undefined),
  /** Same `id`: the new toast replaces the one on screen instead of stacking. */
  error: (message: string, description?: string, id?: string) =>
    sonnerToast.error(
      tl(message),
      description || id ? { description: description && tl(description), id } : undefined,
    ),
  warning: (message: string, description?: string) =>
    sonnerToast.warning(tl(message), description ? { description: tl(description) } : undefined),
  info: (message: string, description?: string) =>
    sonnerToast.info(tl(message), description ? { description: tl(description) } : undefined),
};
