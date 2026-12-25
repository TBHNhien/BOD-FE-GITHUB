import { PageSkeleton, SectionCardSkeleton, Skeleton } from "@/shared/components";

const Field = ({ tall = false }: { tall?: boolean }) => (
  <div className="space-y-1.5">
    <Skeleton className="h-4 w-28" />
    <Skeleton className={tall ? "h-20 w-full rounded-lg" : "h-9 w-full rounded-lg"} />
  </div>
);

/** Khớp trang tạo khách hàng: thông tin công ty 2 cột → một người liên hệ nhập sẵn. */
export const CrmCustomerCreateSkeleton = () => (
  <PageSkeleton breadcrumb withIcon actions={3}>
    <div className="space-y-4">
      <SectionCardSkeleton>
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
          <div className="flex items-center gap-4 lg:col-span-2">
            <Skeleton className="size-16 rounded-2xl" />
            <Skeleton className="h-9 w-40 rounded-full" />
          </div>
          {Array.from({ length: 10 }, (_, index) =>
            index === 2 || index === 3 ? (
              <div key={index} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field />
                <Field />
              </div>
            ) : (
              <Field key={index} tall={index === 9} />
            ),
          )}
        </div>
      </SectionCardSkeleton>
      <SectionCardSkeleton headerRight>
        <div className="space-y-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="size-8 rounded-full" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {Array.from({ length: 4 }, (_, index) => (
              <Field key={index} />
            ))}
          </div>
          <Field tall />
        </div>
      </SectionCardSkeleton>
    </div>
  </PageSkeleton>
);
