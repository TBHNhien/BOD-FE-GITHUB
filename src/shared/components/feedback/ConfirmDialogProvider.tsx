"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/ui/alert-dialog";
import { AppButton } from "@/shared/components/data-display/AppButton";

export interface ConfirmDestructiveOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => Promise<void> | void;
}

interface ConfirmContextValue {
  confirmDestructive: (options: ConfirmDestructiveOptions) => void;
}

const ConfirmContext = createContext<ConfirmContextValue | null>(null);

export const ConfirmProvider = ({ children }: { children: ReactNode }) => {
  const t = useTranslations("common");
  const [dialogOptions, setDialogOptions] = useState<ConfirmDestructiveOptions | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const confirmDestructive = useCallback((options: ConfirmDestructiveOptions) => {
    setDialogOptions(options);
    setIsOpen(true);
  }, []);

  const handleConfirm = async () => {
    if (!dialogOptions) return;
    setIsPending(true);
    try {
      await dialogOptions.onConfirm();
      setIsOpen(false);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <ConfirmContext.Provider value={{ confirmDestructive }}>
      {children}
      <AlertDialog
        open={isOpen}
        onOpenChange={(open) => {
          if (!open && !isPending) {
            setIsOpen(false);
          }
        }}
      >
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>{dialogOptions?.title ?? t("confirmDeleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription>
              {dialogOptions?.description ?? t("confirmDeleteDescription")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>
              {dialogOptions?.cancelText ?? t("cancel")}
            </AlertDialogCancel>
            <AppButton
              variant="destructive"
              loading={isPending}
              onClick={() => void handleConfirm()}
            >
              {dialogOptions?.confirmText ?? t("confirmOk")}
            </AppButton>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ConfirmContext.Provider>
  );
};

export const useConfirm = (): ConfirmContextValue => {
  const ctx = useContext(ConfirmContext);
  if (!ctx) {
    throw new Error("useConfirm must be used inside ConfirmProvider");
  }
  return ctx;
};
