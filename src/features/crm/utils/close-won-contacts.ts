import type { ApiResponse } from "@/shared/types/api.type";
import type { CrmCloseWonResult } from "../types/crm.type";

export interface CloseWonCheckpoint {
  response?: ApiResponse<CrmCloseWonResult>;
  saveSelection?: boolean;
}

/** Keep a successful close even if the project update fails, so retries only save contacts. */
export const closeWonWithContacts = async ({
  checkpoint,
  close,
  saveContacts,
  contactIds,
  saveSelection,
  onClosed,
}: {
  checkpoint: CloseWonCheckpoint;
  close: () => Promise<ApiResponse<CrmCloseWonResult>>;
  saveContacts: (projectId: number, customerId: number, ids: number[]) => Promise<void>;
  contactIds: number[];
  saveSelection: boolean;
  onClosed: () => void;
}) => {
  if (!checkpoint.response) {
    const response = await close();
    if (!response.result) return response;
    checkpoint.response = response;
    onClosed();
  }
  const response = checkpoint.response;
  checkpoint.saveSelection ||= saveSelection;
  if (checkpoint.saveSelection) {
    if (!response.data?.projectId || !response.data.partnerId)
      throw new Error("labels.crm.markedAsWonButTheProjectCustomer");
    await saveContacts(response.data.projectId, response.data.partnerId, contactIds);
  }
  return response;
};
