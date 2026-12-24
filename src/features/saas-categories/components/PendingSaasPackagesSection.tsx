"use client";

import { useState } from "react";
import { Layers, Pencil, Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton } from "@/shared/components";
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
    <section className="min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-foreground flex items-center gap-2 text-sm font-semibold">
          <Layers aria-hidden className="text-primary size-4" />
          {t("productSectionTitle", { count: items.length })}
        </h2>
        <AppButton
          type="button"
          disabled={disabled}
          leftIcon={<Plus className="size-4" />}
          onClick={() => setEditor(null)}
        >
          {t("createButton")}
        </AppButton>
      </div>
      <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {items.map((item) => (
          <li key={item.key} className="border-border bg-card space-y-3 rounded-2xl border p-5">
            <p className="text-foreground text-sm font-semibold">{item.values.name}</p>
            <p className="text-foreground text-sm font-semibold tabular-nums">
              {formatPrice(item.values)}
            </p>
            {!item.values.isActive && (
              <p className="text-muted-foreground text-xs">{t("status.inactive")}</p>
            )}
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
    </section>
  );
};
