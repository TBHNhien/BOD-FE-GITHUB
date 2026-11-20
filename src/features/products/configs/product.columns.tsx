import { createColumnHelper } from "@tanstack/react-table";
import { ExternalLink } from "lucide-react";
import {
  RowActionsMenu,
  StatusBadge,
  TruncatedText,
  type SharedTableFeatures,
  type StatusTone,
} from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import {
  PRODUCT_PRICING_MODEL_PRESETS,
  PRODUCT_STATUS_PRESETS,
  type KnownPricingModel,
  type KnownProductStatus,
} from "../constants/product.constants";
import { ProductIndustryBadges } from "../components/ProductIndustryBadges";
import type { ProductOwnerOption, ProductRecord } from "../types/product.type";

const columnHelper = createColumnHelper<SharedTableFeatures, ProductRecord>();

const STATUS_TONE_MAP: Record<KnownProductStatus, StatusTone> = {
  Active: "success",
  Beta: "info",
  Development: "warning",
  Inactive: "neutral",
};

const isKnownStatus = (val: string): val is KnownProductStatus =>
  (PRODUCT_STATUS_PRESETS as readonly string[]).includes(val);

const isKnownPricing = (val: string): val is KnownPricingModel =>
  (PRODUCT_PRICING_MODEL_PRESETS as readonly string[]).includes(val);

export const resolveProductStatusTone = (status: string): StatusTone => {
  if (isKnownStatus(status)) {
    return STATUS_TONE_MAP[status];
  }
  return "info";
};

interface BuildProductColumnsOptions {
  tFields: (key: string) => string;
  tStatus: (key: KnownProductStatus) => string;
  tPricing: (key: KnownPricingModel) => string;
  tActions: (key: "openDemo") => string;
  ownersMap: ReadonlyMap<number, ProductOwnerOption>;
  canUpdate: boolean;
  canDelete: boolean;
  onEdit: (record: ProductRecord) => void;
  onDelete: (record: ProductRecord) => void;
}

export const buildProductColumns = ({
  tFields,
  tStatus,
  tPricing,
  tActions,
  ownersMap,
  canUpdate,
  canDelete,
  onEdit,
  onDelete,
}: BuildProductColumnsOptions) =>
  columnHelper.columns([
    columnHelper.accessor("name", {
      header: () => tFields("productCol"),
      cell: ({ row }) => (
        <div className="max-w-72 min-w-44 space-y-0.5 whitespace-normal">
          <div className="text-primary font-mono text-xs font-semibold">{row.original.code}</div>
          <div className="text-foreground font-semibold">{row.original.name}</div>
          {Boolean(row.original.description) && (
            <TruncatedText
              text={row.original.description!}
              lines={2}
              className="text-muted-foreground text-xs leading-relaxed"
            />
          )}
        </div>
      ),
    }),
    columnHelper.accessor("industries", {
      header: () => tFields("industriesShort"),
      cell: ({ getValue }) => <ProductIndustryBadges industries={getValue()} />,
    }),
    columnHelper.accessor("pricingModel", {
      header: () => tFields("pricingModelShort"),
      cell: ({ getValue }) => {
        const val = getValue();
        if (!val) {
          return <span className="text-muted-foreground text-xs">—</span>;
        }
        const label = isKnownPricing(val) ? tPricing(val) : val;
        return (
          <span className="text-foreground block max-w-36 min-w-24 font-medium whitespace-normal">
            {label}
          </span>
        );
      },
    }),
    columnHelper.accessor("ownerUserId", {
      header: () => tFields("ownerShort"),
      cell: ({ getValue }) => {
        const ownerId = getValue();
        if (!ownerId) {
          return <span className="text-muted-foreground text-xs">—</span>;
        }
        const owner = ownersMap.get(ownerId);
        if (!owner) {
          return <span className="text-foreground font-mono text-xs tabular-nums">#{ownerId}</span>;
        }
        return (
          <div className="max-w-36 min-w-32 whitespace-normal">
            <div className="text-foreground font-medium">{owner.fullName}</div>
            {Boolean(owner.email) && (
              <TruncatedText
                text={owner.email}
                lines={1}
                className="text-muted-foreground text-xs"
              />
            )}
          </div>
        );
      },
    }),
    columnHelper.accessor("demoUrl", {
      header: () => tFields("demoShort"),
      cell: ({ getValue }) => {
        const demoUrl = getValue();
        if (!demoUrl) {
          return <span className="text-muted-foreground text-xs">—</span>;
        }
        return (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-primary hover:text-primary/80 inline-flex max-w-24 items-center gap-1.5 text-xs font-semibold whitespace-normal underline-offset-4 hover:underline"
          >
            <span>{tActions("openDemo")}</span>
            <ExternalLink className="size-3.5 shrink-0" />
          </a>
        );
      },
    }),
    columnHelper.accessor("lastModifiedAt", {
      header: () => tFields("updatedAtShort"),
      cell: ({ row }) => {
        const timestamp = row.original.lastModifiedAt ?? row.original.createdAt;
        return (
          <span className="text-muted-foreground text-xs whitespace-nowrap tabular-nums">
            {formatDisplayDate(timestamp)}
          </span>
        );
      },
    }),
    columnHelper.accessor("status", {
      header: () => tFields("statusShort"),
      cell: ({ getValue }) => {
        const rawStatus = getValue();
        const label = isKnownStatus(rawStatus) ? tStatus(rawStatus) : rawStatus;
        return (
          <StatusBadge tone={resolveProductStatusTone(rawStatus)} className="whitespace-nowrap">
            {label}
          </StatusBadge>
        );
      },
    }),
    columnHelper.display({
      id: "actions",
      header: () => "",
      cell: ({ row }) => (
        <RowActionsMenu
          onEdit={() => onEdit(row.original)}
          readOnly={!canUpdate}
          onDelete={canDelete ? () => onDelete(row.original) : undefined}
        />
      ),
    }),
  ]);
