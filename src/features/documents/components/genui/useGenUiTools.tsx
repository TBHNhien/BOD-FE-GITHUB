"use client";

import type { ComponentType, ReactNode } from "react";
import { ToolCallStatus, useHumanInTheLoop } from "@copilotkit/react-core/v2";
import type { z } from "zod";
import { GenUiBodView } from "./GenUiBodView";
import { GenUiChartView } from "./GenUiChartView";
import { GenUiCompareView, GenUiListView, GenUiTableView } from "./GenUiDataViews";
import { GenUiStepsView, GenUiTimelineView, GenUiWorkflowView } from "./GenUiFlowViews";
import { GenUiInvalid, GenUiSkeleton } from "./GenUiFrame";
import { GenUiConfirmView, GenUiFormView } from "./GenUiInteractiveViews";
import {
  GenUiCardView,
  GenUiMarkdownView,
  GenUiProductCardView,
  GenUiStatsView,
} from "./GenUiRecordViews";
import { GenUiConsultationPlanView, GenUiUpgradePathView } from "./GenUiSalesViews";
import {
  bodViewSchema,
  cardSchema,
  chartSchema,
  compareSchema,
  confirmSchema,
  consultationPlanSchema,
  formSchema,
  GENUI_TOOL_NAMES,
  listSchema,
  markdownSchema,
  productCardSchema,
  savedConsultationPlanSchema,
  statsSchema,
  stepsSchema,
  tableSchema,
  timelineSchema,
  upgradePathSchema,
  workflowSchema,
  type GenUiToolName,
  type GenUiViewProps,
} from "./genui.schema";

interface GenUiComponent<A extends Record<string, unknown>> {
  name: string;
  description: string;
  schema: z.ZodType<A>;
  /** What the model is offered, when `schema` also accepts fields that only old chats have. */
  offeredSchema?: z.ZodType<A>;
  View: ComponentType<GenUiViewProps<A>>;
}

const GenUiRenderer = <A extends Record<string, unknown>>({
  component,
  status,
  args,
  respond,
  result,
}: {
  component: GenUiComponent<A>;
  status: ToolCallStatus;
  args: unknown;
  respond?: (result: unknown) => Promise<void>;
  result?: string;
}) => {
  const parsed = component.schema.safeParse(args);
  const { View } = component;
  if (status === ToolCallStatus.InProgress) {
    return parsed.success ? <View args={parsed.data} /> : <GenUiSkeleton />;
  }
  if (!parsed.success) return <GenUiInvalid name={component.name} />;
  return (
    <View
      args={parsed.data}
      respond={status === ToolCallStatus.Executing ? respond : undefined}
      result={status === ToolCallStatus.Complete ? result : undefined}
    />
  );
};

/**
 * Every GenUI component is registered as a human-in-the-loop tool so interactive ones get `respond`.
 * `bod-api` answers render-only calls itself (`{displayed:true}`), so CopilotKit never waits on them.
 */
const useGenUiTool = <A extends Record<string, unknown>>(
  component: GenUiComponent<A>,
  agentId: string | undefined,
) => {
  useHumanInTheLoop(
    {
      name: component.name,
      agentId,
      description: component.description,
      parameters: component.offeredSchema ?? component.schema,
      render: (props) => (
        <GenUiRenderer
          component={component}
          status={props.status}
          args={props.args}
          respond={props.respond}
          result={props.result}
        />
      ),
    },
    [agentId],
  );
};

const TABLE: GenUiComponent<z.infer<typeof tableSchema>> = {
  name: GENUI_TOOL_NAMES.TABLE,
  description:
    "Show rows in a table. Add actions to let the user pick rows and an action; the answer is {action, row_ids}. Without actions it only displays.",
  schema: tableSchema,
  View: GenUiTableView,
};
const LIST: GenUiComponent<z.infer<typeof listSchema>> = {
  name: GENUI_TOOL_NAMES.LIST,
  description:
    "Show a list of items. select single or multi asks the user to choose; the answer is {selected:[ids]}. select none only displays.",
  schema: listSchema,
  View: GenUiListView,
};
const CONFIRM: GenUiComponent<z.infer<typeof confirmSchema>> = {
  name: GENUI_TOOL_NAMES.CONFIRM,
  description:
    "Ask the user to approve or reject before you continue. The answer is {approved, comment?}. Not needed for send_email: its approval is automatic.",
  schema: confirmSchema,
  View: GenUiConfirmView,
};
const FORM: GenUiComponent<z.infer<typeof formSchema>> = {
  name: GENUI_TOOL_NAMES.FORM,
  description:
    "Ask the user to fill in fields, e.g. missing details for a document or email. The answer is {values:{key:value}} or {declined:true}.",
  schema: formSchema,
  View: GenUiFormView,
};
const MARKDOWN: GenUiComponent<z.infer<typeof markdownSchema>> = {
  name: GENUI_TOOL_NAMES.MARKDOWN,
  description:
    "Show formatted Markdown, e.g. a drafted document, proposal or summary. Display only.",
  schema: markdownSchema,
  View: GenUiMarkdownView,
};
const CARD: GenUiComponent<z.infer<typeof cardSchema>> = {
  name: GENUI_TOOL_NAMES.CARD,
  description:
    "Show one record (person, company, project, lead, task) as a card. Actions make it interactive: the answer is {action, id, tool?}, then make that tool call.",
  schema: cardSchema,
  View: GenUiCardView,
};
const PRODUCT_CARD: GenUiComponent<z.infer<typeof productCardSchema>> = {
  name: GENUI_TOOL_NAMES.PRODUCT_CARD,
  description:
    "Show a product or service with its price, rating and stock. Actions work as on ui_card.",
  schema: productCardSchema,
  View: GenUiProductCardView,
};
const CHART: GenUiComponent<z.infer<typeof chartSchema>> = {
  name: GENUI_TOOL_NAMES.CHART,
  description:
    "Draw a chart from numbers you already have: bar, line, area, combo, pie, donut, funnel (other kinds show as a table). One value per label per series. Set format currency and currency VND for money. Display only.",
  schema: chartSchema,
  View: GenUiChartView,
};
const STATS: GenUiComponent<z.infer<typeof statsSchema>> = {
  name: GENUI_TOOL_NAMES.STATS,
  description:
    "Show 1 to 8 KPI tiles, each with an optional change against an earlier period. Display only.",
  schema: statsSchema,
  View: GenUiStatsView,
};
const COMPARE: GenUiComponent<z.infer<typeof compareSchema>> = {
  name: GENUI_TOOL_NAMES.COMPARE,
  description:
    "Compare 2 to 4 options side by side, marking the best value per row. select single lets the user choose one: the answer is {selected:[id]}.",
  schema: compareSchema,
  View: GenUiCompareView,
};
const STEPS: GenUiComponent<z.infer<typeof stepsSchema>> = {
  name: GENUI_TOOL_NAMES.STEPS,
  description: "Show a checklist of steps with their status. Display only.",
  schema: stepsSchema,
  View: GenUiStepsView,
};
const TIMELINE: GenUiComponent<z.infer<typeof timelineSchema>> = {
  name: GENUI_TOOL_NAMES.TIMELINE,
  description: "Show dated events in order. Display only.",
  schema: timelineSchema,
  View: GenUiTimelineView,
};
const WORKFLOW: GenUiComponent<z.infer<typeof workflowSchema>> = {
  name: GENUI_TOOL_NAMES.WORKFLOW,
  description: "Show a plan as stages of steps, with the steps each one waits for. Display only.",
  schema: workflowSchema,
  View: GenUiWorkflowView,
};

const CONSULTATION_PLAN: GenUiComponent<z.infer<typeof savedConsultationPlanSchema>> = {
  name: GENUI_TOOL_NAMES.CONSULTATION_PLAN,
  description:
    "Show one customer's sales consulting plan: needs, the proposed solution and why it fits, the questions to ask first and the documents to send. Use after get_customer_profile and get_solution_catalog or search_knowledge. Display only.",
  schema: savedConsultationPlanSchema,
  offeredSchema: consultationPlanSchema,
  View: GenUiConsultationPlanView,
};
const BOD_VIEW: GenUiComponent<z.infer<typeof bodViewSchema>> = {
  name: GENUI_TOOL_NAMES.BOD_VIEW,
  description:
    "Show the final solution for one customer: a cover with the title, the solution in one to three steps, and what to do now as buttons. Use once the solution is settled, and when the user asks for the solution, its steps or what to add next. Display only.",
  schema: bodViewSchema,
  View: GenUiBodView,
};
/** Kept to draw the cards of old chats; `bod-api` no longer offers it to the model. */
const UPGRADE_PATH: GenUiComponent<z.infer<typeof upgradePathSchema>> = {
  name: GENUI_TOOL_NAMES.UPGRADE_PATH,
  description:
    "Show what one customer could add after the solution they already have. Only when the user asks for an upgrade path. Display only.",
  schema: upgradePathSchema,
  View: GenUiUpgradePathView,
};

const SCHEMA_BY_TOOL_NAME = new Map<string, z.ZodType>(
  [
    TABLE,
    LIST,
    CONFIRM,
    FORM,
    MARKDOWN,
    CARD,
    PRODUCT_CARD,
    CHART,
    STATS,
    COMPARE,
    STEPS,
    TIMELINE,
    WORKFLOW,
    CONSULTATION_PLAN,
    BOD_VIEW,
    UPGRADE_PATH,
  ].map(({ name, schema }) => [name, schema]),
);

interface GenUiCardProps {
  args: unknown;
  isStreaming: boolean;
  respond?: (result: unknown) => Promise<void>;
}

const cardOf = <A extends Record<string, unknown>>(component: GenUiComponent<A>) => {
  const render = ({ args, isStreaming, respond }: GenUiCardProps): ReactNode => {
    const settled = respond ? ToolCallStatus.Executing : ToolCallStatus.Complete;
    return (
      <GenUiRenderer
        component={component}
        status={isStreaming ? ToolCallStatus.InProgress : settled}
        args={args}
        respond={respond}
      />
    );
  };
  return [component.name, render] as const;
};

const CARD_BY_TOOL_NAME: ReadonlyMap<string, (props: GenUiCardProps) => ReactNode> = new Map([
  cardOf(TABLE),
  cardOf(LIST),
  cardOf(MARKDOWN),
  cardOf(CARD),
  cardOf(PRODUCT_CARD),
  cardOf(CHART),
  cardOf(STATS),
  cardOf(COMPARE),
  cardOf(STEPS),
  cardOf(TIMELINE),
  cardOf(WORKFLOW),
  cardOf(CONSULTATION_PLAN),
  cardOf(BOD_VIEW),
]);

/** A card that came as OpenUI Lang in the reply text, not as a tool call: same validation, same view. */
export const GenUiCard = ({ name, ...props }: GenUiCardProps & { name: GenUiToolName }) =>
  CARD_BY_TOOL_NAME.get(name)?.(props) ?? <GenUiInvalid name={name} />;

/** True once the call's arguments are complete JSON that the component cannot show, i.e. it renders `GenUiInvalid`. */
export const isInvalidGenUiCall = (toolName: string, argumentsJson: string): boolean => {
  const schema = SCHEMA_BY_TOOL_NAME.get(toolName);
  if (!schema) return false;
  try {
    return !schema.safeParse(JSON.parse(argumentsJson)).success;
  } catch {
    return false;
  }
};

/** Registers the Diwus GenUI component set (13 `ui_*` tools) and BOD's own sales cards for the BOD chat. */
export const useGenUiTools = (agentId?: string) => {
  useGenUiTool(TABLE, agentId);
  useGenUiTool(LIST, agentId);
  useGenUiTool(CONFIRM, agentId);
  useGenUiTool(FORM, agentId);
  useGenUiTool(MARKDOWN, agentId);
  useGenUiTool(CARD, agentId);
  useGenUiTool(PRODUCT_CARD, agentId);
  useGenUiTool(CHART, agentId);
  useGenUiTool(STATS, agentId);
  useGenUiTool(COMPARE, agentId);
  useGenUiTool(STEPS, agentId);
  useGenUiTool(TIMELINE, agentId);
  useGenUiTool(WORKFLOW, agentId);
  useGenUiTool(CONSULTATION_PLAN, agentId);
  useGenUiTool(BOD_VIEW, agentId);
  useGenUiTool(UPGRADE_PATH, agentId);
};
