"use client";

import { useState } from "react";
import { Layers, Pencil, Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, SectionCard, StatusBadge } from "@/shared/components";
import { formatVndCompact } from "@/shared/utils/format.utils";
import type { SaasCategoryFormValues } from "../schemas/saas-category.schema";
import { SaasCategoryFormDrawer } from "./SaasCategoryFormDrawer";

export interface PendingSaasPackage {
  key: string;
  values: SaasCategoryFormValues;
}

/** Gói dịch vụ nhập trên màn tạo sản phẩm; chỉ gửi lên BE sau khi sản phẩm đã có id. */
export const PendingSaasPackagesSection = ({
  items,
  onChange,
  disabled,
  productName,
}: {
  items: PendingSaasPackage[];
  onChange: (items: PendingSaasPackage[]) => void;
  disabled: boolean;
  productName: string;
}) => {
  const t = useTranslations("saasCategories");
  const common = useTranslations("common");
  const { can } = usePermissions();
  // undefined = đóng, null = thêm mới, item = sửa gói đang chờ.
  const [editor, setEditor] = useState<PendingSaasPackage | null | undefined>();

  if (!can("SaasCategory.Create")) return null;

  const nextSortOrder =
    items.length > 0 ? Math.max(...items.map((item) => Number(item.values.sortOrder))) + 1 : 1;

  const save = (values: SaasCategoryFormValues) => {
    const draft = { key: editor?.key ?? crypto.randomUUID(), values };
    onChange(
      editor ? items.map((item) => (item.key === editor.key ? draft : item)) : [...items, draft],
    );
  };

  const formatPrice = (values: SaasCategoryFormValues) => {
    if (values.price.trim() === "") return formatVndCompact(0);
    const price = Number(values.price);
    if (price === 0) return t("freePlanLabel");
    return `${formatVndCompact(price)} / ${t(`billingCycle.${values.billingCycle}`).toLowerCase()}`;
  };

  return (
    <SectionCard
      title={t("productSectionTitle", { count: items.length })}
      titleIcon={Layers}
      headerRight={
        <AppButton
          type="button"
          disabled={disabled}
          leftIcon={<Plus className="size-4" />}
          onClick={() => setEditor(null)}
        >
          {t("createButton")}
        </AppButton>
      }
    >
      <ul className="divide-border divide-y">
        {items.map((item) => (
          <li key={item.key} className="min-w-0 space-y-3 py-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="text-foreground min-w-0 text-sm font-semibold wrap-anywhere">
                {item.values.name}
              </p>
              <StatusBadge tone={item.values.isActive ? "success" : "neutral"}>
                {item.values.isActive ? t("status.active") : t("status.inactive")}
              </StatusBadge>
            </div>
            <p className="text-foreground text-sm font-semibold tabular-nums">
              {formatPrice(item.values)}
            </p>
            <div className="flex flex-wrap gap-2">
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                disabled={disabled}
                leftIcon={<Pencil className="size-4" />}
                onClick={() => setEditor(item)}
              >
                {common("edit")}
              </AppButton>
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                disabled={disabled}
                leftIcon={<Trash2 className="size-4" />}
                onClick={() => onChange(items.filter((other) => other.key !== item.key))}
              >
                {common("delete")}
              </AppButton>
            </div>
          </li>
        ))}
      </ul>
      {items.length === 0 && <p className="text-muted-foreground text-sm">{t("pendingHint")}</p>}
      <SaasCategoryFormDrawer
        open={editor !== undefined}
        onOpenChange={(next) => {
          if (!next) setEditor(undefined);
        }}
        record={null}
        lockedProduct={{ id: 0, name: productName.trim() || t("newProductName") }}
        defaultSortOrder={nextSortOrder}
        draft={{ values: editor?.values, onSave: save }}
      />
    </SectionCard>
  );
};
