import type { ContactDraft, PartnerContact, PartnerContactPayload } from "@/features/partners";
import { ApiResultError, extractServerFieldErrors } from "@/shared/api/errors";
import type { ApiResponse } from "@/shared/types/api.type";

class DraftContactSaveError extends Error {
  readonly index: number;
  override readonly cause: unknown;
  constructor(index: number, cause: unknown) {
    super(cause instanceof Error ? cause.message : "labels.crm.couldNotSaveTheContactPerson");
    this.index = index;
    this.cause = cause;
  }
}

export const contactSaveFailure = (error: unknown): ApiResponse<null> | null => {
  if (!(error instanceof DraftContactSaveError)) return null;
  const source = error.cause instanceof ApiResultError ? error.cause.response : null;
  return {
    result: false,
    statusCode: source?.statusCode ?? 500,
    data: null,
    message: error.message,
    errors: extractServerFieldErrors(source?.errors).map((item) => ({
      field: `contacts.${error.index}.${item.field.charAt(0).toLowerCase()}${item.field.slice(1)}`,
      message: item.message,
    })),
  };
};

export interface ContactSaveCheckpoint {
  saved: Map<string, number>;
  /** BE tự sinh người đầu tiên khi tạo Lead kèm công ty mới. */
  autoContact?: { draft: ContactDraft; id?: number };
}

interface ContactSaveApi {
  list: () => Promise<PartnerContact[]>;
  create: (payload: PartnerContactPayload) => Promise<PartnerContact>;
  update: (id: number, payload: PartnerContactPayload) => Promise<PartnerContact>;
}

const payloadOf = (draft: ContactDraft): PartnerContactPayload => ({
  name: draft.name.trim(),
  title: draft.title.trim() || null,
  phone: draft.phone.trim() || null,
  email: draft.email.trim() || null,
  notes: draft.notes.trim() || null,
});

const sameIdentity = (contact: PartnerContact, draft: ContactDraft) =>
  contact.name.trim() === draft.name.trim() &&
  (contact.phone ?? "").trim() === draft.phone.trim() &&
  (contact.email ?? "").trim().toLowerCase() === draft.email.trim().toLowerCase();

/** Checkpoint sau từng response thành công; thử lại không tạo lại các liên hệ đã lưu. */
export async function saveContactDrafts(
  drafts: readonly ContactDraft[],
  checkpoint: ContactSaveCheckpoint,
  api: ContactSaveApi,
  onProgress: () => void,
  autoContactMissingMessage: string,
) {
  for (const [index, draft] of drafts.entries()) {
    if (!draft.name.trim() || checkpoint.saved.has(draft.clientId)) continue;
    try {
      const auto =
        checkpoint.autoContact?.draft.clientId === draft.clientId ? checkpoint.autoContact : null;
      let contact: PartnerContact;
      if (auto) {
        if (auto.id == null) {
          const matches = (await api.list()).filter((item) => sameIdentity(item, auto.draft));
          if (matches.length !== 1) throw new Error(autoContactMissingMessage);
          auto.id = matches[0].id;
        }
        // Cập nhật chức danh/ghi chú lên bản ghi BE đã tạo, không POST thêm bản trùng.
        contact = await api.update(auto.id, payloadOf(draft));
      } else {
        contact = await api.create(payloadOf(draft));
      }
      checkpoint.saved.set(draft.clientId, contact.id);
      onProgress();
    } catch (error) {
      throw new DraftContactSaveError(index, error);
    }
  }
}
