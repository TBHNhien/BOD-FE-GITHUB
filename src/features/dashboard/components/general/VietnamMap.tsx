import { cn } from "@/shared/utils/cn";

const LON_MIN = 102;
const LAT_MAX = 23.6;
const SCALE = 38;

const project = ([lon, lat]: readonly [number, number]) => ({
  x: (lon - LON_MIN) * SCALE,
  y: (LAT_MAX - lat) * SCALE,
});

/** Đường biên đất liền đơn giản hoá (kinh độ, vĩ độ): biên giới phía Bắc → bờ biển Đông → ĐBSCL → biên giới Campuchia → Lào. */
const MAINLAND: readonly (readonly [number, number])[] = [
  [102.15, 22.4],
  [102.45, 22.7],
  [102.95, 22.45],
  [103.35, 22.75],
  [103.95, 22.5],
  [104.35, 22.82],
  [104.6, 23.1],
  [105.0, 23.15],
  [105.4, 23.35],
  [105.85, 23.1],
  [106.15, 22.95],
  [106.65, 22.85],
  [106.7, 22.45],
  [107.2, 22.0],
  [107.95, 21.6],
  [108.05, 21.5],
  [107.6, 21.3],
  [107.15, 21.1],
  [106.8, 20.75],
  [106.65, 20.45],
  [106.3, 20.2],
  [106.1, 19.9],
  [105.85, 19.6],
  [105.7, 19.2],
  [105.75, 18.75],
  [106.05, 18.4],
  [106.35, 18.0],
  [106.65, 17.65],
  [107.0, 17.0],
  [107.4, 16.55],
  [107.95, 16.2],
  [108.25, 15.95],
  [108.6, 15.55],
  [108.9, 15.2],
  [109.05, 14.6],
  [109.2, 13.9],
  [109.3, 13.3],
  [109.25, 12.6],
  [109.2, 12.0],
  [109.05, 11.6],
  [108.8, 11.25],
  [108.45, 10.95],
  [108.0, 10.7],
  [107.55, 10.45],
  [107.05, 10.35],
  [106.75, 10.3],
  [106.6, 9.95],
  [106.15, 9.7],
  [105.75, 9.3],
  [105.45, 8.8],
  [105.0, 8.6],
  [104.8, 8.8],
  [104.85, 9.35],
  [105.05, 9.6],
  [104.85, 10.05],
  [104.55, 10.4],
  [104.8, 10.75],
  [105.15, 10.95],
  [105.5, 10.9],
  [105.85, 11.2],
  [106.15, 11.55],
  [106.5, 11.75],
  [106.95, 11.95],
  [107.2, 12.3],
  [107.55, 12.35],
  [107.6, 12.8],
  [107.4, 13.3],
  [107.5, 13.8],
  [107.55, 14.4],
  [107.3, 14.65],
  [107.15, 15.15],
  [107.45, 15.45],
  [107.2, 16.0],
  [106.7, 16.45],
  [106.55, 16.85],
  [106.05, 17.3],
  [105.6, 17.75],
  [105.1, 18.45],
  [105.15, 18.9],
  [104.55, 19.15],
  [104.05, 19.4],
  [104.05, 20.0],
  [104.4, 20.45],
  [104.15, 20.85],
  [103.75, 21.0],
  [103.5, 21.6],
  [103.0, 21.85],
  [102.65, 22.0],
];

/** Quần đảo Hoàng Sa (Đà Nẵng) và Trường Sa (Khánh Hòa): vẽ chấm đảo + nhãn. */
const PARACEL: readonly (readonly [number, number])[] = [
  [111.2, 16.6],
  [111.5, 16.5],
  [111.8, 16.4],
  [112.0, 16.25],
  [111.6, 16.7],
];
const SPRATLY: readonly (readonly [number, number])[] = [
  [111.9, 10.2],
  [112.6, 9.9],
  [113.2, 10.1],
  [113.9, 9.8],
  [114.2, 10.6],
  [113.5, 8.9],
  [112.7, 8.8],
  [114.3, 9.2],
  [112.2, 9.2],
];

export type MapRegionCode = "north" | "central" | "south";

const MARKERS: Record<MapRegionCode, { at: readonly [number, number]; color: string }> = {
  north: { at: [105.85, 21.03], color: "var(--chart-1)" },
  central: { at: [108.2, 16.05], color: "var(--chart-2)" },
  south: { at: [106.7, 10.78], color: "var(--chart-3)" },
};

const mainlandPath = `${MAINLAND.map((pt, i) => {
  const { x, y } = project(pt);
  return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
}).join(" ")} Z`;

interface VietnamMapProps {
  counts: Record<MapRegionCode, number>;
  ariaLabel: string;
  paracelLabel: string;
  spratlyLabel: string;
}

/** Bản đồ Việt Nam thuần SVG (đất liền + Hoàng Sa, Trường Sa), gắn số khách hàng ở Hà Nội / Đà Nẵng / TP.HCM. */
export const VietnamMap = ({ counts, ariaLabel, paracelLabel, spratlyLabel }: VietnamMapProps) => (
  <svg viewBox="0 0 480 585" role="img" aria-label={ariaLabel} className="h-auto w-full">
    <path
      d={mainlandPath}
      className="fill-accent stroke-primary/50"
      strokeWidth={1.5}
      strokeLinejoin="round"
    />

    {[
      { points: PARACEL, label: paracelLabel },
      { points: SPRATLY, label: spratlyLabel },
    ].map(({ points, label }) => {
      const anchor = project(points[0]);
      return (
        <g key={label}>
          {points.map((pt) => {
            const { x, y } = project(pt);
            return (
              <circle key={`${pt[0]}-${pt[1]}`} cx={x} cy={y} r={2.5} className="fill-primary" />
            );
          })}
          <text
            x={anchor.x + 8}
            y={anchor.y + 22}
            className="fill-muted-foreground text-[11px] font-medium"
          >
            {label}
          </text>
        </g>
      );
    })}

    {(Object.keys(MARKERS) as MapRegionCode[]).map((code) => {
      const { x, y } = project(MARKERS[code].at);
      return (
        <g key={code}>
          <circle cx={x} cy={y} r={20} fill={MARKERS[code].color} opacity={0.25} />
          <circle
            cx={x}
            cy={y}
            r={14}
            fill={MARKERS[code].color}
            stroke="var(--card)"
            strokeWidth={2}
          />
          <text
            x={x}
            y={y + 4}
            textAnchor="middle"
            className={cn(
              "text-[11px] font-bold tabular-nums",
              code === "central" ? "fill-foreground" : "fill-white",
            )}
          >
            {counts[code]}
          </text>
        </g>
      );
    })}
  </svg>
);

export const MAP_REGION_COLOR: Record<MapRegionCode, string> = {
  north: MARKERS.north.color,
  central: MARKERS.central.color,
  south: MARKERS.south.color,
};
