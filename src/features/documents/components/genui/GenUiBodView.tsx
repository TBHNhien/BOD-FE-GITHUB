"use client";

import { useContext, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ApiRouters } from "@/shared/api/api-routes";
import { AppButton } from "@/shared/components";
import { AI_ATTACHMENT_ID_RE } from "@/shared/config/ai-agent";
import { AiChatSendContext } from "../ai-tools/ai-chat-send";
import { resolveBackendDocUrl } from "../ai-tools/ai-tools.schema";
import { bodViewExpansions, type BodViewArgs, type GenUiViewProps } from "./genui.schema";
import { GenUiBlockRow } from "./GenUiBlockRow";

type Expansion = NonNullable<BodViewArgs["step_2"]>;

/** A picture the AI created is a chat attachment; one of the library opens through its document route. */
const pictureUrl = (image: BodViewArgs["image"]) => {
  const attachmentId = image?.attachment_id?.trim() ?? "";
  if (AI_ATTACHMENT_ID_RE.test(attachmentId)) return ApiRouters.AI_CHAT.FILE(attachmentId);
  return resolveBackendDocUrl(image?.source, image?.document_id);
};

const Watermark = () => (
  <Image
    src="/mebisoft-logo.svg"
    alt="Mebisoft"
    width={87}
    height={30}
    className="h-auto w-16 shrink-0 rounded-lg bg-white/90 px-1.5 py-1 select-none @min-[36rem]:w-22 @min-[36rem]:px-2 @min-[36rem]:py-1.5"
  />
);

/**
 * Whole 16:9 picture that fades into the title: over its lower part in a wide card, just below it in a narrow one, where a
 * long title would cover it. Without a picture, or when it cannot be loaded, a plain branded header.
 */
const BodViewHeader = ({ args }: { args: BodViewArgs }) => {
  const t = useTranslations("documents.ai.genui.bodView");
  const url = pictureUrl(args.image);
  const [failedUrl, setFailedUrl] = useState<string>();

  const heading = (
    <div className="min-w-0 space-y-1 wrap-break-word">
      <p className="text-sm font-medium">{t("customer", { customer: args.customer })}</p>
      <h4 className="text-lg leading-snug font-bold tracking-tight text-balance @min-[36rem]:text-2xl">
        {args.title}
      </h4>
    </div>
  );

  if (!url || url === failedUrl) {
    return (
      <header className="bg-brand-soft text-foreground border-border flex flex-col-reverse items-start justify-between gap-3 border-b p-4 @min-[36rem]:flex-row">
        {heading}
        <Watermark />
      </header>
    );
  }

  return (
    <header className="bg-foreground dark:bg-card text-white">
      <div className="bg-muted relative aspect-video">
        <Image
          src={url}
          alt={t("imageAlt", { title: args.title })}
          fill
          unoptimized
          onError={() => setFailedUrl(url)}
          className="object-cover"
        />
        <div
          aria-hidden
          className="from-foreground via-foreground/80 dark:from-card dark:via-card/80 absolute inset-x-0 bottom-0 h-14 bg-linear-to-t via-50% to-transparent @min-[36rem]:h-56"
        />
        <div className="absolute top-2 right-2 @min-[36rem]:top-4 @min-[36rem]:right-4">
          <Watermark />
        </div>
      </div>
      <div className="relative -mt-4 px-4 pb-4 @min-[36rem]:-mt-40 @min-[36rem]:flex @min-[36rem]:min-h-40 @min-[36rem]:flex-col @min-[36rem]:justify-end">
        {heading}
      </div>
    </header>
  );
};

const StepHeading = ({ number, title }: { number: number; title: string }) => {
  const t = useTranslations("documents.ai.genui.bodView");
  return (
    <div>
      <p className="text-primary text-sm font-semibold tabular-nums">{t("step", { number })}</p>
      <p className="text-foreground text-sm font-semibold">{title}</p>
    </div>
  );
};

const itemClass = "space-y-0.5 py-2 last:pb-0";

const FirstStep = ({ step }: { step: BodViewArgs["step_1"] }) => {
  const t = useTranslations("documents.ai.genui.bodView");
  return (
    <>
      <StepHeading number={1} title={t("stepTitle.first")} />
      {Boolean(step.summary) && <p className="text-muted-foreground text-xs">{step.summary}</p>}
      <ul className="divide-border divide-y">
        {step.subsystems.map((item, index) => (
          <li key={`${index}-${item.name}`} className={itemClass}>
            <p className="text-foreground text-sm font-medium">{item.name}</p>
            <p className="text-foreground text-sm leading-relaxed">
              {t("role", { text: item.role })}
            </p>
            {Boolean(item.package) && (
              <p className="text-muted-foreground text-xs">
                {t("package", { name: item.package ?? "" })}
              </p>
            )}
          </li>
        ))}
      </ul>
    </>
  );
};

const ExpansionStep = ({ number, step }: { number: 2 | 3; step: Expansion }) => {
  const t = useTranslations("documents.ai.genui.bodView");
  return (
    <>
      <StepHeading
        number={number}
        title={t(number === 2 ? "stepTitle.second" : "stepTitle.third")}
      />
      {Boolean(step.when) && (
        <p className="text-muted-foreground text-xs">{t("when", { condition: step.when ?? "" })}</p>
      )}
      <ul className="divide-border divide-y">
        {step.additions.map((item, index) => (
          <li key={`${index}-${item.name}`} className={itemClass}>
            <p className="text-foreground text-sm font-medium">{item.name}</p>
            <p className="text-foreground text-sm leading-relaxed">
              {t("benefit", { text: item.benefit })}
            </p>
            {Boolean(item.connects_to) && (
              <p className="text-muted-foreground text-xs">
                {t("connectsTo", { name: item.connects_to ?? "" })}
              </p>
            )}
            {Boolean(item.package) && (
              <p className="text-muted-foreground text-xs">
                {t("package", { name: item.package ?? "" })}
              </p>
            )}
          </li>
        ))}
      </ul>
    </>
  );
};

const NextActions = ({ actions }: { actions: BodViewArgs["next_actions"] }) => {
  const t = useTranslations("documents.ai.genui.bodView");
  const chat = useContext(AiChatSendContext);
  return (
    <div className="border-border space-y-2 border-t pt-3">
      <h5 className="text-muted-foreground text-xs font-semibold">{t("nextActions")}</h5>
      <div className="flex flex-wrap gap-2">
        {actions.map((action, index) => (
          <AppButton
            key={`${index}-${action.label}`}
            type="button"
            variant="outline"
            disabled={!chat || chat.disabled}
            onClick={() => chat?.send(action.message)}
            className="h-auto min-h-9 max-w-full shrink py-1.5 text-left whitespace-normal"
          >
            <span className="min-w-0 leading-snug wrap-break-word">{action.label}</span>
          </AppButton>
        ))}
      </div>
    </div>
  );
};

/** `ui_bod_view`: the final solution for one customer (picture with the title → steps → what to do now). */
export const GenUiBodView = ({ args }: GenUiViewProps<BodViewArgs>) => {
  const t = useTranslations("documents.ai.genui.bodView");
  const expansions = bodViewExpansions(args);

  return (
    <section className="border-border bg-card @container my-2 max-w-4xl overflow-hidden rounded-2xl border shadow-2xs">
      <BodViewHeader args={args} />
      <div className="space-y-4 p-4">
        <GenUiBlockRow
          label={t("steps")}
          blocks={[
            { key: "step-1", content: <FirstStep step={args.step_1} /> },
            ...expansions.map(({ number, step }) => ({
              key: `step-${number}`,
              content: <ExpansionStep number={number} step={step} />,
            })),
          ]}
        />
        <NextActions actions={args.next_actions} />
      </div>
    </section>
  );
};
