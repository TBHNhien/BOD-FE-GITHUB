import { createColumnHelper } from "@tanstack/react-table";
import {
  RowActionsMenu,
  SortableHeader,
  StatusBadge,
  TruncatedText,
  type SharedTableFeatures,
  type StatusTone,
} from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import {
  isKnownPartnerStatus,
  isKnownPartnerType,
  type KnownPartnerStatus,
  type KnownPartnerType,
  type PartnerSortBy,
  type SortDirection,
} from "../constants/partner.constants";
import { PartnerUsageSummary } from "../components/PartnerUsageSummary";
import type { PartnerListItem } from "../types/partner.type";

const columnHelper = createColumnHelper<SharedTableFeatures, PartnerListItem>();

const STATUS_TONE: Record<KnownPartnerStatus, StatusTone> = {
  ACTIVE: "success",
  PROSPECT: "info",
  INACTIVE: "neutral",
};

export const resolvePartnerStatusTone = (status: string): StatusTone =>
  isKnownPartnerStatus(status) ? STATUS_TONE[status] : "neutral";

export type PartnerTypeTranslator = (value: KnownPartnerType) => string;
export type PartnerStatusTranslator = (value: KnownPartnerStatus) => string;

/** Giá trị BE lưu ngoài danh sách gợi ý thì hiển thị nguyên văn. */
export const resolvePartnerTypeLabel = (value: string, t: PartnerTypeTranslator): string =>
  isKnownPartnerType(value) ? t(value) : value;

export const resolvePartnerStatusLabel = (value: string, t: PartnerStatusTranslator): string =>
  isKnownPartnerStatus(value) ? t(value) : value;

type FieldKey =
  | "partnerCol"
  | "typeShort"
  | "usageCol"
  | "contactCol"
  | "createdShort"
  | "updatedShort"
  | "statusShort";

interface BuildPartnerColumnsOptions {
  tFields: (key: FieldKey) => string;
  tType: PartnerTypeTranslator;
  tStatus: PartnerStatusTranslator;
  sort: { by: PartnerSortBy; dir: SortDirection; onToggle: (field: PartnerSortBy) => void };
  canUpdate: boolean;
  canDelete: boolean;
  onEdit: (record: PartnerListItem) => void;
  onDelete: (record: PartnerListItem) => void;
}

const EmptyCell = () => <span className="text-muted-foreground text-xs">—</span>;

export const buildPartnerColumns = ({
  tFields,
  tType,
  tStatus,
  sort,
  canUpdate,
  canDelete,
  onEdit,
  onDelete,
}: BuildPartnerColumnsOptions) => {
  const sortHeader = (field: PartnerSortBy, label: string) => {
    const SortHeaderCell = () => (
      <SortableHeader
        label={label}
        direction={sort.by === field ? sort.dir : null}
        onToggle={() => sort.onToggle(field)}
      />
    );
    return SortHeaderCell;
  };

  return columnHelper.columns([
    columnHelper.accessor("name", {
      header: sortHeader("name", tFields("partnerCol")),
      cell: ({ row }) => (
        <div className="max-w-48 min-w-40 space-y-0.5 whitespace-normal">
          <div className="text-primary font-mono text-xs font-semibold">{row.original.code}</div>
          <div className="text-foreground font-semibold">{row.original.name}</div>
          {Boolean(row.original.address) && (
            <TruncatedText
              text={row.original.address!}
              lines={1}
              className="text-muted-foreground text-xs"
            />
          )}
        </div>
      ),
    }),
    columnHelper.accessor("partnerType", {
      header: () => tFields("typeShort"),
      cell: ({ getValue }) => (
        <span className="text-foreground block font-medium whitespace-nowrap">
          {resolvePartnerTypeLabel(getValue(), tType)}
        </span>
      ),
    }),
    columnHelper.display({
      id: "usage",
      header: () => tFields("usageCol"),
      cell: ({ row }) => <PartnerUsageSummary partner={row.original} />,
    }),
    columnHelper.accessor("contactName", {
      header: () => tFields("contactCol"),
      cell: ({ row }) => {
        const { contactName, email, phone } = row.original;
        if (!contactName && !email && !phone) return <EmptyCell />;
        return (
          <div className="max-w-44 min-w-36 space-y-0.5 whitespace-normal">
            {Boolean(contactName) && (
              <div className="text-foreground font-medium">{contactName}</div>
            )}
            {Boolean(email) && (
              <TruncatedText text={email!} lines={1} className="text-muted-foreground text-xs" />
            )}
            {Boolean(phone) && (
              <div className="text-muted-foreground text-xs tabular-nums">{phone}</div>
            )}
          </div>
        );
      },
    }),
    columnHelper.accessor("updatedAt", {
      header: sortHeader("updatedAt", tFields("updatedShort")),
      cell: ({ row }) => (
        <span className="text-muted-foreground text-xs whitespace-nowrap tabular-nums">
          {formatDisplayDate(row.original.updatedAt ?? row.original.createdAt)}
        </span>
      ),
    }),
    columnHelper.accessor("status", {
      header: () => tFields("statusShort"),
      cell: ({ getValue }) => (
        <StatusBadge tone={resolvePartnerStatusTone(getValue())} className="whitespace-nowrap">
          {resolvePartnerStatusLabel(getValue(), tStatus)}
        </StatusBadge>
      ),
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
};
