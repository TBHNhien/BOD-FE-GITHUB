"use client";

import { useId } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Contact, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { AppButton, FormDrawer, InputField, TextareaField } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { buildContactAutofillValues } from "../../utils/partner.autofill";
import { invalidateCompanyContacts } from "../../queries/partner-contact.queries";
import {
  companyContactFormSchema,
  toContactFormValues,
  toContactPayload,
  type CompanyContactFormValues,
} from "../../schemas/partner-contact.schema";
import { createCompanyContact, updateCompanyContact } from "../../services/partner-contact.service";
import type { CompanyContactScope, PartnerContact } from "../../types/partner-contact.type";

export const CompanyContactFormDrawer = ({
  scope,
  companyId,
  contact,
  canWrite,
  onClose,
  onSaved,
}: {
  scope: CompanyContactScope;
  companyId: number;
  contact: PartnerContact | null;
  canWrite: boolean;
  onClose: () => void;
  onSaved?: (contact: PartnerContact) => void;
}) => {
  const t = useTranslations("companyContacts");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const formId = useId();
  const form = useForm<CompanyContactFormValues>({
    resolver: zodResolver(companyContactFormSchema),
    defaultValues: { contact: toContactFormValues(contact) },
    disabled: !canWrite,
  });
  const { submitForm, isPending } = useFormAction({
    form,
    fieldMapping: {
      Name: "contact.name",
      name: "contact.name",
      Title: "contact.title",
      title: "contact.title",
      Phone: "contact.phone",
      phone: "contact.phone",
      Email: "contact.email",
      email: "contact.email",
      Notes: "contact.notes",
      notes: "contact.notes",
    },
    action: (values) =>
      contact
        ? updateCompanyContact(scope, companyId, contact.id, toContactPayload(values.contact))
        : createCompanyContact(scope, companyId, toContactPayload(values.contact)),
    successMessage: contact ? t("updated") : t("created"),
    onSuccess: (savedContact) => {
      onSaved?.(savedContact);
      void invalidateCompanyContacts(queryClient);
      onClose();
    },
  });

  return (
    <FormDrawer
      open
      onOpenChange={(open) => {
        if (!open && !isPending) onClose();
      }}
      title={contact ? t("editTitle") : t("createTitle")}
      icon={<Contact className="size-4" aria-hidden />}
      footer={
        <>
          {ENV.IS_LOCAL && !contact && canWrite && (
            <AppButton
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() => form.reset({ contact: buildContactAutofillValues() })}
            >
              <Sparkles className="size-4" aria-hidden />
              {tCommon("autofill")}
            </AppButton>
          )}
          <AppButton type="button" variant="outline" disabled={isPending} onClick={onClose}>
            {tCommon("cancel")}
          </AppButton>
          {canWrite && (
            <AppButton type="submit" form={formId} loading={isPending}>
              {tCommon("save")}
            </AppButton>
          )}
        </>
      }
    >
      <FormProvider {...form}>
        <form
          id={formId}
          noValidate
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            if (canWrite) submitForm();
          }}
        >
          <InputField<CompanyContactFormValues>
            name="contact.name"
            label={t("fields.name")}
            required
            maxLength={200}
          />
          <InputField<CompanyContactFormValues>
            name="contact.title"
            label={t("fields.title")}
            maxLength={100}
          />
          <InputField<CompanyContactFormValues>
            name="contact.phone"
            label={t("fields.phone")}
            type="tel"
            maxLength={32}
          />
          <InputField<CompanyContactFormValues>
            name="contact.email"
            label={t("fields.email")}
            type="email"
            maxLength={254}
          />
          <TextareaField<CompanyContactFormValues>
            name="contact.notes"
            label={t("fields.notes")}
            rows={3}
            maxLength={500}
          />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
