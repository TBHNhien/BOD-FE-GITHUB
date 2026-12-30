/** A conversation quiet for longer than this is not reopened when the user visits the chat. */
const RESUME_WINDOW_MS = 30 * 60 * 1000;

interface ResumableConversation {
  id: string;
  /** Epoch ms of the last activity. */
  activeAt: number;
}

/** The first candidate still recent enough to reopen; `undefined` means start on the greeting screen. */
export const pickRecentConversationId = (
  candidates: readonly (ResumableConversation | undefined)[],
  now: number,
): string | undefined =>
  candidates.find(
    (candidate) => candidate !== undefined && now - candidate.activeAt <= RESUME_WINDOW_MS,
  )?.id;
