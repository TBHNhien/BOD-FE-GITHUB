export { partnerKeys, partnerQueries } from "./queries/partner.queries";
export { deletePartner } from "./services/partner.service";
export { PartnerListView } from "./views/PartnerListView";
export { PartnerDetailView } from "./views/PartnerDetailView";
export { PartnerListSkeleton } from "./components/skeletons/PartnerListSkeleton";
export { PartnerDetailPageSkeleton } from "./components/skeletons/PartnerDetailSkeleton";
export type {
  PartnerDetail,
  PartnerFilterDraft,
  PartnerListItem,
  PartnerListParams,
  PartnerListResult,
  PartnerUpsertPayload,
} from "./types/partner.type";
export {
  PartnerLinksSection,
  type PartnerLinksSectionProps,
} from "./components/links/PartnerLinksSection";
export type { PartnerLink, PartnerLinkWriteItem } from "./types/partner.type";
