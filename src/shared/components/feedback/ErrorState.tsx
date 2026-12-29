"use client";

import { tmOptional } from "@/shared/utils/message.utils";
import { AlertTriangle, Lock, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { isForbiddenError, isNotFoundError } from "@/shared/api/errors";
import { AppButton } from "@/shared/components/data-display/AppButton";

interface ErrorStateProps {
  error?: unknown;
  errorSource?: unknown;
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export const ErrorState = ({
  error,
  errorSource,
  title,
  description,
  onRetry,
}: ErrorStateProps) => {
  const t = useTranslations("common");
  const actualError = errorSource ?? error;
  const forbidden = isForbiddenError(actualError);
  const notFound = !forbidden && isNotFoundError(actualError);

  if (forbidden) {
    return (
      <div className="border-border bg-card flex flex-col items-center justify-center rounded-2xl border px-6 py-16 text-center">
        <div className="bg-muted text-muted-foreground mb-4 flex size-14 items-center justify-center rounded-2xl">
          <Lock className="size-6" />
        </div>
        <h3 className="text-foreground text-base font-semibold">{t("forbiddenTitle")}</h3>
        <p className="text-muted-foreground mt-1.5 max-w-md text-sm">{t("forbiddenDescription")}</p>
      </div>
    );
  }

  return (
    <div className="border-destructive/20 bg-card flex flex-col items-center justify-center rounded-2xl border px-6 py-14 text-center">
      <div className="bg-destructive/10 text-destructive mb-3 flex size-12 items-center justify-center rounded-xl">
        <AlertTriangle className="size-6" />
      </div>
      <h3 className="text-foreground text-base font-semibold">
        {title ?? t(notFound ? "notFoundTitle" : "errorTitle")}
      </h3>
      <p className="text-muted-foreground mt-1 max-w-md text-sm">
        {tmOptional(description) ?? t(notFound ? "notFoundDescription" : "errorDescription")}
      </p>
      {Boolean(onRetry) && !notFound && (
        <div className="mt-4">
          <AppButton
            variant="outline"
            size="sm"
            onClick={onRetry}
            leftIcon={<RotateCcw className="size-3.5" />}
          >
            {t("retry")}
          </AppButton>
        </div>
      )}
    </div>
  );
};
