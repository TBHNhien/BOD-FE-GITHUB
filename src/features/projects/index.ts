export { ProjectListView } from "./views/ProjectListView";
export { ProjectCreateView } from "./views/ProjectCreateView";
export { ProjectDetailView } from "./views/ProjectDetailView";
export { ProjectScopeProvider, useProjectScope, type ProjectScope } from "./context/project-scope";
export { projectQueries, projectKeys } from "./queries/project.queries";
export { downloadDocumentFile } from "./services/project-dossier.service";
export type {
  ProjectContractStatus,
  ProjectLifecycleStatus,
  ProjectPhaseStatus,
  ProjectScheduleStatus,
} from "./constants/project.constants";
export type {
  LatestFinanceSummary,
  ProjectConfiguration,
  ProjectContract,
  ProjectCreatePayload,
  ProjectCreatedResult,
  ProjectDetail,
  ProjectFinanceSnapshot,
  ProjectIndustry,
  ProjectListItem,
  ProjectListQuery,
  ProjectLookups,
  ProjectLookupsQuery,
  ProjectScopeQuery,
  ProjectPartnerLink,
  PhaseContractValueCheck,
  ProjectPhase,
  ProjectPhaseFinance,
  ProjectProductLink,
  ProjectProgressReport,
  ProjectStatusCounts,
  ProjectUpdatePayload,
  ProjectUpsertPayload,
} from "./types/project.type";
export type {
  AcceptancePhaseLine,
  AcceptanceSignPayload,
  AcceptanceWritePayload,
  AddendumPatchPayload,
  AddendumSignPayload,
  AddendumWritePayload,
  AttachFilePayload,
  AttachFileResult,
  DocumentFileAttachment,
  DocumentFileRole,
  DocumentFilesUploadResult,
  DocumentFileTarget,
  DossierDocumentStatus,
  DossierLifecycleAction,
  DossierLifecycleTarget,
  DossierListParams,
  DossierListResult,
  DossierTransitionPayload,
  PhaseAcceptPayload,
  PhaseAllocationItem,
  PhaseAllocationsData,
  PhaseAllocationsWritePayload,
  PhaseDossier,
  PhaseFinanceUpdatePayload,
  PhaseReopenPayload,
  ProjectAcceptance,
  ProjectAcceptanceListItem,
  ProjectAddendum,
  ProjectAddendumListItem,
  ProjectContractCorrectionPayload,
  ProjectContractSignPayload,
  ProjectContractStatusPayload,
  ProjectContractTerms,
  ProjectDossierMutationResult,
  ProjectOverview,
  ProjectOverviewQuery,
  ProjectCostCategory,
  ProjectPaymentStatus,
  ProjectSow,
  SignPreviewResult,
  SowConfirmPayload,
  SowCreatePayload,
  SowVersion,
  SowVersionCreatePayload,
  SowVersionPhase,
  UpdateOrigin,
  UploadedDocumentFile,
} from "./types/project-dossier.type";
export {
  isKnownProjectDocumentKind,
  PROJECT_MILESTONE_KEY,
  PROJECT_MILESTONE_STATUS_KEY,
  PROJECT_MILESTONE_STATUSES,
  PROJECT_MILESTONE_TYPES,
} from "./types/project-dossier.type";
export {
  MILESTONE_BADGE_TONE,
  MILESTONE_CARD_CLASS,
  MILESTONE_LINE_CLASS,
  MilestoneIcon,
  MilestoneMarkerRow,
  type MilestoneKey,
  type MilestoneState,
} from "./components/MilestoneLook";
export {
  useProjectPhaseMilestones,
  type MilestonePhaseOption,
} from "./hooks/useProjectPhaseMilestones";
export type {
  ProjectMilestone,
  ProjectMilestoneStatus,
  ProjectMilestoneView,
  ProjectMilestoneWrite,
  ProjectMilestoneType,
  ProjectMilestonesTimeline,
} from "./types/project-dossier.type";
export { ProjectListPageSkeleton } from "./components/skeletons/ProjectListSkeleton";
export {
  ProjectCreatePageSkeleton,
  ProjectDetailPageSkeleton,
} from "./components/skeletons/ProjectDetailSkeleton";

export { ProjectContactPicker } from "./components/form/ProjectContactsField";
export { saveProjectContactSelection } from "./services/project-contacts.service";
