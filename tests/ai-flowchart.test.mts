import assert from "node:assert/strict";
import { test } from "node:test";
import {
  layoutFlow,
  type FlowSizes,
} from "../src/features/documents/utils/ai-flow-layout.utils.ts";
import {
  parseFlowchart,
  type FlowGraph,
} from "../src/features/documents/utils/ai-flowchart.utils.ts";

const parse = (code: string): FlowGraph => {
  const graph = parseFlowchart(code);
  assert.ok(graph, `không đọc được:\n${code}`);
  return graph;
};
const links = (graph: FlowGraph) =>
  graph.edges.map((e) => `${e.source}>${e.target}${e.label ? `:${e.label}` : ""}`);

const SYSTEMS = `flowchart LR
  CRM["CRM Bán hàng"] -->|"đơn hàng (API)"| MES["MES Sản xuất"]
  MES -->|"phiếu yêu cầu xuất kho"| WMS["WMS Kho"]
  WMS -->|"lượng thực xuất theo mã vạch"| MES
  MES -->|"phiếu nhập thành phẩm, QC đạt"| WMS
  WMS -->|"sẵn hàng"| CRM
  CRM --> DW["Data Warehouse và BI"]
  MES --> DW
  WMS --> DW`;

const sizesOf = (graph: FlowGraph): FlowSizes => ({
  nodes: new Map(graph.nodes.map((n) => [n.id, { width: 160, height: 44 }])),
  labels: new Map(
    graph.edges.filter((e) => e.label).map((e) => [e.id, { width: 130, height: 36 }]),
  ),
});

test("sơ đồ đúng dạng AI được hướng dẫn: nhãn trong ngoặc kép, nhãn mũi tên", () => {
  const graph = parse(SYSTEMS);
  assert.equal(graph.direction, "LR");
  assert.deepEqual(
    graph.nodes.map((n) => n.label),
    ["CRM Bán hàng", "MES Sản xuất", "WMS Kho", "Data Warehouse và BI"],
  );
  assert.equal(graph.edges.length, 8);
  assert.equal(graph.edges[0].label, "đơn hàng (API)");
  assert.ok(graph.edges.every((e) => e.endArrow && !e.startArrow && e.line === "solid"));
});

test("các kiểu mũi tên, chuỗi nhiều ô và ký hiệu &", () => {
  assert.deepEqual(links(parse("graph TD\nA-->B-->C")), ["A>B", "B>C"]);
  assert.deepEqual(links(parse("graph TD; A & B --> C & D;")), ["A>C", "A>D", "B>C", "B>D"]);
  assert.deepEqual(links(parse("flowchart LR\nA -- gửi đơn --> B\nA -. mỗi 15 phút .-> C")), [
    "A>B:gửi đơn",
    "A>C:mỗi 15 phút",
  ]);

  const [both, open, dashed, thick] = parse(
    "flowchart LR\nA <-->|2 chiều| B\nA --- B\nA -.-> B\nA ==> B",
  ).edges;
  assert.deepEqual([both.startArrow, both.endArrow, both.label], [true, true, "2 chiều"]);
  assert.deepEqual([open.startArrow, open.endArrow], [false, false]);
  assert.equal(dashed.line, "dashed");
  assert.equal(thick.line, "thick");
});

test("hình dạng ô, xuống dòng và ký tự đặc biệt trong nhãn", () => {
  const graph = parse(
    'flowchart TB\n%% ghi chú\nA[(Kho dữ liệu)] --> B{Đủ hàng?}\nB --> C(["Xong"])\nD["Kho <b>WMS</b><br/>#quot;An Phát#quot;"]\nkho-wms:::hot --> D\nclassDef hot fill:#f00',
  );
  assert.deepEqual(
    graph.nodes.map((n) => [n.id, n.label, n.shape]),
    [
      ["A", "Kho dữ liệu", "data"],
      ["B", "Đủ hàng?", "decision"],
      ["C", "Xong", "round"],
      ["D", 'Kho WMS\n"An Phát"', "box"],
      ["kho-wms", "kho-wms", "box"],
    ],
  );
});

test("nhóm (subgraph): ô thuộc nhóm, mũi tên nối vào nhóm", () => {
  const graph = parse(
    'flowchart LR\nsubgraph mebi ["Hệ thống Mebisoft"]\n  direction TB\n  WMS --> CRM\nend\nSAP["SAP B1"] --> mebi',
  );
  assert.deepEqual(graph.groups, [{ id: "mebi", label: "Hệ thống Mebisoft", parentId: undefined }]);
  assert.deepEqual(
    graph.nodes.map((n) => [n.id, n.groupId]),
    [
      ["WMS", "mebi"],
      ["CRM", "mebi"],
      ["SAP", undefined],
    ],
  );

  const layout = layoutFlow(graph, sizesOf(graph), 2000);
  const area = layout.groups.get("mebi")!;
  const tip = layout.edges.get(graph.edges[1].id)!.points.at(-1)!;
  assert.ok(Math.abs(tip.x - area.x) < 0.01, "đầu mũi tên phải chạm viền nhóm");
});

test("không phải flowchart hoặc sai cú pháp thì trả null để hiện mã gốc", () => {
  for (const code of [
    "",
    "flowchart LR",
    "sequenceDiagram\nA->>B: hi",
    'flowchart LR\nA["Kho --> B',
    "flowchart LR\nA --> ",
    "flowchart LR\nA --> B\nend",
    "flowchart LR\nA B C",
  ]) {
    assert.equal(parseFlowchart(code), null, code);
  }
});

test("xếp chỗ: giữ hướng ngang khi đủ rộng, xoay dọc khi hẹp, các ô không đè nhau", () => {
  const graph = parse(SYSTEMS);
  const wide = layoutFlow(graph, sizesOf(graph), 2000);
  const narrow = layoutFlow(graph, sizesOf(graph), 320);
  assert.equal(wide.direction, "LR");
  assert.equal(narrow.direction, "TB");
  assert.ok(narrow.width < wide.width);

  for (const layout of [wide, narrow]) {
    const rects = [...layout.nodes.values()];
    rects.forEach((a, i) =>
      rects.slice(i + 1).forEach((b) => {
        const apart =
          a.x + a.width <= b.x ||
          b.x + b.width <= a.x ||
          a.y + a.height <= b.y ||
          b.y + b.height <= a.y;
        assert.ok(apart, "hai ô đè lên nhau");
      }),
    );
    assert.equal(layout.edges.size, graph.edges.length);
  }
});

test("mũi tên không đi xuyên qua ô hay nhãn của mũi tên khác", () => {
  const graph = parse(SYSTEMS);
  const sizes = sizesOf(graph);
  for (const width of [2000, 320]) {
    const layout = layoutFlow(graph, sizes, width);
    for (const edge of graph.edges) {
      const blocks = [...layout.nodes.values()];
      for (const other of graph.edges) {
        const size = sizes.labels.get(other.id);
        if (other.id === edge.id || !size) continue;
        const { x, y } = layout.edges.get(other.id)!.label;
        blocks.push({ x: x - size.width / 2, y: y - size.height / 2, ...size });
      }
      for (const { x, y } of layout.edges.get(edge.id)!.points) {
        const hit = blocks.find(
          (b) => x > b.x + 1 && x < b.x + b.width - 1 && y > b.y + 1 && y < b.y + b.height - 1,
        );
        assert.equal(hit, undefined, `${edge.source}>${edge.target} đi xuyên qua ô hoặc nhãn`);
      }
    }
  }
});
