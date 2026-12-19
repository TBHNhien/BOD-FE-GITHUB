import { ApiRouters } from "@/shared/api/api-routes";
import { callApi, callBlob } from "@/shared/api/handle-api";
import type { ApiResponse, RequestOptions } from "@/shared/types/api.type";
import type {
  AcceptanceSignPayload,
  AcceptanceWritePayload,
  AddendumPatchPayload,
  AddendumSignPayload,
  AddendumWritePayload,
  AttachFilePayload,
  AttachFileResult,
  DocumentFilesUploadResult,
  DocumentFileTarget,
  DossierLifecycleAction,
  DossierLifecycleTarget,
  DossierListParams,
  DossierListResult,
  DossierTransitionPayload,
  PhaseAcceptPayload,
  PhaseAllocationsData,
  PhaseAllocationsWritePayload,
  PhaseDossier,
  PhaseReopenPayload,
  ProjectAcceptance,
  ProjectAcceptanceListItem,
  ProjectAddendum,
  ProjectAddendumListItem,
  ProjectContractCorrectionPayload,
  ProjectContractSignPayload,
  ProjectContractStatusPayload,
  ProjectContractTerms,
  ProjectContractTermsParams,
  ProjectDossierMutationResult,
  ProjectDocumentList,
  SaveProjectDocumentPayload,
  ProjectOverview,
  ProjectOverviewQuery,
  ProjectSow,
  SignPreviewResult,
  SowConfirmPayload,
  SowCreatePayload,
  SowVersion,
  SowVersionCreatePayload,
  SowVersionWriteFields,
  ProjectMilestonesResult,
  SaveProjectMilestonesPayload,
} from "../types/project-dossier.type";
type Id = string | number;

const clampPageSize = (pageSize: number | undefined): number | undefined => {
  if (pageSize === undefined) return undefined;
  return Math.min(100, Math.max(1, pageSize));
};

const toListQuery = (params: DossierListParams): Record<string, unknown> => ({
  ...params,
  pageSize: clampPageSize(params.pageSize),
});

const withRevisionQuery = (url: string, expectedProjectRevision: number): string =>
  `${url}?expectedProjectRevision=${encodeURIComponent(String(expectedProjectRevision))}`;

const postMutation = (url: string, payload: unknown) =>
  callApi<ProjectDossierMutationResult>(url, payload, "post");

export const getProjectOverview = (
  id: Id,
  params: ProjectOverviewQuery = {},
  options?: RequestOptions,
) => callApi<ProjectOverview>(ApiRouters.PROJECTS.OVERVIEW(id), { ...params }, "get", options);

/** GET Tiến Trình của một giai đoạn (`Project.Read`). */
export const getPhaseMilestones = (id: Id, phaseId: Id, options?: RequestOptions) =>
  callApi<ProjectMilestonesResult>(
    ApiRouters.PROJECTS.PHASE_MILESTONES(id, phaseId),
    undefined,
    "get",
    options,
  );

/** PUT Tiến Trình của một giai đoạn (`Project.Update`) — response cùng cấu trúc với GET. */
export const savePhaseMilestones = (id: Id, phaseId: Id, payload: SaveProjectMilestonesPayload) =>
  callApi<ProjectMilestonesResult>(
    ApiRouters.PROJECTS.PHASE_MILESTONES(id, phaseId),
    payload,
    "put",
  );

export const getProjectDocuments = (id: Id, options?: RequestOptions) =>
  callApi<ProjectDocumentList>(ApiRouters.PROJECTS.DOCUMENTS(id), undefined, "get", options);

export const createProjectDocument = (id: Id, payload: SaveProjectDocumentPayload) =>
  callApi<ProjectDocumentList>(ApiRouters.PROJECTS.DOCUMENTS(id), payload, "post");

export const updateProjectDocument = (
  id: Id,
  documentId: Id,
  payload: SaveProjectDocumentPayload,
) => callApi<ProjectDocumentList>(ApiRouters.PROJECTS.DOCUMENT(id, documentId), payload, "patch");

export const deleteProjectDocument = (id: Id, documentId: Id, expectedProjectRevision: number) =>
  callApi<null>(
    withRevisionQuery(ApiRouters.PROJECTS.DOCUMENT(id, documentId), expectedProjectRevision),
    undefined,
    "delete",
  );

export const signProjectContract = (id: Id, payload: ProjectContractSignPayload) =>
  postMutation(ApiRouters.PROJECTS.CONTRACT_SIGN(id), payload);

export const correctProjectContract = (id: Id, payload: ProjectContractCorrectionPayload) =>
  postMutation(ApiRouters.PROJECTS.CONTRACT_CORRECTIONS(id), payload);

export const changeProjectContractStatus = (id: Id, payload: ProjectContractStatusPayload) =>
  callApi<ProjectDossierMutationResult>(ApiRouters.PROJECTS.CONTRACT_STATUS(id), payload, "patch");

export const getProjectContractTerms = (
  id: Id,
  params?: ProjectContractTermsParams,
  options?: RequestOptions,
) => callApi<ProjectContractTerms>(ApiRouters.PROJECTS.CONTRACT_TERMS(id), params, "get", options);

export const attachContractFile = (id: Id, fileId: Id, payload: AttachFilePayload) =>
  callApi<AttachFileResult>(ApiRouters.PROJECTS.CONTRACT_FILES(id, fileId), payload, "post");

export const detachContractFile = (id: Id, fileId: Id, expectedProjectRevision: number) =>
  callApi<null>(
    withRevisionQuery(ApiRouters.PROJECTS.CONTRACT_FILES(id, fileId), expectedProjectRevision),
    undefined,
    "delete",
  );

export const getAddenda = (id: Id, params: DossierListParams, options?: RequestOptions) =>
  callApi<DossierListResult<ProjectAddendumListItem>>(
    ApiRouters.PROJECTS.ADDENDA(id),
    toListQuery(params),
    "get",
    options,
  );

export const getAddendum = (id: Id, addendumId: Id, options?: RequestOptions) =>
  callApi<ProjectAddendum>(ApiRouters.PROJECTS.ADDENDUM(id, addendumId), undefined, "get", options);

export const createAddendum = (id: Id, payload: AddendumWritePayload) =>
  postMutation(ApiRouters.PROJECTS.ADDENDA(id), payload);

export const patchAddendum = (id: Id, addendumId: Id, payload: AddendumPatchPayload) =>
  callApi<ProjectDossierMutationResult>(
    ApiRouters.PROJECTS.ADDENDUM(id, addendumId),
    payload,
    "patch",
  );

export const deleteAddendum = (id: Id, addendumId: Id, expectedProjectRevision: number) =>
  callApi<null>(
    withRevisionQuery(ApiRouters.PROJECTS.ADDENDUM(id, addendumId), expectedProjectRevision),
    undefined,
    "delete",
  );

export const previewAddendumSign = (
  id: Id,
  addendumId: Id,
  payload: AddendumSignPayload,
  options?: RequestOptions,
) =>
  callApi<SignPreviewResult>(
    ApiRouters.PROJECTS.ADDENDUM_SIGN_PREVIEW(id, addendumId),
    payload,
    "post",
    options,
  );

export const signAddendum = (id: Id, addendumId: Id, payload: AddendumSignPayload) =>
  postMutation(ApiRouters.PROJECTS.ADDENDUM_SIGN(id, addendumId), payload);

export const submitAddendum = (id: Id, addendumId: Id, payload: DossierTransitionPayload) =>
  postMutation(ApiRouters.PROJECTS.ADDENDUM_SUBMIT(id, addendumId), payload);

export const cancelAddendum = (id: Id, addendumId: Id, payload: DossierTransitionPayload) =>
  postMutation(ApiRouters.PROJECTS.ADDENDUM_CANCEL(id, addendumId), payload);

export const returnAddendumToDraft = (id: Id, addendumId: Id, payload: DossierTransitionPayload) =>
  postMutation(ApiRouters.PROJECTS.ADDENDUM_RETURN_TO_DRAFT(id, addendumId), payload);

export const voidAddendum = (id: Id, addendumId: Id, payload: DossierTransitionPayload) =>
  postMutation(ApiRouters.PROJECTS.ADDENDUM_VOID(id, addendumId), payload);

export const createAddendumReplacementDraft = (
  id: Id,
  addendumId: Id,
  payload: DossierTransitionPayload,
) => postMutation(ApiRouters.PROJECTS.ADDENDUM_REPLACEMENT_DRAFTS(id, addendumId), payload);

export const attachAddendumFile = (
  id: Id,
  addendumId: Id,
  fileId: Id,
  payload: AttachFilePayload,
) =>
  callApi<AttachFileResult>(
    ApiRouters.PROJECTS.ADDENDUM_FILES(id, addendumId, fileId),
    payload,
    "post",
  );

export const detachAddendumFile = (
  id: Id,
  addendumId: Id,
  fileId: Id,
  expectedProjectRevision: number,
) =>
  callApi<null>(
    withRevisionQuery(
      ApiRouters.PROJECTS.ADDENDUM_FILES(id, addendumId, fileId),
      expectedProjectRevision,
    ),
    undefined,
    "delete",
  );

const unsupportedLifecycleAction = (): Promise<ApiResponse<ProjectDossierMutationResult>> =>
  Promise.resolve({
    result: false,
    data: null as unknown as ProjectDossierMutationResult,
    message: "Thao tác không áp dụng cho loại chứng từ này.",
    statusCode: 400,
  });

export const runDossierLifecycleAction = (
  id: Id,
  target: DossierLifecycleTarget,
  action: DossierLifecycleAction,
  payload: DossierTransitionPayload,
): Promise<ApiResponse<ProjectDossierMutationResult>> => {
  switch (target.kind) {
    case "addendum": {
      const addendumId = target.addendumId;
      switch (action) {
        case "submit":
          return submitAddendum(id, addendumId, payload);
        case "returnToDraft":
          return returnAddendumToDraft(id, addendumId, payload);
        case "cancel":
          return cancelAddendum(id, addendumId, payload);
        case "void":
          return voidAddendum(id, addendumId, payload);
        case "replacementDraft":
          return createAddendumReplacementDraft(id, addendumId, payload);
      }
    }
    case "acceptance": {
      const acceptanceId = target.acceptanceId;
      switch (action) {
        case "submit":
          return submitAcceptance(id, acceptanceId, payload);
        case "returnToDraft":
          return returnAcceptanceToDraft(id, acceptanceId, payload);
        case "cancel":
          return cancelAcceptance(id, acceptanceId, payload);
        case "void":
          return voidAcceptance(id, acceptanceId, payload);
        case "replacementDraft":
          return createAcceptanceReplacementDraft(id, acceptanceId, payload);
      }
    }
    case "sowVersion": {
      const { sowId, versionId } = target;
      switch (action) {
        case "submit":
          return submitSowVersion(id, sowId, versionId, payload);
        case "returnToDraft":
          return returnSowVersionToDraft(id, sowId, versionId, payload);
        case "cancel":
          return cancelSowVersion(id, sowId, versionId, payload);
        case "void":
          return voidSowVersion(id, sowId, versionId, payload);
        case "replacementDraft":
          return unsupportedLifecycleAction();
      }
    }
  }
};

export const getPhaseAllocations = (id: Id, options?: RequestOptions) =>
  callApi<PhaseAllocationsData>(
    ApiRouters.PROJECTS.PHASE_ALLOCATIONS(id),
    undefined,
    "get",
    options,
  );

export const putPhaseAllocations = (id: Id, payload: PhaseAllocationsWritePayload) =>
  callApi<ProjectDossierMutationResult>(ApiRouters.PROJECTS.PHASE_ALLOCATIONS(id), payload, "put");

export const acceptPhase = (id: Id, phaseId: Id, payload: PhaseAcceptPayload) =>
  postMutation(ApiRouters.PROJECTS.PHASE_ACCEPT(id, phaseId), payload);

export const reopenPhaseAcceptance = (id: Id, phaseId: Id, payload: PhaseReopenPayload) =>
  postMutation(ApiRouters.PROJECTS.PHASE_REOPEN_ACCEPTANCE(id, phaseId), payload);

export const getPhaseDossier = (id: Id, phaseId: Id, options?: RequestOptions) =>
  callApi<PhaseDossier>(ApiRouters.PROJECTS.PHASE_DOSSIER(id, phaseId), undefined, "get", options);

export const getSows = (id: Id, params: DossierListParams, options?: RequestOptions) =>
  callApi<DossierListResult<ProjectSow>>(
    ApiRouters.PROJECTS.SOWS(id),
    toListQuery(params),
    "get",
    options,
  );

export const getSow = (id: Id, sowId: Id, options?: RequestOptions) =>
  callApi<ProjectSow>(ApiRouters.PROJECTS.SOW(id, sowId), undefined, "get", options);

export const createSow = (id: Id, payload: SowCreatePayload) =>
  postMutation(ApiRouters.PROJECTS.SOWS(id), payload);

export const createSowVersion = (id: Id, sowId: Id, payload: SowVersionCreatePayload) =>
  postMutation(ApiRouters.PROJECTS.SOW_VERSIONS(id, sowId), payload);

export const getSowVersion = (id: Id, sowId: Id, versionId: Id, options?: RequestOptions) =>
  callApi<SowVersion>(
    ApiRouters.PROJECTS.SOW_VERSION(id, sowId, versionId),
    undefined,
    "get",
    options,
  );

export const patchSowVersion = (
  id: Id,
  sowId: Id,
  versionId: Id,
  payload: Partial<SowVersionWriteFields> & { expectedProjectRevision: number },
) =>
  callApi<ProjectDossierMutationResult>(
    ApiRouters.PROJECTS.SOW_VERSION(id, sowId, versionId),
    payload,
    "patch",
  );

export const deleteSowVersion = (
  id: Id,
  sowId: Id,
  versionId: Id,
  expectedProjectRevision: number,
) =>
  callApi<null>(
    withRevisionQuery(
      ApiRouters.PROJECTS.SOW_VERSION(id, sowId, versionId),
      expectedProjectRevision,
    ),
    undefined,
    "delete",
  );

export const confirmSowVersion = (id: Id, sowId: Id, versionId: Id, payload: SowConfirmPayload) =>
  postMutation(ApiRouters.PROJECTS.SOW_VERSION_CONFIRM(id, sowId, versionId), payload);

export const submitSowVersion = (
  id: Id,
  sowId: Id,
  versionId: Id,
  payload: DossierTransitionPayload,
) => postMutation(ApiRouters.PROJECTS.SOW_VERSION_SUBMIT(id, sowId, versionId), payload);

export const cancelSowVersion = (
  id: Id,
  sowId: Id,
  versionId: Id,
  payload: DossierTransitionPayload,
) => postMutation(ApiRouters.PROJECTS.SOW_VERSION_CANCEL(id, sowId, versionId), payload);

export const returnSowVersionToDraft = (
  id: Id,
  sowId: Id,
  versionId: Id,
  payload: DossierTransitionPayload,
) => postMutation(ApiRouters.PROJECTS.SOW_VERSION_RETURN_TO_DRAFT(id, sowId, versionId), payload);

export const voidSowVersion = (
  id: Id,
  sowId: Id,
  versionId: Id,
  payload: DossierTransitionPayload,
) => postMutation(ApiRouters.PROJECTS.SOW_VERSION_VOID(id, sowId, versionId), payload);

export const attachSowVersionFile = (
  id: Id,
  sowId: Id,
  versionId: Id,
  fileId: Id,
  payload: AttachFilePayload,
) =>
  callApi<AttachFileResult>(
    ApiRouters.PROJECTS.SOW_VERSION_FILES(id, sowId, versionId, fileId),
    payload,
    "post",
  );

export const detachSowVersionFile = (
  id: Id,
  sowId: Id,
  versionId: Id,
  fileId: Id,
  expectedProjectRevision: number,
) =>
  callApi<null>(
    withRevisionQuery(
      ApiRouters.PROJECTS.SOW_VERSION_FILES(id, sowId, versionId, fileId),
      expectedProjectRevision,
    ),
    undefined,
    "delete",
  );

export const getAcceptances = (id: Id, params: DossierListParams, options?: RequestOptions) =>
  callApi<DossierListResult<ProjectAcceptanceListItem>>(
    ApiRouters.PROJECTS.ACCEPTANCES(id),
    toListQuery(params),
    "get",
    options,
  );

export const getAcceptance = (id: Id, acceptanceId: Id, options?: RequestOptions) =>
  callApi<ProjectAcceptance>(
    ApiRouters.PROJECTS.ACCEPTANCE(id, acceptanceId),
    undefined,
    "get",
    options,
  );

export const createAcceptance = (id: Id, payload: AcceptanceWritePayload) =>
  postMutation(ApiRouters.PROJECTS.ACCEPTANCES(id), payload);

export const updateAcceptance = (id: Id, acceptanceId: Id, payload: AcceptanceWritePayload) =>
  callApi<ProjectDossierMutationResult>(
    ApiRouters.PROJECTS.ACCEPTANCE(id, acceptanceId),
    payload,
    "patch",
  );

export const deleteAcceptance = (id: Id, acceptanceId: Id, expectedProjectRevision: number) =>
  callApi<null>(
    withRevisionQuery(ApiRouters.PROJECTS.ACCEPTANCE(id, acceptanceId), expectedProjectRevision),
    undefined,
    "delete",
  );

export const previewAcceptanceSign = (
  id: Id,
  acceptanceId: Id,
  payload: AcceptanceSignPayload,
  options?: RequestOptions,
) =>
  callApi<SignPreviewResult>(
    ApiRouters.PROJECTS.ACCEPTANCE_SIGN_PREVIEW(id, acceptanceId),
    payload,
    "post",
    options,
  );

export const signAcceptance = (id: Id, acceptanceId: Id, payload: AcceptanceSignPayload) =>
  postMutation(ApiRouters.PROJECTS.ACCEPTANCE_SIGN(id, acceptanceId), payload);

export const submitAcceptance = (id: Id, acceptanceId: Id, payload: DossierTransitionPayload) =>
  postMutation(ApiRouters.PROJECTS.ACCEPTANCE_SUBMIT(id, acceptanceId), payload);

export const cancelAcceptance = (id: Id, acceptanceId: Id, payload: DossierTransitionPayload) =>
  postMutation(ApiRouters.PROJECTS.ACCEPTANCE_CANCEL(id, acceptanceId), payload);

export const returnAcceptanceToDraft = (
  id: Id,
  acceptanceId: Id,
  payload: DossierTransitionPayload,
) => postMutation(ApiRouters.PROJECTS.ACCEPTANCE_RETURN_TO_DRAFT(id, acceptanceId), payload);

export const voidAcceptance = (id: Id, acceptanceId: Id, payload: DossierTransitionPayload) =>
  postMutation(ApiRouters.PROJECTS.ACCEPTANCE_VOID(id, acceptanceId), payload);

export const createAcceptanceReplacementDraft = (
  id: Id,
  acceptanceId: Id,
  payload: DossierTransitionPayload,
) => postMutation(ApiRouters.PROJECTS.ACCEPTANCE_REPLACEMENT_DRAFTS(id, acceptanceId), payload);

export const attachAcceptanceFile = (
  id: Id,
  acceptanceId: Id,
  fileId: Id,
  payload: AttachFilePayload,
) =>
  callApi<AttachFileResult>(
    ApiRouters.PROJECTS.ACCEPTANCE_FILES(id, acceptanceId, fileId),
    payload,
    "post",
  );

export const detachAcceptanceFile = (
  id: Id,
  acceptanceId: Id,
  fileId: Id,
  expectedProjectRevision: number,
) =>
  callApi<null>(
    withRevisionQuery(
      ApiRouters.PROJECTS.ACCEPTANCE_FILES(id, acceptanceId, fileId),
      expectedProjectRevision,
    ),
    undefined,
    "delete",
  );

/**
 */
/** `operationId`: gửi lại cùng lượt (cùng file) thì truyền lại cùng UUID để BE không tạo file trùng. */
export const uploadDocumentFiles = (
  id: Id,
  files: readonly File[],
  expectedProjectRevision: number,
  operationId: string = crypto.randomUUID(),
) => {
  const formData = new FormData();
  formData.append("OperationId", operationId);
  formData.append("ExpectedProjectRevision", String(expectedProjectRevision));
  for (const file of files) {
    formData.append("Files", file, file.name);
  }
  return callApi<DocumentFilesUploadResult>(
    ApiRouters.PROJECTS.DOCUMENT_FILES(id),
    formData,
    "post",
  );
};

export const attachDocumentFile = (
  id: Id,
  target: DocumentFileTarget,
  fileAttachmentId: Id,
  payload: AttachFilePayload,
): Promise<ApiResponse<AttachFileResult>> => {
  switch (target.kind) {
    case "contract":
      return attachContractFile(id, fileAttachmentId, payload);
    case "addendum":
      return attachAddendumFile(id, target.addendumId, fileAttachmentId, payload);
    case "acceptance":
      return attachAcceptanceFile(id, target.acceptanceId, fileAttachmentId, payload);
    case "sowVersion":
      return attachSowVersionFile(id, target.sowId, target.versionId, fileAttachmentId, payload);
  }
};

export const detachDocumentFile = (
  id: Id,
  target: DocumentFileTarget,
  fileAttachmentId: Id,
  expectedProjectRevision: number,
): Promise<ApiResponse<null>> => {
  switch (target.kind) {
    case "contract":
      return detachContractFile(id, fileAttachmentId, expectedProjectRevision);
    case "addendum":
      return detachAddendumFile(id, target.addendumId, fileAttachmentId, expectedProjectRevision);
    case "acceptance":
      return detachAcceptanceFile(
        id,
        target.acceptanceId,
        fileAttachmentId,
        expectedProjectRevision,
      );
    case "sowVersion":
      return detachSowVersionFile(
        id,
        target.sowId,
        target.versionId,
        fileAttachmentId,
        expectedProjectRevision,
      );
  }
};

export const downloadDocumentFile = (id: Id, fileAttachmentId: Id, options?: RequestOptions) =>
  callBlob(ApiRouters.PROJECTS.DOCUMENT_FILE_DOWNLOAD(id, fileAttachmentId), options);
