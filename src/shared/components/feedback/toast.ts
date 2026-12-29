import { toast as sonnerToast } from "sonner";

export const toast = {
  success: (message: string, description?: string) =>
    sonnerToast.success(message, description ? { description } : undefined),
  /** Same `id`: the new toast replaces the one on screen instead of stacking. */
  error: (message: string, description?: string, id?: string) =>
    sonnerToast.error(message, description || id ? { description, id } : undefined),
  warning: (message: string, description?: string) =>
    sonnerToast.warning(message, description ? { description } : undefined),
  info: (message: string, description?: string) =>
    sonnerToast.info(message, description ? { description } : undefined),
};
