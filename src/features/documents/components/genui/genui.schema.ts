import { z } from "zod";

/**
 * Diwus GenUI component contracts (diwus-system ARCHITECTURE §8.2), registered as CopilotKit frontend tools.
 * Names and inputs follow Diwus so the `agent/bod-assistant` prompts work unchanged; the views use the BOD design system.
 * `bod-api` acknowledges render-only calls itself and ends the run for interactive ones (HITL).
 * `ui_consultation_plan`, `ui_bod_view` and `ui_upgrade_path` are BOD's own components (sales consulting), not part of the Diwus set.
 */
export const GENUI_TOOL_NAMES = {
  TABLE: "ui_table",
  LIST: "ui_list",
  CONFIRM: "ui_confirm",
  FORM: "ui_form",
  MARKDOWN: "ui_markdown",
  CARD: "ui_card",
  PRODUCT_CARD: "ui_product_card",
  CHART: "ui_chart",
  STATS: "ui_stats",
  COMPARE: "ui_compare",
  STEPS: "ui_steps",
  TIMELINE: "ui_timeline",
  WORKFLOW: "ui_workflow",
  CONSULTATION_PLAN: "ui_consultation_plan",
  BOD_VIEW: "ui_bod_view",
  UPGRADE_PATH: "ui_upgrade_path",
} as const;

const valueFormat = {
  format: z.enum(["number", "percent", "currency"]).optional(),
  currency: z.string().optional().describe("ISO 4217 code, e.g. VND"),
  unit: z.string().optional(),
};

const action = z.object({ id: z.string(), label: z.string() });
const recordAction = action.extend({
  tool: z
    .string()
    .optional()
    .describe("One of your own (non-ui) tools to call after the user picks this action"),
});

export const tableSchema = z.object({
  title: z.string(),
  columns: z
    .array(
      z.object({
        key: z.string(),
        label: z.string(),
        type: z.enum(["text", "number", "currency", "percent", "date", "badge"]).optional(),
      }),
    )
    .min(1),
  rows: z
    .array(z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()])))
    .describe(
      "One object per row keyed by column key; include `id` to identify rows for actions. When a row is a document from the tools, also copy its `source` and `documentId` into the row, without columns for them: the UI then links the name to the file and adds a download button",
    ),
  actions: z.array(action).max(4).optional().describe("Row actions; makes the table interactive"),
  currency: z.string().optional(),
});

export const listSchema = z.object({
  title: z.string(),
  items: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      subtitle: z.string().optional(),
      badge: z.string().optional(),
      href: z.string().optional(),
    }),
  ),
  select: z.enum(["none", "single", "multi"]).optional().describe("Default none (render-only)"),
  submit_label: z.string().optional(),
});

export const confirmSchema = z.object({
  title: z.string(),
  message: z.string(),
  details: z.string().optional(),
  risk: z.enum(["low", "medium", "high"]).optional(),
  confirm_label: z.string().optional(),
  reject_label: z.string().optional(),
});

const formOption = z.union([z.string(), z.object({ value: z.string(), label: z.string() })]);

export const formSchema = z.object({
  title: z.string(),
  message: z.string().optional(),
  fields: z
    .array(
      z.object({
        key: z.string(),
        label: z.string(),
        type: z.enum(["text", "textarea", "number", "boolean", "select"]),
        required: z.boolean().optional(),
        placeholder: z.string().optional(),
        options: z.array(formOption).optional().describe("Choices for a select field"),
      }),
    )
    .min(1)
    .max(20),
  submit_label: z.string().optional(),
});

export const markdownSchema = z.object({
  title: z.string().optional(),
  content: z.string().max(20000).describe("GitHub-flavoured Markdown; raw HTML is not rendered"),
});

export const cardSchema = z.object({
  title: z.string(),
  id: z.string().optional(),
  subtitle: z.string().optional(),
  description: z.string().optional(),
  status: z.string().optional(),
  priority: z.enum(["low", "medium", "high", "urgent"]).optional(),
  labels: z.array(z.string()).optional(),
  assignee: z.string().optional(),
  due: z.string().optional(),
  progress: z.number().min(0).max(100).optional(),
  fields: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  href: z.string().optional(),
  actions: z.array(recordAction).max(3).optional(),
});

export const productCardSchema = z.object({
  name: z.string(),
  price: z.number(),
  currency: z.string(),
  id: z.string().optional(),
  compare_at_price: z.number().optional(),
  image_url: z.string().optional(),
  description: z.string().optional(),
  rating: z.number().min(0).max(5).optional(),
  review_count: z.number().optional(),
  badge: z.string().optional(),
  in_stock: z.boolean().optional(),
  href: z.string().optional(),
  actions: z.array(recordAction).max(3).optional(),
});

export const CHART_TYPES = [
  "bar",
  "line",
  "area",
  "combo",
  "pie",
  "donut",
  "funnel",
  "waterfall",
  "scatter",
  "treemap",
  "candlestick",
  "lollipop",
  "calendar",
  "dumbbell",
  "gantt",
] as const;

export const chartSchema = z.object({
  title: z.string(),
  type: z.enum(CHART_TYPES),
  labels: z
    .array(z.string())
    .max(50)
    .optional()
    .describe("Category labels (absent on scatter, calendar, gantt)"),
  series: z
    .array(
      z.object({
        name: z.string(),
        values: z.array(z.number().nullable()).optional().describe("One value per label"),
        as: z.enum(["bar", "line"]).optional().describe("Placement of a combo series"),
        points: z
          .array(
            z.object({
              x: z.number(),
              y: z.number(),
              size: z.number().optional(),
              label: z.string().optional(),
            }),
          )
          .optional(),
        candles: z
          .array(
            z
              .object({ open: z.number(), high: z.number(), low: z.number(), close: z.number() })
              .nullable(),
          )
          .optional(),
        days: z.array(z.object({ date: z.string(), value: z.number() })).optional(),
        tasks: z
          .array(
            z.object({
              name: z.string(),
              start: z.string(),
              end: z.string().optional(),
              progress: z.number().optional(),
            }),
          )
          .optional(),
      }),
    )
    .min(1)
    .max(6),
  stacked: z.union([z.boolean(), z.literal("percent")]).optional(),
  horizontal: z.boolean().optional(),
  total_label: z.string().optional(),
  ...valueFormat,
  x_label: z.string().optional(),
  y_label: z.string().optional(),
  caption: z.string().optional(),
});

export const statsSchema = z.object({
  title: z.string().optional(),
  stats: z
    .array(
      z.object({
        label: z.string(),
        value: z.union([z.number(), z.string()]),
        ...valueFormat,
        delta: z.number().optional(),
        delta_format: z.enum(["percent", "number"]).optional(),
        delta_label: z.string().optional(),
        good: z.enum(["up", "down"]).optional(),
        trend: z.array(z.number()).max(50).optional(),
        caption: z.string().optional(),
      }),
    )
    .min(1)
    .max(8),
});

export const compareSchema = z.object({
  title: z.string(),
  attributes: z
    .array(
      z.object({
        key: z.string(),
        label: z.string(),
        type: z.enum(["text", "number", "currency", "rating", "boolean"]).optional(),
        unit: z.string().optional(),
        better: z.enum(["higher", "lower"]).optional(),
      }),
    )
    .min(1)
    .max(20),
  items: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        subtitle: z.string().optional(),
        image_url: z.string().optional(),
        badge: z.string().optional(),
        href: z.string().optional(),
        values: z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()])),
      }),
    )
    .min(2)
    .max(4),
  recommended: z.string().optional(),
  currency: z.string().optional(),
  select: z.enum(["none", "single"]).optional(),
  choose_label: z.string().optional(),
});

export const STEP_STATUSES = ["pending", "active", "done", "failed", "skipped"] as const;
export type GenUiStepStatus = (typeof STEP_STATUSES)[number];

export const stepsSchema = z.object({
  title: z.string(),
  steps: z
    .array(
      z.object({
        id: z.string().optional(),
        title: z.string(),
        description: z.string().optional(),
        status: z.enum(STEP_STATUSES).optional(),
      }),
    )
    .min(1)
    .max(20),
});

export const timelineSchema = z.object({
  title: z.string(),
  events: z
    .array(
      z.object({
        time: z.string().describe("ISO 8601 or text"),
        title: z.string(),
        description: z.string().optional(),
        tone: z.enum(["neutral", "info", "success", "warning", "danger"]).optional(),
        href: z.string().optional(),
      }),
    )
    .min(1)
    .max(50),
});

export const workflowSchema = z.object({
  title: z.string(),
  summary: z.string().optional(),
  steps: z
    .array(
      z.object({
        id: z.string(),
        title: z.string(),
        description: z.string().optional(),
        status: z.enum(STEP_STATUSES).optional(),
        depends_on: z
          .array(z.string())
          .max(10)
          .optional()
          .describe("Ids of earlier steps this waits for"),
        tool: z.string().optional(),
      }),
    )
    .min(1)
    .max(30),
});

const planSolution = z.object({
  name: z.string(),
  subsystems: z
    .array(z.string())
    .max(10)
    .optional()
    .describe("The subsystems or features this solution is made of"),
  reason: z.string().describe("Why it fits this customer's needs"),
  package: z.string().optional().describe("Subscription package name, if any"),
});

/**
 * BOD's own sales consulting card (not a Diwus component). The model sometimes makes up a value for the optional labels
 * (`priority`, `kind`): `.catch` drops or replaces that label instead of rejecting the whole plan.
 */
export const consultationPlanSchema = z.object({
  customer: z.string().describe("Customer or lead name"),
  industry: z.string().optional(),
  scenario: z
    .enum(["upsell", "roadmap"])
    .describe(
      "upsell: already uses our software or projects; roadmap: new customer or no software yet. Both get a proposal",
    ),
  summary: z.string().optional(),
  current_systems: z
    .array(z.string())
    .max(10)
    .optional()
    .describe("Software or systems the customer uses today"),
  needs: z
    .array(
      z.object({
        title: z.string(),
        detail: z.string().optional(),
        priority: z.enum(["high", "medium", "low"]).optional().catch(undefined),
      }),
    )
    .min(1)
    .max(10),
  solutions: z
    .array(planSolution)
    .min(1)
    .max(8)
    .describe(
      "One entry per proposal, not per product: an entry covers all its subsystems. Several entries only for alternatives",
    ),
  questions: z
    .array(z.object({ question: z.string(), purpose: z.string().optional() }))
    .max(10)
    .optional()
    .describe("Questions to ask the customer first"),
  attachments: z
    .array(
      z.object({
        title: z.string(),
        kind: z.enum(["solution", "profile", "document", "quote"]).optional().catch("document"),
        source: z.string().optional().describe("Document source from the tools, e.g. company"),
        document_id: z.number().int().optional().describe("documentId from the tools"),
        href: z.string().optional().describe("Link, only when there is no document_id"),
      }),
    )
    .max(8)
    .optional(),
  next_step: z.string().optional(),
});

/** Plans of old chats also carry the kind of proposal (L1–L3) and delivery stages; the steps of `ui_bod_view` replaced both. */
export const savedConsultationPlanSchema = consultationPlanSchema.extend({
  solutions: z
    .array(planSolution.extend({ level: z.enum(["L1", "L2", "L3"]).optional().catch(undefined) }))
    .min(1)
    .max(8),
  roadmap: z
    .array(
      z.object({
        title: z.string(),
        timeframe: z.string().optional(),
        items: z.array(z.string()).max(10).optional(),
      }),
    )
    .max(6)
    .optional(),
});

const bodViewExpansion = z.object({
  when: z
    .string()
    .optional()
    .describe("The condition or time that makes this step worth doing, without the word for when"),
  additions: z
    .array(
      z.object({
        name: z.string().describe("Subsystem or feature to add"),
        benefit: z.string().describe("What the customer gains from it"),
        connects_to: z.string().optional().describe("The part of the solution it connects to"),
        package: z.string().optional().describe("Subscription package name, if any"),
      }),
    )
    .min(1)
    .max(6),
});

/**
 * BOD's own card: the final solution for one customer. `.catch` leaves out a broken picture or an empty expansion step
 * instead of rejecting the whole card.
 */
export const bodViewSchema = z.object({
  customer: z.string().describe("Customer or lead name"),
  title: z.string().describe("Name of the solution, at most about 10 words"),
  image: z
    .object({
      attachment_id: z
        .string()
        .optional()
        .describe("Attachment id (att_<uuid>) of a picture you created"),
      file_name: z.string().optional().describe("File name of that picture"),
      source: z.string().optional().describe("Source of a library picture, e.g. company"),
      document_id: z.number().int().optional().describe("documentId of a library picture"),
    })
    .optional()
    .catch(undefined)
    .describe(
      "Header picture, 16:9: attachment_id, or source and document_id. The card writes the title over its lower third and puts the Mebisoft logo in the top right corner",
    ),
  step_1: z
    .object({
      summary: z.string().optional(),
      subsystems: z
        .array(
          z.object({
            name: z.string().describe("Subsystem or feature"),
            role: z.string().describe("Its role in this solution, for this customer"),
            package: z.string().optional().describe("Subscription package name, if any"),
          }),
        )
        .min(1)
        .max(8),
    })
    .describe("The subsystems that meet the customer's requirements now"),
  step_2: bodViewExpansion
    .optional()
    .catch(undefined)
    .describe("First expansion after step 1. Leave out when nothing fits"),
  step_3: bodViewExpansion
    .optional()
    .catch(undefined)
    .describe("Next expansion after step 2. Leave out when nothing fits or there is no step 2"),
  next_actions: z
    .array(
      z.object({
        label: z.string().describe("Short button text, at most about 6 words"),
        message: z.string().describe("Sent as the user's next message when they press the button"),
      }),
    )
    .min(1)
    .max(4)
    .describe("What to do now, most useful first"),
});

/** BOD's own card of old chats: what to add after the solution a customer already has. */
export const upgradePathSchema = z.object({
  customer: z.string().describe("Customer or lead name"),
  starting_solution: z
    .string()
    .describe("The solution the customer agreed to, or the Mebisoft software they use today"),
  items: z
    .array(
      z.object({
        name: z.string().describe("Subsystem or feature to add"),
        improves: z.string().describe("What it improves for this customer"),
        connects_to: z
          .string()
          .optional()
          .describe("The part of the current solution it connects to"),
        when: z.string().optional().describe("The condition or time that makes it worth doing"),
        package: z.string().optional().describe("Subscription package name, if any"),
      }),
    )
    .min(1)
    .max(5)
    .describe("Most useful first"),
});

export type TableArgs = z.infer<typeof tableSchema>;
export type ListArgs = z.infer<typeof listSchema>;
export type ConfirmArgs = z.infer<typeof confirmSchema>;
export type FormArgs = z.infer<typeof formSchema>;
export type MarkdownArgs = z.infer<typeof markdownSchema>;
export type CardArgs = z.infer<typeof cardSchema>;
export type ProductCardArgs = z.infer<typeof productCardSchema>;
export type ChartArgs = z.infer<typeof chartSchema>;
export type StatsArgs = z.infer<typeof statsSchema>;
export type CompareArgs = z.infer<typeof compareSchema>;
export type StepsArgs = z.infer<typeof stepsSchema>;
export type TimelineArgs = z.infer<typeof timelineSchema>;
export type WorkflowArgs = z.infer<typeof workflowSchema>;
export type ConsultationPlanArgs = z.infer<typeof savedConsultationPlanSchema>;
export type BodViewArgs = z.infer<typeof bodViewSchema>;
export type UpgradePathArgs = z.infer<typeof upgradePathSchema>;
export type GenUiValueFormat = {
  format?: "number" | "percent" | "currency";
  currency?: string;
  unit?: string;
};

/** The expansion steps to draw, numbered without a gap: a step 3 that came without a step 2 is the first expansion. */
export const bodViewExpansions = ({ step_2, step_3 }: BodViewArgs) => {
  const steps = [step_2, step_3].filter((step) => step !== undefined);
  return steps.map((step, index) => ({ number: index === 0 ? (2 as const) : (3 as const), step }));
};

/** Only http(s) links and BOD-relative paths are rendered; anything else is dropped. */
export const safeHref = (href: string | undefined): string | undefined => {
  if (!href) return undefined;
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  try {
    const url = new URL(href);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
};

/** Parses a tool result string (JSON) into an object, or null. */
export const parseToolResult = (raw: string | undefined): Record<string, unknown> | null => {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
};

/** Props every GenUI view receives: validated args, `respond` while the run waits on the user, `result` once answered. */
export interface GenUiViewProps<A> {
  args: A;
  respond?: (result: unknown) => Promise<void>;
  result?: string;
}
