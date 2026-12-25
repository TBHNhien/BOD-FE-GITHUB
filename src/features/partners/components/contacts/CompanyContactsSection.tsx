"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Contact, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, ErrorState, toast, useConfirm } from "@/shared/components";
import {
  companyContactQueries,
  invalidateCompanyContacts,
} from "../../queries/partner-contact.queries";
import { deleteCompanyContact } from "../../services/partner-contact.service";
import type { CompanyContactScope, PartnerContact } from "../../types/partner-contact.type";
import { CompanyContactsSkeleton } from "../skeletons/CompanyContactsSkeleton";
import { CompanyContactList } from "./CompanyContactList";
import { CompanyContactFormDrawer } from "./CompanyContactFormDrawer";

/** Danh bạ ở cấp công ty; bỏ một liên hệ khỏi dự án không đi qua nút Xóa này. */
export const CompanyContactsSection = ({
  scope,
  companyId,
  compact = false,
  readOnly = false,
}: {
  scope: CompanyContactScope;
  companyId: number;
  compact?: boolean;
  readOnly?: boolean;
}) => {
  const t = useTranslations("companyContacts");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();
  const canRead = can(scope === "customer" ? "CrmCustomer.Read" : "Partner.Read");
  const canWrite = !readOnly && can(scope === "customer" ? "CrmCustomer.Update" : "Partner.Update");
  const query = useQuery({ ...companyContactQueries.list(scope, companyId), enabled: canRead });
  const [editor, setEditor] = useState<{ contact: PartnerContact | null } | null>(null);

  if (!canRead) return null;

  const requestDelete = (contact: PartnerContact) => {
    if (!canWrite) return;
    confirmDestructive({
      title: t("deleteTitle"),
      description: t("deleteDescription", { name: contact.name }),
      confirmText: tCommon("delete"),
      onConfirm: async () => {
        try {
          const response = await deleteCompanyContact(scope, companyId, contact.id);
          if (handleApiResponse(response, { successMessage: t("deleted") })) {
            await invalidateCompanyContacts(queryClient);
          }
        } catch {
          toast.error(t("deleteFailed"));
        }
      },
    });
  };

  return (
    <section className="space-y-4" aria-label={t("title")}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-foreground flex items-center gap-2 text-sm font-semibold">
          <Contact aria-hidden className="text-primary size-4" />
          {t("title")}
        </h2>
        {canWrite && (
          <AppButton
            type="button"
            variant="default"
            size="sm"
            onClick={() => setEditor({ contact: null })}
          >
            <Plus className="size-4" aria-hidden />
            {t("add")}
          </AppButton>
        )}
      </div>
      {query.isLoading && <CompanyContactsSkeleton withHeading={false} compact={compact} />}
      {query.isError && <ErrorState error={query.error} onRetry={() => void query.refetch()} />}
      {query.isSuccess && (
        <CompanyContactList
          contacts={query.data}
          compact={compact}
          onEdit={canWrite ? (contact) => setEditor({ contact }) : undefined}
          onDelete={canWrite ? requestDelete : undefined}
        />
      )}
      {editor && canWrite && (
        <CompanyContactFormDrawer
          key={editor.contact?.id ?? "new"}
          scope={scope}
          companyId={companyId}
          contact={editor.contact}
          canWrite={canWrite}
          onClose={() => setEditor(null)}
        />
      )}
    </section>
  );
};
