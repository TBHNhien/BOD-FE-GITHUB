"use client";

import { Contact, Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFieldArray, useFormContext } from "react-hook-form";
import { AppButton, InputField, SectionCard, TextareaField } from "@/shared/components";
import { newContactDraft, type ContactDraft } from "../../schemas/partner-contact.schema";

type DraftFields = { contacts: ContactDraft[] };

/** Nhập danh bạ trước khi có ID công ty; dùng chung trong form tạo Lead và Customer. */
export const ContactDraftFields = ({
  disabled = false,
  savedIds = [],
  retainedDraftId,
}: {
  disabled?: boolean;
  savedIds?: readonly string[];
  retainedDraftId?: string;
}) => {
  const t = useTranslations("companyContacts");
  const { control } = useFormContext<DraftFields>();
  const { fields, append, remove } = useFieldArray({ control, name: "contacts" });
  return (
    <SectionCard
      title={t("title")}
      titleIcon={Contact}
      headerRight={
        <AppButton
          type="button"
          variant="outline"
          disabled={disabled}
          size="sm"
          onClick={() => append(newContactDraft())}
        >
          <Plus className="size-4" aria-hidden />
          {t("add")}
        </AppButton>
      }
    >
      <div className="divide-border divide-y">
        {fields.map((field, index) => {
          const saved = savedIds.includes(field.clientId);
          const cannotRemove = saved || retainedDraftId === field.clientId;
          return (
            <div key={field.id} className="space-y-4 py-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-foreground text-sm font-semibold tabular-nums">
                  {t("draftTitle", { number: index + 1 })}
                  {saved ? ` · ${t("saved")}` : ""}
                </h3>
                <AppButton
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={t("removeDraft", { number: index + 1 })}
                  disabled={disabled || cannotRemove}
                  onClick={() => remove(index)}
                >
                  <Trash2 className="size-4" aria-hidden />
                </AppButton>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField<DraftFields>
                  name={`contacts.${index}.name`}
                  label={t("fields.name")}
                  disabled={disabled || saved}
                  maxLength={200}
                />
                <InputField<DraftFields>
                  name={`contacts.${index}.title`}
                  label={t("fields.title")}
                  disabled={disabled || saved}
                  maxLength={100}
                />
                <InputField<DraftFields>
                  name={`contacts.${index}.phone`}
                  label={t("fields.phone")}
                  disabled={disabled || saved}
                  type="tel"
                  maxLength={32}
                />
                <InputField<DraftFields>
                  name={`contacts.${index}.email`}
                  label={t("fields.email")}
                  disabled={disabled || saved}
                  type="email"
                  maxLength={254}
                />
              </div>
              <TextareaField<DraftFields>
                name={`contacts.${index}.notes`}
                label={t("fields.notes")}
                disabled={disabled || saved}
                rows={2}
                maxLength={500}
              />
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
};
