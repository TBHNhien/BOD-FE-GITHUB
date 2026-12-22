"use client";

import "@xyflow/react/dist/base.css";

import { useCallback, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import {
  Background,
  BaseEdge,
  EdgeLabelRenderer,
  Handle,
  Position,
  ReactFlow,
  type Edge,
  type EdgeProps,
  type EdgeTypes,
  type Node,
  type NodeProps,
  type NodeTypes,
} from "@xyflow/react";
import { Database, RotateCw, Split } from "lucide-react";
import { useTranslations } from "next-intl";
import { CHART_OTHER_COLOR, CHART_PALETTE } from "@/shared/config/chart-palette";
import { cn } from "@/shared/utils/cn";
import {
  drawFlowEdge,
  layoutFlow,
  type FlowLayout,
  type FlowPoint,
  type FlowSizes,
} from "../utils/ai-flow-layout.utils";
import type { FlowEdge, FlowGraph, FlowLine, FlowNode } from "../utils/ai-flowchart.utils";

const CANVAS_PADDING = 20;
const FRAME_BORDER = 1;
const FRAME_INSET = CANVAS_PADDING + FRAME_BORDER;
const BOX_WIDTH = "w-max max-w-52 @max-md:max-w-40";
const LABEL_WIDTH = "w-max max-w-36 @max-md:max-w-28";

/** Nền và dòng ghi nguồn của xyflow có màu riêng: đưa về màu của thẻ để đúng cả giao diện tối. */
const CANVAS_STYLE = {
  "--xy-background-color": "transparent",
  "--xy-attribution-background-color": "transparent",
} as CSSProperties;

type FlowBoxNode = Node<{ node: FlowNode; loops: string[]; color: string }, "flowBox">;
type FlowAreaNode = Node<{ label: string }, "flowArea">;
type FlowLinkEdge = Edge<
  { edge: FlowEdge; color: string; points: FlowPoint[]; labelAt: FlowPoint },
  "flowLink"
>;

const tint = (color: string, percent: number, base: string) =>
  `color-mix(in oklab, ${color} ${percent}%, ${base})`;

const LINE_STYLE: Record<FlowLine, CSSProperties> = {
  solid: { strokeWidth: 1.5 },
  dashed: { strokeWidth: 1.5, strokeDasharray: "6 4" },
  thick: { strokeWidth: 3 },
};

const BoxMarker = ({ shape, color }: { shape: FlowNode["shape"]; color: string }) => {
  if (shape === "data") return <Database className="size-4 shrink-0" style={{ color }} />;
  if (shape === "decision") return <Split className="size-4 shrink-0" style={{ color }} />;
  return <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: color }} />;
};

/** Dùng cho cả lớp đo kích thước lẫn sơ đồ thật, để kích thước đo được khớp tuyệt đối. */
const BoxBody = ({ node, loops, color }: FlowBoxNode["data"]) => (
  <div
    className={cn(
      "text-foreground flex size-full items-center justify-center gap-2 border px-3.5 py-2.5 text-sm leading-snug font-semibold whitespace-pre-line shadow-2xs",
      node.shape === "round" ? "rounded-full" : "rounded-xl",
    )}
    style={{
      borderColor: tint(color, 60, "var(--card)"),
      backgroundColor: tint(color, 10, "var(--card)"),
    }}
  >
    <BoxMarker shape={node.shape} color={color} />
    <span className="min-w-0 wrap-break-word">
      {node.label}
      {loops.map((label, i) => (
        <span key={i} className="text-muted-foreground flex items-center gap-1 text-xs font-medium">
          <RotateCw className="size-3 shrink-0" />
          {label}
        </span>
      ))}
    </span>
  </div>
);

const LinkLabel = ({ label, color }: { label: string; color: string }) => (
  <div
    className="bg-card text-foreground size-full rounded-lg border px-2 py-0.5 text-center text-xs leading-snug font-medium wrap-break-word whitespace-pre-line"
    style={{ borderColor: tint(color, 50, "var(--card)") }}
  >
    {label}
  </div>
);

const FlowBox = ({ data }: NodeProps<FlowBoxNode>) => (
  <>
    <BoxBody {...data} />
    {/* xyflow chỉ vẽ mũi tên giữa hai ô có Handle; đường đi thật lấy từ dagre. */}
    <Handle type="target" position={Position.Left} isConnectable={false} className="opacity-0" />
    <Handle type="source" position={Position.Right} isConnectable={false} className="opacity-0" />
  </>
);

const FlowArea = ({ data }: NodeProps<FlowAreaNode>) => (
  <div className="border-muted-foreground/50 bg-muted/40 size-full rounded-2xl border border-dashed">
    {data.label && (
      <span className="bg-card text-muted-foreground absolute -top-2 left-3 rounded-full px-2 text-xs leading-snug font-semibold whitespace-nowrap">
        {data.label}
      </span>
    )}
    <Handle type="target" position={Position.Left} isConnectable={false} className="opacity-0" />
    <Handle type="source" position={Position.Right} isConnectable={false} className="opacity-0" />
  </div>
);

const FlowLink = ({ id, data }: EdgeProps<FlowLinkEdge>) => {
  if (!data || data.points.length < 2) return null;
  const { edge, color, points, labelAt } = data;
  const stroke = tint(color, 85, "var(--foreground)");
  const { path, arrows } = drawFlowEdge(points, edge);
  return (
    <>
      <BaseEdge id={id} path={path} style={{ ...LINE_STYLE[edge.line], stroke }} />
      {arrows.map((arrow) => (
        <path key={arrow} d={arrow} style={{ fill: stroke }} />
      ))}
      {edge.label && (
        <EdgeLabelRenderer>
          <div
            className={cn("absolute", LABEL_WIDTH)}
            style={{
              transform: `translate(-50%, -50%) translate(${labelAt.x}px, ${labelAt.y}px)`,
            }}
          >
            <LinkLabel label={edge.label} color={color} />
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
};

const NODE_TYPES: NodeTypes = { flowBox: FlowBox, flowArea: FlowArea };
const EDGE_TYPES: EdgeTypes = { flowLink: FlowLink };

const sizeOf = (element: Element) => {
  const { width, height } = element.getBoundingClientRect();
  return { width: Math.ceil(width), height: Math.ceil(height) };
};

/** Bề ngang phần nội dung, đã trừ lề và thanh cuộn. */
const innerWidthOf = (element: Element) => {
  const { paddingLeft, paddingRight } = getComputedStyle(element);
  return element.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight);
};

const toElements = (graph: FlowGraph, layout: FlowLayout, colorOf: (id: string) => string) => {
  const areas = graph.groups.map((group, index): FlowAreaNode => {
    const { x, y, width, height } = layout.groups.get(group.id)!;
    const zIndex = index - graph.groups.length;
    return {
      id: `group:${group.id}`,
      type: "flowArea",
      position: { x, y },
      width,
      height,
      zIndex,
      data: { label: group.label },
    };
  });
  const boxes = graph.nodes.map((node): FlowBoxNode => {
    const { x, y, width, height } = layout.nodes.get(node.id)!;
    return {
      id: `node:${node.id}`,
      type: "flowBox",
      position: { x, y },
      width,
      height,
      data: { node, loops: loopsOf(graph, node.id), color: colorOf(node.id) },
    };
  });
  const refOf = (id: string) => (layout.groups.has(id) ? `group:${id}` : `node:${id}`);
  const links = graph.edges.flatMap((edge): FlowLinkEdge[] => {
    const route = layout.edges.get(edge.id);
    if (!route) return [];
    return [
      {
        id: edge.id,
        type: "flowLink",
        source: refOf(edge.source),
        target: refOf(edge.target),
        data: { edge, color: colorOf(edge.source), points: route.points, labelAt: route.label },
      },
    ];
  });
  return { nodes: [...areas, ...boxes], links };
};

const startOf = (graph: FlowGraph, layout: FlowLayout) => {
  const first = layout.nodes.get(graph.nodes[0].id);
  return first ? first.x + first.width / 2 : 0;
};

/** Mũi tên quay về chính nó hiện thành một dòng trong ô, không vẽ vòng. */
const loopsOf = (graph: FlowGraph, id: string) =>
  graph.edges.filter((edge) => edge.source === id && edge.target === id).map((edge) => edge.label);

/**
 * Vẽ sơ đồ bằng xyflow, chỉ để xem: không kéo, nối, chọn, phóng to. `inert` để vùng vẽ không giữ
 * thao tác cuộn trang trên điện thoại. Mũi tên mang màu của ô gửi đi.
 *
 * Khung rộng bằng cột chữ; sơ đồ rộng hơn thì khung nới ra hai bên, tối đa bằng phần tử
 * `data-diagram-bounds` gần nhất (khung chat, hoặc thẻ chứa sơ đồ). Không có phần tử đó thì giữ trong cột.
 */
export const AiFlowCanvas = ({ graph, fallback }: { graph: FlowGraph; fallback: ReactNode }) => {
  const t = useTranslations("documents.ai.diagram");
  const [measured, setMeasured] = useState<{
    column: number;
    panel: number;
    sizes: FlowSizes;
  } | null>(null);

  const colorOf = useMemo(() => {
    const order = new Map(graph.nodes.map((node, index) => [node.id, index]));
    return (id: string) => CHART_PALETTE[order.get(id) ?? -1] ?? CHART_OTHER_COLOR;
  }, [graph]);
  const nameOf = useMemo(() => {
    const names = new Map([...graph.nodes, ...graph.groups].map(({ id, label }) => [id, label]));
    return (id: string) => names.get(id) ?? id;
  }, [graph]);
  const labelledEdges = useMemo(
    () => graph.edges.filter((edge) => edge.label && edge.source !== edge.target),
    [graph],
  );

  const measureRef = useCallback(
    (layer: HTMLDivElement | null) => {
      if (!layer) return;
      const bounds = layer.closest("[data-diagram-bounds]");
      const read = () => {
        const items = [...layer.children].map(sizeOf);
        setMeasured({
          column: layer.clientWidth,
          panel: bounds ? innerWidthOf(bounds) : layer.clientWidth,
          sizes: {
            nodes: new Map(graph.nodes.map((node, i) => [node.id, items[i]])),
            labels: new Map(
              labelledEdges.map((edge, i) => [edge.id, items[graph.nodes.length + i]]),
            ),
          },
        });
      };
      const observer = new ResizeObserver(read);
      observer.observe(layer);
      if (bounds) observer.observe(bounds);
      for (const child of layer.children) observer.observe(child);
      return () => observer.disconnect();
    },
    [graph, labelledEdges],
  );

  const view = useMemo(() => {
    if (!measured) return null;
    try {
      const { column, panel, sizes } = measured;
      const layout = layoutFlow(graph, sizes, column - FRAME_INSET * 2);
      const frameWidth = Math.min(panel, Math.max(column, layout.width + FRAME_INSET * 2));
      const width = Math.max(frameWidth - FRAME_BORDER * 2, layout.width + CANVAS_PADDING * 2);
      return {
        ...toElements(graph, layout, colorOf),
        frame: { width: frameWidth, marginInline: (column - frameWidth) / 2 },
        width,
        height: layout.height + CANVAS_PADDING * 2,
        viewport: { x: (width - layout.width) / 2, y: CANVAS_PADDING, zoom: 1 },
        startX: startOf(graph, layout),
      };
    } catch {
      return "failed" as const;
    }
  }, [graph, measured, colorOf]);

  // Sơ đồ rộng hơn khung thì mở ra ở chỗ luồng bắt đầu, không phải ở mép trái trống.
  const startX = view && view !== "failed" ? view.startX : 0;
  const scrollRef = useCallback(
    (frame: HTMLDivElement | null) => {
      if (frame) frame.scrollLeft = startX + CANVAS_PADDING - frame.clientWidth / 2;
    },
    [startX],
  );

  if (view === "failed") return fallback;

  return (
    <div className="@container relative my-2 whitespace-normal">
      <div
        ref={measureRef}
        aria-hidden
        className="invisible absolute inset-x-0 top-0 h-0 overflow-hidden"
      >
        {graph.nodes.map((node) => (
          <div key={node.id} className={BOX_WIDTH}>
            <BoxBody node={node} loops={loopsOf(graph, node.id)} color={colorOf(node.id)} />
          </div>
        ))}
        {labelledEdges.map((edge) => (
          <div key={edge.id} className={LABEL_WIDTH}>
            <LinkLabel label={edge.label} color={colorOf(edge.source)} />
          </div>
        ))}
      </div>

      <figure
        aria-label={t("label")}
        className="border-border bg-card min-h-24 overflow-hidden rounded-2xl border"
        style={view?.frame}
      >
        {view && (
          <div ref={scrollRef} className="overflow-x-auto">
            <div inert style={{ width: view.width, height: view.height }}>
              <ReactFlow
                nodes={view.nodes}
                edges={view.links}
                nodeTypes={NODE_TYPES}
                edgeTypes={EDGE_TYPES}
                viewport={view.viewport}
                nodesDraggable={false}
                nodesConnectable={false}
                nodesFocusable={false}
                edgesFocusable={false}
                elementsSelectable={false}
                panOnDrag={false}
                zoomOnScroll={false}
                zoomOnPinch={false}
                zoomOnDoubleClick={false}
                preventScrolling={false}
                attributionPosition="bottom-left"
                style={CANVAS_STYLE}
                className="[&_.react-flow\_\_attribution]:px-4! [&_.react-flow\_\_attribution]:pb-1.5!"
                disableKeyboardA11y
              >
                <Background gap={16} size={1} color="var(--input)" />
              </ReactFlow>
            </div>
          </div>
        )}

        <ul className="sr-only">
          {graph.nodes.map((node) => (
            <li key={node.id}>{node.label}</li>
          ))}
          {graph.edges.map((edge) => (
            <li key={edge.id}>
              {`${nameOf(edge.source)} → ${nameOf(edge.target)}${edge.label ? `: ${edge.label}` : ""}`}
            </li>
          ))}
        </ul>
      </figure>
    </div>
  );
};
