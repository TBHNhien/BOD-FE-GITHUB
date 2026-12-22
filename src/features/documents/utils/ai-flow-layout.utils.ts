import { Graph, layout, type EdgeLabel, type GraphLabel, type NodeLabel } from "@dagrejs/dagre";
import type { FlowDirection, FlowGraph } from "./ai-flowchart.utils";

export interface FlowPoint {
  x: number;
  y: number;
}

export interface FlowSize {
  width: number;
  height: number;
}

export type FlowRect = FlowPoint & FlowSize;

/** Kích thước thật (đo trên DOM) của từng ô theo id ô và từng nhãn mũi tên theo id mũi tên. */
export interface FlowSizes {
  nodes: Map<string, FlowSize>;
  labels: Map<string, FlowSize>;
}

export interface FlowLayout extends FlowSize {
  direction: FlowDirection;
  /** Góc trên bên trái và kích thước, theo id. */
  nodes: Map<string, FlowRect>;
  groups: Map<string, FlowRect>;
  edges: Map<string, { points: FlowPoint[]; label: FlowPoint }>;
}

const ROTATED: Record<FlowDirection, FlowDirection> = { LR: "TB", RL: "TB", TB: "LR", BT: "LR" };
/** Khoảng cách giữa hai hàng ô; dagre chia đôi để chừa một hàng cho nhãn mũi tên ở giữa. */
const RANK_GAP = 72;
/** Đoạn thẳng sát ô, đủ chỗ cho đầu mũi tên. */
const STUB = 12;
const CURVE_STEPS = 32;
const ARROW_LENGTH = 9;
const ARROW_HALF_WIDTH = 4.5;

const nodeKey = (id: string) => `n:${id}`;
const groupKey = (id: string) => `g:${id}`;

const toRect = ({ x = 0, y = 0, width, height }: NodeLabel): FlowRect => ({
  x: x - width / 2,
  y: y - height / 2,
  width,
  height,
});

const isInside = (point: FlowPoint, rect: FlowRect) =>
  point.x >= rect.x &&
  point.x <= rect.x + rect.width &&
  point.y >= rect.y &&
  point.y <= rect.y + rect.height;

/** Đoạn đầu nằm trong khung nhóm thì cắt đi, để mũi tên bắt đầu từ viền nhóm. */
const startAtBorder = (points: FlowPoint[], rect: FlowRect): FlowPoint[] => {
  const outside = points.findIndex((point) => !isInside(point, rect));
  if (outside <= 0) return points;
  const from = points[outside - 1];
  const to = points[outside];
  const ratio = (start: number, delta: number, min: number, max: number) => {
    if (delta === 0) return Infinity;
    return ((delta > 0 ? max : min) - start) / delta;
  };
  const t = Math.min(
    ratio(from.x, to.x - from.x, rect.x, rect.x + rect.width),
    ratio(from.y, to.y - from.y, rect.y, rect.y + rect.height),
  );
  const border = { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
  return [border, ...points.slice(outside)];
};

interface Route {
  id: string;
  source: string;
  target: string;
  /** Điểm giữa của từng hàng mà mũi tên đi qua, không gồm hai đầu. */
  inner: FlowPoint[];
}

/**
 * dagre chỉ cho điểm giữa mỗi hàng nên nối thẳng các điểm đó sẽ cắt qua nhãn và ô bên cạnh. Ở đây mũi tên
 * đi thẳng hết bề dày của hàng, chỉ uốn cong ở khoảng trống giữa hai hàng, và chia đều chỗ nối trên cạnh ô.
 */
const routeEdges = (
  routes: Route[],
  nodes: Map<string, FlowRect>,
  labels: FlowRect[],
  vertical: boolean,
): Map<string, FlowPoint[]> => {
  const main = (point: FlowPoint) => (vertical ? point.y : point.x);
  const cross = (point: FlowPoint) => (vertical ? point.x : point.y);
  const point = (along: number, across: number): FlowPoint =>
    vertical ? { x: across, y: along } : { x: along, y: across };
  const depth = (rect: FlowRect) => (vertical ? rect.height : rect.width);
  const breadth = (rect: FlowRect) => (vertical ? rect.width : rect.height);

  const blocks = [...nodes.values(), ...labels].map((rect) => ({
    middle: main(rect) + depth(rect) / 2,
    half: depth(rect) / 2,
  }));
  const halfDepthAt = (middle: number) =>
    Math.max(0, ...blocks.filter((b) => Math.abs(b.middle - middle) < 1).map((b) => b.half));

  const bend = (from: FlowPoint, to: FlowPoint): FlowPoint[] => {
    if (Math.abs(cross(from) - cross(to)) < 0.5) return [to];
    return Array.from({ length: CURVE_STEPS }, (_, step) => {
      const t = (step + 1) / CURVE_STEPS;
      return point(
        main(from) + (main(to) - main(from)) * (1.5 * t * (1 - t) + t ** 3),
        cross(from) + (cross(to) - cross(from)) * t * t * (3 - 2 * t),
      );
    });
  };

  const plans = routes.map((route) => {
    const source = nodes.get(route.source)!;
    const target = nodes.get(route.target)!;
    return { ...route, forward: main(target) > main(source) ? 1 : -1 };
  });
  const sides = new Map<string, { key: string; towards: number }[]>();
  const sideOf = (nodeId: string, sign: number) => `${sign}:${nodeId}`;
  const join = (side: string, key: string, towards: number) =>
    sides.set(side, [...(sides.get(side) ?? []), { key, towards }]);
  for (const { id, source, target, inner, forward } of plans) {
    const middleOf = (nodeId: string) => {
      const rect = nodes.get(nodeId)!;
      return cross(rect) + breadth(rect) / 2;
    };
    join(sideOf(source, forward), `${id}:s`, inner[0] ? cross(inner[0]) : middleOf(target));
    const last = inner.at(-1);
    join(sideOf(target, -forward), `${id}:t`, last ? cross(last) : middleOf(source));
  }
  for (const ends of sides.values()) ends.sort((a, b) => a.towards - b.towards);
  const portOf = (nodeId: string, sign: number, key: string) => {
    const rect = nodes.get(nodeId)!;
    const ends = sides.get(sideOf(nodeId, sign)) ?? [];
    const share = (ends.findIndex((end) => end.key === key) + 1) / (ends.length + 1);
    return point(main(rect) + (sign > 0 ? depth(rect) : 0), cross(rect) + breadth(rect) * share);
  };

  return new Map(
    plans.map(({ id, source, target, inner, forward }) => {
      const start = portOf(source, forward, `${id}:s`);
      const end = portOf(target, -forward, `${id}:t`);
      let last = point(main(start) + forward * STUB, cross(start));
      const points = [start, last];
      for (const middle of inner) {
        const half = halfDepthAt(main(middle)) * forward;
        const enter = point(main(middle) - half, cross(middle));
        last = point(main(middle) + half, cross(middle));
        points.push(...bend(points[points.length - 1], enter), last);
      }
      points.push(...bend(last, point(main(end) - forward * STUB, cross(end))), end);
      return [id, points];
    }),
  );
};

const layoutIn = (graph: FlowGraph, sizes: FlowSizes, direction: FlowDirection): FlowLayout => {
  const dagre = new Graph<GraphLabel, NodeLabel, EdgeLabel>({ multigraph: true, compound: true });
  dagre.setGraph({ rankdir: direction, nodesep: 28, edgesep: 20, ranksep: RANK_GAP });

  const groupIds = new Set(graph.groups.map((group) => group.id));
  for (const { id } of graph.groups) dagre.setNode(groupKey(id), { width: 0, height: 0 });
  for (const { id, parentId } of graph.groups) {
    if (parentId) dagre.setParent(groupKey(id), groupKey(parentId));
  }
  for (const { id, groupId } of graph.nodes) {
    dagre.setNode(nodeKey(id), { ...(sizes.nodes.get(id) ?? { width: 0, height: 0 }) });
    if (groupId) dagre.setParent(nodeKey(id), groupKey(groupId));
  }

  // dagre không nối mũi tên vào nhóm được: nối vào một ô bên trong rồi cắt ở viền nhóm.
  const anchorOf = (id: string): string => {
    if (!groupIds.has(id)) return id;
    const member = graph.nodes.find((node) => node.groupId === id);
    if (member) return member.id;
    const child = graph.groups.find((group) => group.parentId === id);
    return child ? anchorOf(child.id) : id;
  };

  const links = graph.edges.filter((edge) => edge.source !== edge.target);
  for (const { id, source, target } of links) {
    dagre.setEdge(
      nodeKey(anchorOf(source)),
      nodeKey(anchorOf(target)),
      { ...(sizes.labels.get(id) ?? { width: 0, height: 0 }), labelpos: "c" },
      id,
    );
  }

  layout(dagre);

  const nodes = new Map(graph.nodes.map(({ id }) => [id, toRect(dagre.node(nodeKey(id)))]));
  const groups = new Map(graph.groups.map(({ id }) => [id, toRect(dagre.node(groupKey(id)))]));
  const placed = links.map((link) => {
    const source = anchorOf(link.source);
    const target = anchorOf(link.target);
    const { points = [], x = 0, y = 0 } = dagre.edge(nodeKey(source), nodeKey(target), link.id);
    return {
      link,
      route: { id: link.id, source, target, inner: points.slice(1, -1) },
      at: { x, y },
    };
  });
  const labels = placed.flatMap(({ link, at }) => {
    const size = sizes.labels.get(link.id);
    return size ? [toRect({ ...at, ...size })] : [];
  });
  const routed = routeEdges(
    placed.map(({ route }) => route),
    nodes,
    labels,
    direction === "TB" || direction === "BT",
  );

  const edges: FlowLayout["edges"] = new Map();
  for (const { link, at } of placed) {
    let points = routed.get(link.id) ?? [];
    const sourceGroup = groups.get(link.source);
    const targetGroup = groups.get(link.target);
    if (sourceGroup) points = startAtBorder(points, sourceGroup);
    if (targetGroup) points = startAtBorder(points.reverse(), targetGroup).reverse();
    edges.set(link.id, { points, label: at });
  }

  const { width = 0, height = 0 } = dagre.graph();
  return {
    direction,
    width: Math.ceil(width),
    height: Math.ceil(height),
    nodes,
    groups,
    edges,
  };
};

/** Giữ hướng AI chọn khi vừa bề ngang; nếu không thì xoay sơ đồ (ngang ↔ dọc) khi cách đó hẹp hơn. */
export const layoutFlow = (
  graph: FlowGraph,
  sizes: FlowSizes,
  availableWidth: number,
): FlowLayout => {
  const preferred = layoutIn(graph, sizes, graph.direction);
  if (preferred.width <= availableWidth) return preferred;
  const rotated = layoutIn(graph, sizes, ROTATED[graph.direction]);
  return rotated.width < preferred.width ? rotated : preferred;
};

const towards = (from: FlowPoint, to: FlowPoint, distance: number): FlowPoint => {
  const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
  return {
    x: from.x + ((to.x - from.x) / length) * distance,
    y: from.y + ((to.y - from.y) / length) * distance,
  };
};

const at = ({ x, y }: FlowPoint) => `${x.toFixed(1)},${y.toFixed(1)}`;

/** Tam giác đầu mũi tên, mũi nhọn đặt tại `tip` và quay lưng về phía `from`. */
const arrowPath = (tip: FlowPoint, from: FlowPoint) => {
  const base = towards(tip, from, ARROW_LENGTH);
  const side = {
    x: ((base.y - tip.y) / ARROW_LENGTH) * ARROW_HALF_WIDTH,
    y: ((tip.x - base.x) / ARROW_LENGTH) * ARROW_HALF_WIDTH,
  };
  const left = { x: base.x + side.x, y: base.y + side.y };
  const right = { x: base.x - side.x, y: base.y - side.y };
  return `M${at(tip)} L${at(left)} L${at(right)} Z`;
};

/** Lùi điểm đầu của đường nối về chân đầu mũi tên để nét không lộ ra ở mũi nhọn. */
const withArrow = (points: FlowPoint[]) => {
  const [tip, ...rest] = points;
  while (rest.length > 1 && Math.hypot(rest[0].x - tip.x, rest[0].y - tip.y) < ARROW_LENGTH) {
    rest.shift();
  }
  return {
    arrow: arrowPath(tip, rest[0]),
    line: [towards(tip, rest[0], ARROW_LENGTH - 1), ...rest],
  };
};

export const drawFlowEdge = (
  points: FlowPoint[],
  { startArrow, endArrow }: { startArrow: boolean; endArrow: boolean },
): { path: string; arrows: string[] } => {
  const arrows: string[] = [];
  let line = points;
  if (startArrow) {
    const start = withArrow(line);
    arrows.push(start.arrow);
    line = start.line;
  }
  if (endArrow) {
    const end = withArrow([...line].reverse());
    arrows.push(end.arrow);
    line = end.line.reverse();
  }
  return { path: `M${line.map(at).join(" L")}`, arrows };
};
