import {
  createLibrary,
  createParser,
  defineComponent,
  type ElementNode,
} from "@openuidev/lang-core";
import { z } from "zod";
import type { GenUiToolName } from "./genui.schema";

/**
 * The display cards in OpenUI Lang (https://openui.com): the model writes them as ```openui blocks inside its reply, so
 * a card needs no tool call and no extra request. `OPENUI_PROMPT` goes to `bod-api` as AG-UI context under
 * `OPENUI_CONTEXT_KEY`; the key tells it to stop offering the `ui_*` tools these cards replace.
 *
 * Required arguments go by position, optional ones by name in one last `{ }`: with every argument by position the model
 * miscounted the `null`s in between, and values landed in the wrong place or were lost. The order of the required ones is
 * the contract with saved chats: never change it.
 * `ui_form`, `ui_confirm` and `ui_file_card` stay tools: they pause the run, stand in for an approval, or need `bod-api`.
 */
export const OPENUI_CONTEXT_KEY = "openui-lang";

type Props = Record<string, unknown>;
type Shape = Record<string, z.ZodType>;

const text = z.string();
const optionalText = z.string().optional();
const optionalNumber = z.number().optional();
const texts = z.array(z.string()).optional();
const cell = z.union([z.string(), z.number(), z.boolean(), z.null()]);
const stepStatus = z.enum(["pending", "active", "done", "failed", "skipped"]).optional();
const valueFormat = z.enum(["number", "percent", "currency"]).optional();

const OPTIONS = "options";
const shapes = new Map<string, Shape>();

/** `args` go by position; `options` by name in the last argument. */
const define = (name: string, description: string, args: Shape, options?: Shape) => {
  shapes.set(name, { ...args, ...options });
  const props = z.object({ ...args, ...(options && { [OPTIONS]: z.object(options).optional() }) });
  return defineComponent({ name, description, props, component: null });
};

// --- Parts of the cards ---
// Not "Action": OpenUI Lang keeps that name for its own built-in, and would read the button as something else.
const Button = define(
  "Button",
  "tool: one of your own tools to call after the user picks it",
  { id: text, label: text },
  { tool: optionalText },
);
const Col = define(
  "Col",
  "Typed column. id, source and documentId columns are not shown: they identify the row, or the document it is about",
  {
    label: text,
    type: z.enum(["number", "currency", "percent", "date", "badge", "id", "source", "documentId"]),
  },
);
const Item = define(
  "Item",
  "",
  { id: text, title: text },
  { subtitle: optionalText, badge: optionalText, href: optionalText },
);
const Series = define(
  "Series",
  "One value per label; as places a combo series",
  { name: text, values: z.array(z.number().nullable()) },
  { as: z.enum(["bar", "line"]).optional() },
);
const Stat = define(
  "Stat",
  "",
  { label: text, value: z.union([z.number(), z.string()]) },
  {
    format: valueFormat,
    currency: optionalText,
    unit: optionalText,
    caption: optionalText,
    delta: optionalNumber,
    delta_format: z.enum(["percent", "number"]).optional(),
    delta_label: optionalText,
    good: z.enum(["up", "down"]).optional(),
    trend: z.array(z.number()).optional(),
  },
);
const Attr = define(
  "Attr",
  "A row of the comparison",
  { label: text },
  {
    type: z.enum(["text", "number", "currency", "rating", "boolean"]).optional(),
    unit: optionalText,
    better: z.enum(["higher", "lower"]).optional(),
  },
);
const Option = define(
  "Option",
  "values: one per Attr, in the same order",
  { id: text, name: text, values: z.array(cell) },
  { subtitle: optionalText, badge: optionalText, href: optionalText, image_url: optionalText },
);
const Step = define("Step", "", { title: text }, { status: stepStatus, description: optionalText });
const Event = define(
  "Event",
  "time: ISO 8601 or text",
  { time: text, title: text },
  {
    description: optionalText,
    tone: z.enum(["neutral", "info", "success", "warning", "danger"]).optional(),
    href: optionalText,
  },
);
const Stage = define(
  "Stage",
  "depends_on: ids of earlier stages it waits for",
  { id: text, title: text },
  { depends_on: texts, status: stepStatus, description: optionalText, tool: optionalText },
);
const Need = define(
  "Need",
  "",
  { title: text },
  { priority: z.enum(["high", "medium", "low"]).optional(), detail: optionalText },
);
const Solution = define(
  "Solution",
  "reason: why it fits this customer's needs. package: subscription package name",
  { name: text, reason: text },
  { subsystems: texts, package: optionalText },
);
const Question = define("Question", "", { question: text }, { purpose: optionalText });
const Attachment = define(
  "Attachment",
  "source and document_id from the tools; href only when there is no document_id or the source is product: then its webUrl",
  { title: text },
  {
    kind: z.enum(["solution", "profile", "document", "quote"]).optional(),
    source: optionalText,
    document_id: optionalNumber,
    href: optionalText,
  },
);
const Subsystem = define(
  "Subsystem",
  "role: its role in this solution, for this customer. package: subscription package name",
  { name: text, role: text },
  { package: optionalText },
);
const FirstStep = define(
  "FirstStep",
  "Step 1: the 1 to 8 subsystems that meet the customer's requirements now",
  { subsystems: z.array(Subsystem.ref) },
  { summary: optionalText },
);
const Addition = define(
  "Addition",
  "benefit: what the customer gains. connects_to: the part of the solution it connects to",
  { name: text, benefit: text },
  { connects_to: optionalText, package: optionalText },
);
const Expansion = define(
  "Expansion",
  "Step 2 or 3: 1 to 6 additions. when: the condition or time that makes it worth doing, without the word for when",
  { additions: z.array(Addition.ref) },
  { when: optionalText },
);
const NextAction = define(
  "NextAction",
  "label: button text, at most about 6 words. message: sent as the user's next message",
  { label: text, message: text },
);

// --- Cards ---
const Table = define(
  "Table",
  "Rows of cells in column order; a plain string is a text column. With actions the user picks rows and an action, and needs an id column",
  {
    title: text,
    columns: z.array(z.union([z.string(), Col.ref])),
    rows: z.array(z.array(cell)),
  },
  { currency: optionalText, actions: z.array(Button.ref).optional() },
);
const List = define(
  "List",
  "Items; select asks the user to choose",
  { title: text, items: z.array(Item.ref) },
  { select: z.enum(["none", "single", "multi"]).optional(), submit_label: optionalText },
);
const Card = define(
  "Card",
  "One record (person, company, project, lead, task). fields: [label, value] pairs. progress: 0 to 100",
  { title: text },
  {
    fields: z.array(z.array(z.string())).optional(),
    subtitle: optionalText,
    description: optionalText,
    status: optionalText,
    priority: z.enum(["low", "medium", "high", "urgent"]).optional(),
    labels: texts,
    assignee: optionalText,
    due: optionalText,
    progress: optionalNumber,
    href: optionalText,
    id: optionalText,
    actions: z.array(Button.ref).optional(),
  },
);
const ProductCard = define(
  "ProductCard",
  "A product or service. rating: 0 to 5",
  { name: text, price: z.number(), currency: text },
  {
    description: optionalText,
    badge: optionalText,
    rating: optionalNumber,
    review_count: optionalNumber,
    compare_at_price: optionalNumber,
    in_stock: z.boolean().optional(),
    image_url: optionalText,
    href: optionalText,
    id: optionalText,
    actions: z.array(Button.ref).optional(),
  },
);
const Chart = define(
  "Chart",
  "Chart of numbers you already have. For money: format currency and currency VND",
  {
    type: z.enum(["bar", "line", "area", "combo", "pie", "donut", "funnel"]),
    title: text,
    labels: z.array(z.string()),
    series: z.array(Series.ref),
  },
  {
    format: valueFormat,
    currency: optionalText,
    unit: optionalText,
    x_label: optionalText,
    y_label: optionalText,
    stacked: z.union([z.boolean(), z.literal("percent")]).optional(),
    horizontal: z.boolean().optional(),
    total_label: optionalText,
    caption: optionalText,
  },
);
const Stats = define(
  "Stats",
  "1 to 8 KPI tiles",
  { stats: z.array(Stat.ref) },
  { title: optionalText },
);
const Compare = define(
  "Compare",
  "2 to 4 options side by side. recommended: an option id. select single lets the user choose one",
  { title: text, attributes: z.array(Attr.ref), items: z.array(Option.ref) },
  {
    recommended: optionalText,
    currency: optionalText,
    select: z.enum(["none", "single"]).optional(),
    choose_label: optionalText,
  },
);
const Steps = define("Steps", "Checklist", { title: text, steps: z.array(Step.ref) });
const Timeline = define("Timeline", "Dated events in order", {
  title: text,
  events: z.array(Event.ref),
});
const Workflow = define(
  "Workflow",
  "Plan of stages",
  { title: text, steps: z.array(Stage.ref) },
  { summary: optionalText },
);
const Markdown = define(
  "Markdown",
  "Long formatted text in GitHub Markdown, no HTML",
  { content: text },
  { title: optionalText },
);
const ConsultationPlan = define(
  "ConsultationPlan",
  "One customer's sales consulting plan. scenario upsell: already uses our software; roadmap: does not. solutions: one per proposal, several only for alternatives. attachments: one document for every subsystem, then profile and quote",
  {
    customer: text,
    scenario: z.enum(["upsell", "roadmap"]),
    needs: z.array(Need.ref),
    solutions: z.array(Solution.ref),
  },
  {
    questions: z.array(Question.ref).optional(),
    attachments: z.array(Attachment.ref).optional(),
    industry: optionalText,
    current_systems: texts,
    summary: optionalText,
    next_step: optionalText,
  },
);
const BodView = define(
  "BodView",
  "The final solution for one customer: cover, steps, and what to do now. steps: FirstStep, then an Expansion for step 2 and one for step 3, only when something fits",
  {
    customer: text,
    title: text,
    steps: z.array(z.union([FirstStep.ref, Expansion.ref])),
    next_actions: z.array(NextAction.ref),
  },
);

const CARDS = [
  Table,
  List,
  Card,
  ProductCard,
  Chart,
  Stats,
  Compare,
  Steps,
  Timeline,
  Workflow,
  Markdown,
  ConsultationPlan,
  BodView,
] as const;

const Cards = define("Cards", "Root of every block", {
  cards: z.array(
    z.union([
      Table.ref,
      List.ref,
      Card.ref,
      ProductCard.ref,
      Chart.ref,
      Stats.ref,
      Compare.ref,
      Steps.ref,
      Timeline.ref,
      Workflow.ref,
      Markdown.ref,
      ConsultationPlan.ref,
      BodView.ref,
    ]),
  ),
});

const library = createLibrary({
  root: Cards.name,
  components: [
    Cards,
    ...CARDS,
    Button,
    Col,
    Item,
    Series,
    Stat,
    Attr,
    Option,
    Step,
    Event,
    Stage,
    Need,
    Solution,
    Question,
    Attachment,
    Subsystem,
    FirstStep,
    Addition,
    Expansion,
    NextAction,
  ],
});

/** The `ui_*` tool each card replaces; its schema and view still validate and draw the card. */
const TOOL_BY_CARD: Readonly<Record<string, GenUiToolName>> = {
  Table: "ui_table",
  List: "ui_list",
  Card: "ui_card",
  ProductCard: "ui_product_card",
  Chart: "ui_chart",
  Stats: "ui_stats",
  Compare: "ui_compare",
  Steps: "ui_steps",
  Timeline: "ui_timeline",
  Workflow: "ui_workflow",
  Markdown: "ui_markdown",
  ConsultationPlan: "ui_consultation_plan",
  BodView: "ui_bod_view",
};

const signatures = Object.values(library.toSpec().components)
  .map(({ signature, description }) => ({
    signature: signature.replace(`${OPTIONS}?: `, ""),
    description,
  }))
  .map(({ signature, description }) => (description ? `${signature} — ${description}` : signature))
  .join("\n");

/**
 * Written here instead of `library.prompt()`: that one asks for a reply of code only, and for later blocks with just the
 * changed statements, while here cards sit between normal text and every block stands alone.
 */
export const OPENUI_PROMPT = `Cards: show structured results as cards, written in OpenUI Lang in a fenced block inside your reply, with your text before and after it. A card is on screen as soon as you write it: there is no tool to call, and no ui_* tool for the cards below. Example:

\`\`\`openui
root = Cards([t])
t = Table("Khách hàng ưu tiên", ["Khách hàng", Col("Giá trị", "currency"), "Lý do"], [["An Nhiên", 1200000000, "Cần gấp trong quý 1"], ["Bình Minh", 750000000, null]], {currency: "VND"})
\`\`\`

- Show only the cards the answer needs. One block can hold several: Cards([a, b]).
- One statement per line, name = expression. The first is root = Cards([...]); define every name you use, and use every name you define. A block cannot use names of another block.
- Expressions: "text", numbers, true, false, null, [arrays] and Component(...). No calculations.
- Required arguments go by position, in the order of the signature. Optional ones go by name in one { } at the end, with only the names you need: Stat("Doanh thu", 1950000000, {format: "currency", currency: "VND"}).
- In text write \\" for a quote and \\n for a line break.
- When a card has actions or a select, end your reply after it: the user's choice arrives as their next message.

${signatures}`;

export interface OpenUiCard {
  toolName: GenUiToolName;
  args: Props;
}

const isElement = (value: unknown): value is ElementNode =>
  typeof value === "object" && value !== null && (value as { type?: unknown }).type === "element";

/**
 * Elements to plain objects. A skipped argument is `null` in OpenUI Lang and absent in the card schemas.
 * `isTail`: the text ends inside this value. The parser marks every element of an unfinished statement as partial, but
 * only the one at the tail can hold half a word where the schema wants a fixed one, so only that one is left out.
 */
const toPlain = (value: unknown, isTail: boolean): unknown => {
  if (Array.isArray(value)) {
    const last: unknown = value.at(-1);
    if (isTail && isElement(last)) return value.slice(0, -1).map((item) => toPlain(item, false));
    return value.map((item, index) => toPlain(item, isTail && index === value.length - 1));
  }
  return isElement(value) ? toPlainProps(value, isTail) : value;
};

const hasElement = (value: unknown): boolean =>
  Array.isArray(value) ? value.some(hasElement) : isElement(value);

/** An optional value that does not fit, such as a made-up priority, is left out: the card is worth more than its label. */
const isMisplaced = (typeName: string, key: string, value: unknown) => {
  const schema = shapes.get(typeName)?.[key];
  return schema?.isOptional() === true && !hasElement(value) && !schema.safeParse(value).success;
};

const toPlainProps = ({ typeName, props }: ElementNode, isTail: boolean): Props => {
  const { [OPTIONS]: options, ...args } = props;
  const named = typeof options === "object" && options !== null ? options : {};
  const written = Object.entries({ ...args, ...named }).filter(([, value]) => value !== undefined);
  return Object.fromEntries(
    written.flatMap(([key, value], index) =>
      value === null || isMisplaced(typeName, key, value)
        ? []
        : [[key, toPlain(value, isTail && index === written.length - 1)]],
    ),
  );
};

const arrayOf = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

const HIDDEN_COLUMNS = new Set(["id", "source", "documentId"]);

const toTableArgs = ({ columns, rows, ...rest }: Props): Props => {
  const all = arrayOf(columns).map((column, index) => {
    const { label, type } = (typeof column === "string" ? { label: column } : column) as {
      label: string;
      type?: string;
    };
    const hidden = type !== undefined && HIDDEN_COLUMNS.has(type);
    return { key: hidden ? type : `c${index}`, label, type, hidden };
  });
  return {
    ...rest,
    columns: all
      .filter(({ hidden }) => !hidden)
      .map(({ key, label, type }) => ({ key, label, ...(type && { type }) })),
    rows: arrayOf(rows).map((row) =>
      Object.fromEntries(arrayOf(row).flatMap((value, i) => (all[i] ? [[all[i].key, value]] : []))),
    ),
  };
};

const toCompareArgs = ({ attributes, items, ...rest }: Props): Props => ({
  ...rest,
  attributes: arrayOf(attributes).map((attribute, i) => ({
    key: `a${i}`,
    ...(attribute as Props),
  })),
  items: arrayOf(items).map((item) => {
    const { values, ...option } = item as Props;
    return {
      ...option,
      values: Object.fromEntries(arrayOf(values).map((value, i) => [`a${i}`, value])),
    };
  }),
});

const toBodViewArgs = ({ steps, ...rest }: Props): Props => {
  const all = arrayOf(steps) as Props[];
  const [second, third] = all.filter((step) => "additions" in step);
  return {
    ...rest,
    step_1: all.find((step) => "subsystems" in step),
    ...(second && { step_2: second }),
    ...(third && { step_3: third }),
  };
};

const toCardArgs = ({ fields, ...rest }: Props): Props => ({
  ...rest,
  ...(fields !== undefined && {
    fields: arrayOf(fields).flatMap((pair) => {
      const [label, value] = arrayOf(pair);
      return value === undefined ? [] : [{ label, value }];
    }),
  }),
});

const ARGS_ADAPTERS: Partial<Record<GenUiToolName, (props: Props) => Props>> = {
  ui_table: toTableArgs,
  ui_compare: toCompareArgs,
  ui_card: toCardArgs,
  ui_bod_view: toBodViewArgs,
};

const parser = createParser(library.toJSONSchema(), library.root);

/** The parser drops a part of the block with one of these, so the reply would silently miss it. */
const LOST_CODES = new Set<string>([
  "missing-required",
  "null-required",
  "unknown-component",
  "excess-args",
]);

/** Reads one ```openui block. While it streams, what is not written yet is left out instead of reported. */
export const parseOpenUiCards = (
  source: string,
  isStreaming = false,
): { cards: OpenUiCard[]; hasLostPart: boolean } => {
  const { root, meta } = parser.parse(source);
  const nodes = root?.typeName === Cards.name ? arrayOf(root.props.cards) : root ? [root] : [];
  const cards = nodes.filter(isElement).flatMap((node) => {
    const toolName = TOOL_BY_CARD[node.typeName];
    if (!toolName) return [];
    const args = toPlainProps(node, isStreaming && node.partial);
    return [{ toolName, args: ARGS_ADAPTERS[toolName]?.(args) ?? args }];
  });
  const hasLostPart =
    !isStreaming && (cards.length === 0 || meta.errors.some(({ code }) => LOST_CODES.has(code)));
  return { cards, hasLostPart };
};

const labelOf = (item: unknown): string => {
  const { title, name, label } = (item ?? {}) as Props;
  return [title, name, label].find((value) => typeof value === "string") ?? "";
};

/** The user's choice on a card as their next message, in the words on the card: the model never sees a tool result for it. */
export const describeOpenUiChoice = ({ args }: OpenUiCard, answer: unknown): string => {
  const { action, row_ids: rowIds, selected } = (answer ?? {}) as Props;
  const actionLabel = labelOf(arrayOf(args.actions).find((item) => (item as Props).id === action));
  const [firstColumn] = arrayOf(args.columns) as { key: string }[];

  const names = Array.isArray(rowIds)
    ? (arrayOf(args.rows) as Props[])
        .filter((row, index) => rowIds.includes(String(row.id ?? index)))
        .map((row) => String(row[firstColumn?.key ?? "id"] ?? row.id ?? ""))
    : Array.isArray(selected)
      ? arrayOf(args.items)
          .filter((item) => selected.includes((item as Props).id))
          .map(labelOf)
      : [labelOf(args)];
  const chosen = names.filter(Boolean).join("; ");
  return [actionLabel, chosen].filter(Boolean).join(": ");
};
