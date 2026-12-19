"use client";

import { useState } from "react";
import { Settings } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton } from "@/shared/components";
import { SharePointConfigDrawer } from "./SharePointConfigDrawer";

/** Nút "Cấu hình SharePoint" + drawer; chỉ render ở nơi đã kiểm quyền `Document.Sync`. */
export const SharePointConfigButton = ({ size }: { size?: "sm" }) => {
  const t = useTranslations("documents.library.sharePointConfig");
  const [open, setOpen] = useState(false);

  return (
    <>
      <AppButton
        variant="outline"
        size={size}
        leftIcon={<Settings className="size-4" />}
        onClick={() => setOpen(true)}
      >
        {t("button")}
      </AppButton>
      <SharePointConfigDrawer open={open} onOpenChange={setOpen} />
    </>
  );
};
