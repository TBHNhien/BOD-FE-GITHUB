export { ProductListView } from "./views/ProductListView";
export { ProductCreateView } from "./views/ProductCreateView";
export { ProductDetailView } from "./views/ProductDetailView";
export { productKeys, productQueries } from "./queries/product.queries";
export type {
  IndustryOption,
  ProductIndustry,
  ProductRecord,
  ProductListResult,
  ProductUpsertPayload,
  ProductFilterParams,
  ProductFilterDraft,
  ProductOwnerOption,
  ProductOwnerOptionsResult,
} from "./types/product.type";
export type {
  ProductAnalyticsFilterParams,
  ProductAnalyticsItem,
  ProductAnalyticsResponse,
  ProductLookupsResponse,
} from "./types/product-analytics.type";
export { ProductListPageSkeleton } from "./components/skeletons/ProductListSkeleton";
export { ProductFormPageSkeleton } from "./components/skeletons/ProductFormSkeleton";

export { ProductDocumentsSection } from "./components/ProductDocumentsSection";
export { ProductDisplayLogo } from "./components/ProductDisplayLogo";
export { ProductDocumentsSkeleton } from "./components/skeletons/ProductDocumentsSkeleton";
