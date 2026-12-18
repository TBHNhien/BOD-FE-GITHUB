import { Skeleton, SkeletonStatus } from "@/shared/components";
import { DocumentGroup, DocumentGroupGrid } from "../SaasDocumentGroups";

export const SaasContractDocumentsSkeleton = () => (
  <SkeletonStatus>
    <DocumentGroupGrid>
      {[0, 1].map((key) => (
        <DocumentGroup key={key} title={<Skeleton className="h-4 w-40" />}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3">
            <div className="flex min-w-0 flex-1 basis-48 items-start gap-2">
              <Skeleton className="size-4 shrink-0" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Skeleton className="h-8 w-20 rounded-full" />
              <Skeleton className="h-8 w-20 rounded-full" />
            </div>
          </div>
        </DocumentGroup>
      ))}
    </DocumentGroupGrid>
  </SkeletonStatus>
);
