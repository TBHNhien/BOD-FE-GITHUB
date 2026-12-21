"use client";

import { useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FilePenLine } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import {
  AppButton,
  DatePickerField,
  FormDrawer,
  InputField,
  MoneyField,
  TextareaField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { useProjectDossierRefresh } from "../hooks/useProjectDossier";
import {
  CONTRACT_CORRECTION_FIELD_MAP,
  changedContractCorrectionFields,
  contractCorrectionSchema,
  toContractCorrectionDefaults,
  toContractCorrectionWrite,
  type ContractCorrectionFormValues,
} from "../schemas/project-dossier.schema";
import { correctProjectContract } from "../services/project-dossier.service";
import type { ProjectContract } from "../types/project.type";

const FORM_ID = "project-contract-correction-form";

export const ProjectContractCorrectionDrawer = ({
  open,
  onOpenChange,
  projectId,
  projectRevision,
  contract,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  projectRevision: number;
  contract: ProjectContract;
}) => {
  const t = useTranslations("projects.dossier.contractCorrection");
  const tPh = useTranslations("placeholders");
  const tContract = useTranslations("projects.contract");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const refresh = useProjectDossierRefresh(projectId);

  const original = useMemo(() => toContractCorrectionDefaults(contract), [contract]);
  const form = useForm<ContractCorrectionFormValues>({
    resolver: zodResolver(contractCorrectionSchema),
    defaultValues: original,
  });

  useEffect(() => {
    if (open) form.reset(original);
  }, [form, open, original]);

  const watched = useWatch({ control: form.control });
  const changedCount = changedContractCorrectionFields(watched, original).length;

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      correctProjectContract(
        projectId,
        toContractCorrectionWrite(values, original, projectRevision),
      ),
    fieldMapping: CONTRACT_CORRECTION_FIELD_MAP,
    successMessage: t("success"),
    onSuccess: async () => {
      onOpenChange(false);
      await refresh();
    },
  });

  const currency = contract.currency;

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("title")}
      description={`${contract.contractNumber} · ${contract.name}`}
      icon={<FilePenLine className="size-4" />}
      footer={
        <>
          <AppButton type="button" variant="outline" size="lg" onClick={() => onOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton
            type="submit"
            form={FORM_ID}
            size="lg"
            loading={isPending}
            disabled={changedCount === 0}
            leftIcon={<FilePenLine className="size-4" />}
          >
            {t("submit")}
          </AppButton>
        </>
      }
    >
      <FormProvider {...form}>
        <form
          id={FORM_ID}
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            if (changedCount > 0) submitForm();
          }}
        >
          <TextareaField<ContractCorrectionFormValues>
            name="reason"
            placeholder={tPh("correctionReason")}
            label={t("reason")}
            rows={3}
            required
          />
          <p className="text-muted-foreground text-xs">
            {changedCount === 0 ? t("noChanges") : t("changedCount", { count: changedCount })}
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField<ContractCorrectionFormValues>
              name="contractNumber"
              placeholder={tPh("contractNumber")}
              label={tContract("fields.contractNumber")}
              required
            />
            <InputField<ContractCorrectionFormValues>
              name="name"
              placeholder={tPh("contractName")}
              label={tContract("fields.name")}
              required
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <MoneyField<ContractCorrectionFormValues>
              name="contractValue"
              tooltip={tTip("project.contractValue")}
              placeholder={tPh("money")}
              label={t("baselineContractValue")}
              currency={currency}
              required
            />
            <MoneyField<ContractCorrectionFormValues>
              name="taxAmount"
              placeholder={tPh("money")}
              label={tContract("fields.taxAmount")}
              currency={currency}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DatePickerField<ContractCorrectionFormValues>
              name="signedDate"
              tooltip={tTip("project.signedDate")}
              label={tContract("fields.signedDate")}
            />
            <DatePickerField<ContractCorrectionFormValues>
              name="effectiveDate"
              label={tContract("fields.effectiveDate")}
            />
            <DatePickerField<ContractCorrectionFormValues>
              name="expiryDate"
              label={tContract("fields.expiryDate")}
            />
          </div>
          <TextareaField<ContractCorrectionFormValues>
            name="paymentTerms"
            placeholder={tPh("paymentTerms")}
            label={tContract("fields.paymentTerms")}
            rows={2}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField<ContractCorrectionFormValues>
              name="ourSignerName"
              placeholder={tPh("personName")}
              label={t("ourSignerName")}
            />
            <InputField<ContractCorrectionFormValues>
              name="ourSignerTitle"
              placeholder={tPh("signerTitle")}
              label={t("ourSignerTitle")}
            />
            <InputField<ContractCorrectionFormValues>
              name="customerSignerName"
              placeholder={tPh("personName")}
              label={t("customerSignerName")}
            />
            <InputField<ContractCorrectionFormValues>
              name="customerSignerTitle"
              placeholder={tPh("signerTitle")}
              label={t("customerSignerTitle")}
            />
          </div>
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
