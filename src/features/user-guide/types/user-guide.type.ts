/** Kiểu hình minh hoạ cho khối trên màn BOD. */
export type GuideChartKind = "donut" | "bars" | "line" | "funnel" | "list";

/** [nhãn, giá trị hiển thị, trọng số để vẽ hình minh hoạ]. */
export type GuideOutputRow = [label: string, value: string, weight: number];

export interface GuideExample {
  /** [ô nhập, giá trị gõ vào]. */
  inputs: [label: string, value: string][];
  outputs: GuideOutputRow[];
  /** Một câu chốt: nhập vậy thì màn hình hiện gì. */
  result?: string;
}

/** Một khối (biểu đồ / thẻ) BOD nhìn thấy: nhập ở đâu → tính thế nào → hiện ra sao. */
export interface GuideBlock {
  key: string;
  title: string;
  chart: GuideChartKind;
  /** Đường dẫn menu tới nơi nhập, các bước nối bằng " → ". */
  input: string[];
  calc: string[];
  formula?: string;
  example?: GuideExample;
  notes?: string[];
}

export interface GuideScreen {
  key: string;
  title: string;
  /** BOD mở màn này ở đâu. */
  path: string;
  intro?: string;
  /** Các bước thao tác trên màn, hiện trước các khối. */
  steps?: string[];
  blocks: GuideBlock[];
}

export interface GuideTab {
  key: string;
  label: string;
  intro?: string;
  screens: GuideScreen[];
  /** Ô có nhập nhưng chưa hiện ở màn BOD nào: [ô nhập, nơi nhập, ghi chú]. */
  unused?: string[][];
}

export interface GuideSimpleSection {
  title: string;
  items?: string[];
  table?: { columns: string[]; rows: string[][] };
}
