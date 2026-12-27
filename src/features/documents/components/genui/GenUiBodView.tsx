"use client";

import { useContext } from "react";
import { useTranslations } from "next-intl";
import { AppButton, BrandMark } from "@/shared/components";
import { AiChatSendContext } from "../ai-tools/ai-chat-send";
import { bodViewExpansions, type BodViewArgs, type GenUiViewProps } from "./genui.schema";
import { GenUiBlockRow } from "./GenUiBlockRow";

type Expansion = NonNullable<BodViewArgs["step_2"]>;

/**
 * Flat first page on its own colour: logo on top, title and subtitle in the exact middle. `create_cover` in `bod-api` draws
 * the same page for the Word and PDF files, there on a transparent background.
 */
const Cover = ({ customer, title }: { customer: string; title: string }) => {
  const t = useTranslations("documents.ai.genui.bodView");
  return (
    <header className="bg-brand-soft grid min-h-64 grid-rows-[1fr_auto_1fr] justify-items-center gap-6 p-6 text-center @min-[36rem]:min-h-80 @min-[36rem]:p-8">
      <BrandMark />
      <div className="min-w-0 space-y-2 wrap-break-word">
        <h4 className="text-foreground text-2xl leading-tight font-bold tracking-tight text-balance @min-[36rem]:text-3xl">
          {title}
        </h4>
        <p className="text-muted-foreground text-sm text-balance @min-[36rem]:text-base">
          {t("customer", { customer })}
        </p>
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

/** `ui_bod_view`: the final solution for one customer (cover → steps → what to do now), flat, without a card around it. */
export const GenUiBodView = ({ args }: GenUiViewProps<BodViewArgs>) => {
  const t = useTranslations("documents.ai.genui.bodView");
  const expansions = bodViewExpansions(args);

  return (
    <section className="@container my-2 space-y-6">
      <Cover customer={args.customer} title={args.title} />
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
    </section>
  );
};
