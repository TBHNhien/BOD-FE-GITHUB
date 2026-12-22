/**
 * Đọc cú pháp flowchart của Mermaid (định dạng AI dùng để tả sơ đồ) thành dữ liệu để vẽ bằng xyflow.
 * Chỉ hỗ trợ `flowchart` / `graph`; loại sơ đồ khác hoặc sai cú pháp trả về `null` để hiện lại mã gốc.
 */

export type FlowDirection = "TB" | "BT" | "LR" | "RL";
export type FlowShape = "box" | "round" | "data" | "decision";
export type FlowLine = "solid" | "dashed" | "thick";

export interface FlowNode {
  id: string;
  label: string;
  shape: FlowShape;
  groupId?: string;
}

/** `source` / `target` là id của ô hoặc của nhóm (`subgraph`). */
export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  label: string;
  line: FlowLine;
  startArrow: boolean;
  endArrow: boolean;
}

export interface FlowGroup {
  id: string;
  label: string;
  parentId?: string;
}

export interface FlowGraph {
  direction: FlowDirection;
  nodes: FlowNode[];
  edges: FlowEdge[];
  groups: FlowGroup[];
}

const HEADER_RE =
  /^\s*(?:flowchart(?:-elk)?|graph)(?:[^\S\n]+(TB|TD|BT|LR|RL))?[^\S\n]*(?=[;\n]|$)/;
const FRONTMATTER_RE = /^\s*---[^\S\n]*\n[\s\S]*?\n---[^\S\n]*(?=\n)/;
const COMMENT_RE = /^[^\S\n]*%%.*$/gm;

const GAP_RE = /[\s;]*/y;
const STATEMENT_END_RE = /[^\S\n]*(?=[;\n]|$)/y;
const IGNORED_RE =
  /(?:classDef|class|style|linkStyle|click|direction|accTitle|accDescr)(?=[^\S\n]|:)[^\n;]*/y;
const SUBGRAPH_RE = /subgraph(?=[^\S\n]|$)[^\S\n]*([^\n]*)/y;
const GROUP_END_RE = /end(?=[^\S\n]*(?:[;\n]|$))/y;
const GROUP_TITLE_RE = /^(\S+?)[^\S\n]*\[\s*(?:"([^"]*)"|([^\]"]*))\s*\]$/;

const NODE_ID_RE = /[\p{L}\p{M}\p{N}_](?:[\p{L}\p{M}\p{N}_.]|-(?![-.]))*/uy;
const NODE_CLASS_RE = /:::[\w-]+/y;
const NODE_ATTRS_RE = /@\{([^}]*)\}/y;
const AMPERSAND_RE = /[^\S\n]*&[^\S\n]*/y;

const LINK_RE = /[^\S\n]*([<xo]?)(-{2,}[->]|={2,}[=>]|-\.+->?|(?:-{2,}|={2,}|-\.+-)[xo](?=[\s|]))/y;
const HIDDEN_LINK_RE = /[^\S\n]*~{3,}/y;
const TEXT_LINK_RE =
  /[^\S\n]*([<xo]?)(?:--|==|-\.)(?:\s*"([^"]*)"\s*|([^\n"|]+?))(-{2,}[->xo]|={2,}[=>xo]|\.+-[>xo]?)/y;
const LINK_LABEL_RE = /[^\S\n]*\|(?:\s*"([^"]*)"\s*|([^|\n]*))\|/y;
const LINK_GAP_RE = /[^\S\n]*/y;

const escapeRe = (text: string) => text.replace(/[\\^$.*+?()[\]{}|/]/g, "\\$&");

/** Dấu mở dài xét trước, vì `(((` cũng bắt đầu bằng `(`. */
const SHAPES = (
  [
    ["(((", [")))"], "round"],
    ["((", ["))"], "round"],
    ["([", ["])"], "round"],
    ["[(", [")]"], "data"],
    ["[[", ["]]"], "box"],
    ["[/", ["/]", "\\]"], "box"],
    ["[\\", ["\\]", "/]"], "box"],
    ["{{", ["}}"], "box"],
    ["{", ["}"], "decision"],
    ["(", [")"], "box"],
    ["[", ["]"], "box"],
    [">", ["]"], "box"],
  ] satisfies [string, string[], FlowShape][]
).map(([open, closes, shape]) => ({
  shape: shape as FlowShape,
  re: new RegExp(
    `${escapeRe(open)}(?:\\s*"([^"]*)"\\s*|([^\\n"[\\]{}]*?))(?:${closes.map(escapeRe).join("|")})`,
    "y",
  ),
}));

const ATTR_SHAPES: Record<string, FlowShape> = {
  cyl: "data",
  cylinder: "data",
  database: "data",
  db: "data",
  diam: "decision",
  diamond: "decision",
  decision: "decision",
  question: "decision",
  circle: "round",
  circ: "round",
  stadium: "round",
  pill: "round",
  terminal: "round",
};

const ENTITIES: Record<string, string> = { quot: '"', amp: "&", lt: "<", gt: ">", nbsp: " " };

const cleanLabel = (raw: string) =>
  raw
    .replace(/<br\s*\/?>|\\n/gi, "\n")
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(/^\s*`([\s\S]*)`\s*$/, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\bfa[a-z]?:fa-[\w-]+\s*/g, "")
    .replace(/[#&](quot|amp|lt|gt|nbsp);/g, (_, name: string) => ENTITIES[name])
    .replace(/&?#(\d{1,6});/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .split("\n")
    .map((line) => line.trim())
    .join("\n")
    .trim();

const lineOf = (link: string): FlowLine => {
  if (link.includes("=")) return "thick";
  return link.includes(".") ? "dashed" : "solid";
};

export const parseFlowchart = (code: string): FlowGraph | null => {
  const source = code
    .replace(/\r\n?/g, "\n")
    .replace(FRONTMATTER_RE, "")
    .replace(/%%\{[\s\S]*?\}%%/g, "")
    .replace(COMMENT_RE, "");
  const header = HEADER_RE.exec(source);
  if (!header) return null;

  let pos = header[0].length;
  const take = (re: RegExp) => {
    re.lastIndex = pos;
    const match = re.exec(source);
    if (match) pos = re.lastIndex;
    return match;
  };

  const nodes = new Map<string, FlowNode>();
  const groups = new Map<string, FlowGroup>();
  const edges: FlowEdge[] = [];
  const openGroups: string[] = [];

  const takeNode = (): string | null => {
    const id = take(NODE_ID_RE)?.[0];
    if (!id) return null;
    const node: FlowNode = nodes.get(id) ?? { id, label: id, shape: "box" };
    nodes.set(id, node);
    node.groupId ??= openGroups.at(-1);

    const attrs = take(NODE_ATTRS_RE)?.[1];
    if (attrs !== undefined) {
      const label = /\blabel\s*:\s*"([^"]*)"/.exec(attrs)?.[1];
      const shape = /\bshape\s*:\s*"?([\w-]+)/.exec(attrs)?.[1];
      if (label) node.label = cleanLabel(label) || id;
      if (shape) node.shape = ATTR_SHAPES[shape] ?? "box";
    } else {
      for (const { re, shape } of SHAPES) {
        const match = take(re);
        if (!match) continue;
        node.label = cleanLabel(match[1] ?? match[2] ?? "") || id;
        node.shape = shape;
        break;
      }
    }
    take(NODE_CLASS_RE);
    return id;
  };

  /** `A & B & C` */
  const takeNodes = (): string[] | null => {
    const ids: string[] = [];
    do {
      const id = takeNode();
      if (!id) return null;
      ids.push(id);
    } while (take(AMPERSAND_RE));
    return ids;
  };

  const takeLink = (): Omit<FlowEdge, "id" | "source" | "target"> | "hidden" | null => {
    if (take(HIDDEN_LINK_RE)) return "hidden";
    const plain = take(LINK_RE);
    const match = plain ?? take(TEXT_LINK_RE);
    if (!match) return null;
    const link = plain ? plain[2] : match[4];
    const inline = plain ? undefined : (match[2] ?? match[3]);
    const piped = take(LINK_LABEL_RE);
    return {
      label: cleanLabel(piped?.[1] ?? piped?.[2] ?? inline ?? ""),
      line: lineOf(link),
      startArrow: match[1] !== "",
      endArrow: /[>xo]$/.test(link),
    };
  };

  const takeChain = (): boolean => {
    let from = takeNodes();
    if (!from) return false;
    while (!take(STATEMENT_END_RE)) {
      const link = takeLink();
      if (!link) return false;
      take(LINK_GAP_RE);
      const to = takeNodes();
      if (!to) return false;
      if (link !== "hidden") {
        for (const sourceId of from) {
          for (const targetId of to) {
            edges.push({ id: `e${edges.length}`, source: sourceId, target: targetId, ...link });
          }
        }
      }
      from = to;
    }
    return true;
  };

  const openGroup = (rest: string) => {
    const text = rest.replace(/;\s*$/, "").trim();
    const titled = GROUP_TITLE_RE.exec(text);
    const title = cleanLabel(titled ? (titled[2] ?? titled[3]) : text.replace(/^"([^"]*)"$/, "$1"));
    const id = titled?.[1] ?? (title || `group-${groups.size}`);
    groups.set(id, { id, label: title, parentId: openGroups.at(-1) });
    openGroups.push(id);
  };

  while (true) {
    take(GAP_RE);
    if (pos >= source.length) break;
    if (take(IGNORED_RE)) continue;
    const subgraph = take(SUBGRAPH_RE);
    if (subgraph) {
      openGroup(subgraph[1]);
      continue;
    }
    if (take(GROUP_END_RE)) {
      if (!openGroups.pop()) return null;
      continue;
    }
    if (!takeChain()) return null;
  }

  // Tên nhóm đứng ở đầu mũi tên cũng được đọc như một ô: bỏ ô đó, giữ nhóm.
  for (const id of groups.keys()) nodes.delete(id);
  const filled = new Set<string>();
  for (const node of nodes.values()) {
    let groupId = node.groupId;
    while (groupId && !filled.has(groupId)) {
      filled.add(groupId);
      groupId = groups.get(groupId)?.parentId;
    }
  }
  // Nhóm rỗng không có gì để bao quanh nên vẽ như một ô.
  for (const { id, label, parentId } of [...groups.values()]) {
    if (filled.has(id)) continue;
    groups.delete(id);
    nodes.set(id, { id, label: label || id, shape: "box", groupId: parentId });
    let groupId = parentId;
    while (groupId && !filled.has(groupId)) {
      filled.add(groupId);
      groupId = groups.get(groupId)?.parentId;
    }
  }

  if (nodes.size === 0) return null;
  return {
    direction: header[1] && header[1] !== "TD" ? (header[1] as FlowDirection) : "TB",
    nodes: [...nodes.values()],
    edges,
    groups: [...groups.values()],
  };
};
