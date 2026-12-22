"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, ClipboardList, ShieldAlert, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import {
  AppButton,
  InputField,
  SelectField,
  StatusBadge,
  SwitchField,
  TextareaField,
  type StatusTone,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  parseToolResult,
  type ConfirmArgs,
  type FormArgs,
  type GenUiViewProps,
} from "./genui.schema";
import { GenUiAnswered, GenUiFrame } from "./GenUiFrame";

const RISK_META: Record<
  NonNullable<ConfirmArgs["risk"]>,
  { tone: StatusTone; border: string; icon: string }
> = {
  low: { tone: "info", border: "border-chart-4/50", icon: "text-chart-4" },
  medium: { tone: "warning", border: "border-warning/50", icon: "text-warning" },
  high: { tone: "danger", border: "border-destructive/50", icon: "text-destructive" },
};

/**
 * ui_confirm — always interactive (HITL). Also stands in for any backend tool that needs approval
 * (e.g. send_email): `bod-api` emits it with the pending call's id and runs the tool only after `approved: true`.
 */
export const GenUiConfirmView = ({ args, respond, result }: GenUiViewProps<ConfirmArgs>) => {
  const t = useTranslations("documents.ai.genui");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState<"approve" | "reject" | null>(null);
  const [sent, setSent] = useState<{ approved: boolean; comment?: string } | null>(null);

  const parsed = parseToolResult(result);
  const decision =
    sent ??
    (typeof parsed?.approved === "boolean"
      ? {
          approved: parsed.approved,
          comment: typeof parsed.comment === "string" ? parsed.comment : undefined,
        }
      : null);
  const risk = args.risk ?? "medium";
  const meta = RISK_META[risk];

  const decide = async (approved: boolean) => {
    if (!respond || submitting) return;
    const payload = { approved, comment: comment.trim() || undefined, via: "chat" };
    setSubmitting(approved ? "approve" : "reject");
    try {
      await respond(payload);
      setSent(payload);
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <GenUiFrame
      icon={ShieldAlert}
      title={args.title}
      aside={
        <StatusBadge tone={meta.tone} className="px-2 py-0 text-xs">
          {t(`risk.${risk}`)}
        </StatusBadge>
      }
      className={cn(!decision && meta.border)}
      footer={
        <>
          {respond && !decision && (
            <div className="space-y-2.5">
              <input
                type="text"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder={t("commentPlaceholder")}
                aria-label={t("commentPlaceholder")}
                disabled={submitting !== null}
                className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/15 h-9 w-full rounded-xl border px-3 text-xs transition-all outline-none focus:ring-2"
              />
              <div className="flex flex-wrap items-center justify-end gap-2">
                <AppButton
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={submitting !== null}
                  loading={submitting === "reject"}
                  leftIcon={<X className="size-3.5" />}
                  onClick={() => void decide(false)}
                >
                  {args.reject_label ?? t("reject")}
                </AppButton>
                <AppButton
                  type="button"
                  size="sm"
                  disabled={submitting !== null}
                  loading={submitting === "approve"}
                  leftIcon={<Check className="size-3.5" />}
                  onClick={() => void decide(true)}
                >
                  {args.confirm_label ?? t("approve")}
                </AppButton>
              </div>
            </div>
          )}
          {decision && (
            <GenUiAnswered>
              <StatusBadge tone={decision.approved ? "success" : "danger"} dot className="text-xs">
                {decision.approved ? t("approved") : t("rejected")}
              </StatusBadge>
              {decision.comment && <span>{t("commentPrefix", { comment: decision.comment })}</span>}
            </GenUiAnswered>
          )}
        </>
      }
    >
      <p className="text-foreground text-sm leading-relaxed">{args.message}</p>
      {args.details && (
        <pre className="bg-muted/50 text-foreground max-h-72 overflow-auto rounded-xl p-3 font-sans text-xs leading-relaxed whitespace-pre-wrap">
          {args.details}
        </pre>
      )}
    </GenUiFrame>
  );
};

type FormField = FormArgs["fields"][number];
type FormValues = Record<string, string | number | boolean>;

/** Field keys from the agent may contain dots; RHF reads dots as paths, so fields use `f<index>` names. */
const fieldName = (index: number) => `f${index}`;

const formAnswersSchema = z.object({
  values: z.record(
    z.string(),
    z.union([z.string(), z.number(), z.boolean()]).nullish().catch(null),
  ),
});

const optionList = (field: FormField) =>
  (field.options ?? []).map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );

/** ui_form — always interactive (HITL). Answers `{ values }` or `{ declined: true }`. */
export const GenUiFormView = ({ args, respond, result }: GenUiViewProps<FormArgs>) => {
  const t = useTranslations("documents.ai.genui");
  const [sent, setSent] = useState<"submitted" | "declined" | null>(null);
  const parsed = parseToolResult(result);
  let answered = sent;
  if (!answered && parsed?.declined === true) answered = "declined";
  else if (!answered && parsed?.values) answered = "submitted";
  const editable = Boolean(respond) && !answered;

  const schema = useMemo(() => {
    const shape: Record<string, z.ZodType> = {};
    args.fields.forEach((field, index) => {
      if (field.type === "boolean") shape[fieldName(index)] = z.boolean();
      else if (field.type === "number")
        shape[fieldName(index)] = field.required
          ? z.number({ message: t("required") })
          : z.number().optional();
      else
        shape[fieldName(index)] = field.required
          ? z.string().trim().min(1, t("required"))
          : z.string().optional();
    });
    return z.object(shape);
  }, [args.fields, t]);

  // A reloaded chat mounts the form already answered: show what was sent.
  const defaultValues = useMemo(() => {
    const answers = formAnswersSchema.safeParse(parseToolResult(result)).data?.values;
    const values: FormValues = {};
    args.fields.forEach((field, index) => {
      values[fieldName(index)] = answers?.[field.key] ?? (field.type === "boolean" ? false : "");
    });
    return values;
  }, [args.fields, result]);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema) as never,
    defaultValues,
    disabled: !editable,
  });

  const submit = form.handleSubmit(async (values) => {
    if (!respond) return;
    const answer: Record<string, unknown> = {};
    args.fields.forEach((field, index) => {
      answer[field.key] = values[fieldName(index)];
    });
    await respond({ values: answer, via: "chat" });
    setSent("submitted");
  });

  const decline = async () => {
    if (!respond) return;
    await respond({ declined: true, via: "chat" });
    setSent("declined");
  };

  return (
    <GenUiFrame
      icon={ClipboardList}
      title={args.title}
      footer={
        <>
          {editable && (
            <div className="flex flex-wrap justify-end gap-2">
              <AppButton type="button" variant="outline" size="sm" onClick={() => void decline()}>
                {t("decline")}
              </AppButton>
              <AppButton
                type="button"
                size="sm"
                loading={form.formState.isSubmitting}
                leftIcon={<Check className="size-3.5" />}
                onClick={() => void submit()}
              >
                {args.submit_label ?? t("submit")}
              </AppButton>
            </div>
          )}
          {answered && (
            <GenUiAnswered>
              <StatusBadge
                tone={answered === "submitted" ? "success" : "neutral"}
                dot
                className="text-xs"
              >
                {answered === "submitted" ? t("submitted") : t("declined")}
              </StatusBadge>
            </GenUiAnswered>
          )}
        </>
      }
    >
      {args.message && <p className="text-muted-foreground text-xs">{args.message}</p>}
      <FormProvider {...form}>
        <form className="space-y-3" onSubmit={(event) => void submit(event)}>
          {args.fields.map((field, index) => {
            const name = fieldName(index);
            if (field.type === "boolean")
              return <SwitchField<FormValues> key={name} name={name} label={field.label} />;
            if (field.type === "textarea")
              return (
                <TextareaField<FormValues>
                  key={name}
                  name={name}
                  label={field.label}
                  required={field.required}
                  placeholder={field.placeholder}
                />
              );
            if (field.type === "select")
              return (
                <SelectField<FormValues>
                  key={name}
                  name={name}
                  label={field.label}
                  required={field.required}
                  placeholder={field.placeholder}
                  options={optionList(field)}
                />
              );
            return (
              <InputField<FormValues>
                key={name}
                name={name}
                label={field.label}
                required={field.required}
                placeholder={field.placeholder}
                type={field.type === "number" ? "number" : "text"}
              />
            );
          })}
        </form>
      </FormProvider>
    </GenUiFrame>
  );
};
