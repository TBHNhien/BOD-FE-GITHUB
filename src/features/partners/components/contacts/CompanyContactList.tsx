"use client";

import { Contact, Mail, Phone, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { EmptyState, RowActionsMenu, TruncatedText } from "@/shared/components";
import type { PartnerContact } from "../../types/partner-contact.type";

/** Renders supplied contacts without choosing a primary contact or fetching another directory. */
export const CompanyContactList = ({
  contacts,
  compact = false,
  onEdit,
  onDelete,
}: {
  contacts: readonly PartnerContact[];
  compact?: boolean;
  onEdit?: (contact: PartnerContact) => void;
  onDelete?: (contact: PartnerContact) => void;
}) => {
  const t = useTranslations("companyContacts");
  if (contacts.length === 0)
    return <EmptyState icon={Contact} title={t("empty")} description={t("emptyDescription")} />;
  return (
    <div className={compact ? "grid grid-cols-1 gap-4" : "grid grid-cols-1 gap-4 lg:grid-cols-2"}>
      {contacts.map((contact) => (
        <div
          key={contact.id}
          role={onEdit ? "button" : undefined}
          tabIndex={onEdit ? 0 : undefined}
          onClick={() => {
            onEdit?.(contact);
          }}
          onKeyDown={(event) => {
            if (onEdit && (event.key === "Enter" || event.key === " ")) {
              event.preventDefault();
              onEdit?.(contact);
            }
          }}
          className="border-border bg-card focus-visible:ring-ring rounded-2xl border p-5 shadow-2xs outline-none focus-visible:ring-2"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-foreground min-w-0 text-base font-bold wrap-anywhere">
              {contact.name}
            </h3>
            {onEdit && (
              <RowActionsMenu
                onEdit={() => onEdit?.(contact)}
                onDelete={onDelete ? () => onDelete(contact) : undefined}
              />
            )}
          </div>
          <dl className="mt-4 space-y-3 text-sm">
            {[
              { icon: UserRound, label: t("fields.title"), value: contact.title },
              { icon: Phone, label: t("fields.phone"), value: contact.phone },
              { icon: Mail, label: t("fields.email"), value: contact.email },
            ].map((row) => (
              <div key={row.label} className="flex items-start gap-2">
                <row.icon aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                <div className="min-w-0">
                  <dt className="text-muted-foreground text-xs">{row.label}</dt>
                  <dd className="text-foreground font-medium wrap-anywhere tabular-nums">
                    {row.value || "—"}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
          {Boolean(contact.notes) && (
            <div className="border-border mt-4 border-t pt-4">
              <TruncatedText
                text={contact.notes!}
                lines={2}
                className="text-muted-foreground text-sm"
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
