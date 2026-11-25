import type { StatusTone } from "@/shared/components";
import { AUDIT_LOG_ACTION_TONES } from "../constants/audit-log.constants";
import type { AuditLogModifiedField } from "../types/audit-log.type";

const MASKED_VALUE = "******";

export const auditActionTone = (action: string): StatusTone =>
  (AUDIT_LOG_ACTION_TONES as Record<string, StatusTone>)[action] ?? "neutral";

export const formatAuditValue = (
  value: string | null | undefined,
  maskedLabel = "••••••",
  emptyLabel = "—",
): string => {
  if (value == null || value === "") return emptyLabel;
  if (value === MASKED_VALUE) return maskedLabel;
  return value;
};

export const summarizeModifiedFields = (
  fields: readonly AuditLogModifiedField[],
  max = 3,
): string => {
  if (fields.length === 0) return "—";
  const labels = fields.slice(0, max).map((field) => field.fieldName);
  const extra = fields.length - labels.length;
  return extra > 0 ? `${labels.join(", ")} +${extra}` : labels.join(", ");
};

/** Ngày URL `YYYY-MM-DD` → ISO UTC bao gồm cả ngày (from = 00:00Z, to = 23:59:59.999Z). */
export const toAuditApiDateTime = (
  date: string | undefined,
  bound: "start" | "end",
): string | undefined => {
  if (!date) return undefined;
  return bound === "start" ? `${date}T00:00:00.000Z` : `${date}T23:59:59.999Z`;
};

export const splitCsv = (raw: string): string[] =>
  raw
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

export const joinCsv = (values: readonly string[]): string => values.filter(Boolean).join(",");
