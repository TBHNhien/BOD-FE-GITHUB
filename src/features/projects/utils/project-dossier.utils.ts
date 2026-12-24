import type { StatusTone } from "@/shared/components";
import type { ProjectPhase } from "../types/project.type";
import type {
  DocumentFileAttachment,
  DocumentFileRole,
  DossierDocumentStatus,
  DossierLifecycleAction,
  DossierListParams,
  ProjectSow,
  SowVersion,
} from "../types/project-dossier.type";
import { EM_DASH } from "./project.metrics";
import { formatProjectMoney } from "./project.money";

export const DOSSIER_LIST_PARAMS: DossierListParams = { page: 1, pageSize: 100 };

export const DOSSIER_STATUS_TONE: Record<DossierDocumentStatus, StatusTone> = {
  DRAFT: "neutral",
  SUBMITTED: "info",
  PENDING_SIGNATURE: "warning",
  PENDING_CONFIRMATION: "info",
  SIGNED: "success",
  CONFIRMED: "success",
  CANCELLED: "danger",
  VOIDED: "danger",
  SUPERSEDED: "neutral",
};

export const isSignableStatus = (status: DossierDocumentStatus | null | undefined): boolean =>
  status === "DRAFT" ||
  status === "SUBMITTED" ||
  status === "PENDING_SIGNATURE" ||
  status === "PENDING_CONFIRMATION";

export const isConfirmedStatus = (status: DossierDocumentStatus | null | undefined): boolean =>
  status === "SIGNED" || status === "CONFIRMED";

export const isOpenSowVersionStatus = (status: DossierDocumentStatus | null | undefined): boolean =>
  status === "DRAFT" ||
  status === "SUBMITTED" ||
  status === "PENDING_SIGNATURE" ||
  status === "PENDING_CONFIRMATION";

/** Thiếu số → 0 theo đúng loại tiền (BOD 23/12: không để trống số). */
export const moneyOrZero = (
  raw: string | number | null | undefined,
  currency: string | null | undefined,
  options: { signed?: boolean } = {},
): string => formatProjectMoney(raw, currency, options) ?? formatProjectMoney(0, currency) ?? "0";

export const phaseLabelMap = (phases: readonly ProjectPhase[]): Map<number, string> =>
  new Map(phases.map((phase) => [phase.id, phase.name]));

export const DOCUMENT_FILE_ROLE_LIST: readonly DocumentFileRole[] = [
  "DRAFT",
  "SIGNED_COPY",
  "CONFIRMATION_EVIDENCE",
  "SUPPORTING",
];

export const fileSizeOf = (file: Pick<DocumentFileAttachment, "size" | "sizeBytes">) =>
  file.size ?? file.sizeBytes ?? null;

export const canAttachFilesToStatus = (status: DossierDocumentStatus): boolean =>
  status !== "CANCELLED" && status !== "VOIDED" && status !== "SUPERSEDED";

export const DOSSIER_LIFECYCLE_BY_STATUS: Record<
  DossierDocumentStatus,
  readonly DossierLifecycleAction[]
> = {
  DRAFT: ["submit", "cancel"],
  SUBMITTED: ["returnToDraft", "cancel"],
  PENDING_SIGNATURE: ["returnToDraft", "cancel"],
  PENDING_CONFIRMATION: ["returnToDraft", "cancel"],
  SIGNED: ["void", "replacementDraft"],
  CONFIRMED: ["void", "replacementDraft"],
  CANCELLED: [],
  VOIDED: ["replacementDraft"],
  SUPERSEDED: [],
};

export const LIFECYCLE_ACTIONS_NEEDING_CORRECT: readonly DossierLifecycleAction[] = [
  "void",
  "replacementDraft",
];

export const LIFECYCLE_ACTIONS_REQUIRING_REASON: readonly DossierLifecycleAction[] = [
  "cancel",
  "void",
  "replacementDraft",
];

export const availableLifecycleActions = (
  status: DossierDocumentStatus,
  options: {
    isSowVersion: boolean;
    canUpdate: boolean;
    canCorrect: boolean;
  },
): DossierLifecycleAction[] =>
  DOSSIER_LIFECYCLE_BY_STATUS[status].filter((action) => {
    if (options.isSowVersion && action === "replacementDraft") return false;
    return LIFECYCLE_ACTIONS_NEEDING_CORRECT.includes(action)
      ? options.canCorrect
      : options.canUpdate;
  });

export interface SowVersionOption {
  value: number;
  label: string;
}

export const getCurrentSowVersion = (sow: ProjectSow): SowVersion | null =>
  sow.currentVersionId === null || sow.currentVersionId === undefined
    ? null
    : (sow.versions?.find((version) => version.id === sow.currentVersionId) ?? null);

/** Phiên bản mới nhất còn chờ xác nhận (DRAFT | PENDING_CONFIRMATION…). */
export const getPendingSowVersion = (sow: ProjectSow): SowVersion | null => {
  const pending = (sow.versions ?? [])
    .filter((version) => isOpenSowVersionStatus(version.status))
    .sort((a, b) => b.versionNumber - a.versionNumber);
  return pending[0] ?? null;
};

export const sowVersionName = (version: SowVersion | null | undefined): string =>
  version?.name?.trim() || version?.title?.trim() || "";

export const sowDisplayNumber = (sow: Pick<ProjectSow, "number" | "code">): string =>
  sow.number || sow.code || "";

export const sowDisplayName = (sow: ProjectSow): string =>
  sowVersionName(getCurrentSowVersion(sow)) ||
  sowVersionName(getPendingSowVersion(sow)) ||
  sowDisplayNumber(sow);

/** `displayStatus` của BE nếu là mã đã biết, ngược lại dùng `status` — tránh khoá i18n `undefined`. */
export const sowVersionStatus = (
  version: Pick<SowVersion, "status" | "displayStatus">,
): DossierDocumentStatus => {
  const display = version.displayStatus;
  if (display && display in DOSSIER_STATUS_TONE) return display as DossierDocumentStatus;
  return version.status in DOSSIER_STATUS_TONE ? version.status : "DRAFT";
};

export const sowScopeLabel = (
  sow: ProjectSow,
  phaseLabels: ReadonlyMap<number, string>,
  wholeProjectLabel: string,
): string => {
  const version = getCurrentSowVersion(sow) ?? getPendingSowVersion(sow);
  if (!version) return EM_DASH;
  const phases = version.phases ?? [];
  if (phases.length === 0) return wholeProjectLabel;
  return phases.map((phase) => phaseLabels.get(phase.phaseId) ?? `#${phase.phaseId}`).join(", ");
};

const isVersionOfPhase = (version: SowVersion, phaseId: number): boolean => {
  const phases = version.phases ?? [];
  return phases.length === 0 || phases.some((phase) => phase.phaseId === phaseId);
};

export const confirmedSowVersionOptions = (
  sows: readonly ProjectSow[],
  phaseId: number,
  versionLabel: (number: number) => string,
): SowVersionOption[] =>
  sows.flatMap((sow) =>
    (sow.versions ?? [])
      .filter((version) => isConfirmedStatus(version.status) && isVersionOfPhase(version, phaseId))
      .map((version) => {
        const name = sowVersionName(version);
        const prefix = [sowDisplayNumber(sow), name].filter(Boolean).join(" · ");
        return {
          value: version.id,
          label: `${prefix} · ${versionLabel(version.versionNumber)}`,
        };
      }),
  );
