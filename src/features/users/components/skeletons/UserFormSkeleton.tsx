"use client";

import { usePermissions } from "@/shared/auth/use-permissions";
import { UserAiPermissionsSkeleton } from "./UserAiPermissionsSkeleton";
import type { ReactNode } from "react";
import { PageSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";

const FormSectionSkeleton = ({ children }: { children: ReactNode }) => (
  <div className="border-border bg-card min-w-0 rounded-2xl border p-6 shadow-2xs">
    <div className="mb-5 flex items-center gap-3">
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <div className="min-w-0 space-y-1.5">
        <Skeleton className="h-5 w-44" />
        <Skeleton className="h-3 w-64 max-w-full" />
      </div>
    </div>
    <div className="min-w-0 space-y-4">{children}</div>
  </div>
);

const FieldSkeleton = () => (
  <div className="space-y-2">
    <Skeleton className="h-3.5 w-28" />
    <Skeleton className="h-9 w-full rounded-lg" />
  </div>
);

/** Khớp `UserFormFields`: thẻ Tài khoản (xưng hô + họ tên, liên hệ và mật khẩu) + thẻ Quyền truy cập (vai trò + công tắc trạng thái). */
export const UserFormSkeleton = ({
  hasAvatar = false,
  isCreate = false,
}: {
  hasAvatar?: boolean;
  isCreate?: boolean;
}) => (
  <SkeletonStatus label="labels.users.loadingUserInformation" className="space-y-5">
    <FormSectionSkeleton>
      {hasAvatar && (
        <div className="space-y-1.5">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-20 w-full rounded-xl" />
        </div>
      )}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-start">
          <div className="shrink-0 space-y-2">
            <Skeleton className="h-3.5 w-28" />
            <div className="flex min-h-9 items-center gap-2">
              <Skeleton className="h-9 w-20 rounded-full" />
              <Skeleton className="h-9 w-20 rounded-full" />
            </div>
          </div>
          <div className="grid min-w-0 flex-1 gap-4 md:grid-cols-2">
            <FieldSkeleton />
            <FieldSkeleton />
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <FieldSkeleton />
          <FieldSkeleton />
          {isCreate && (
            <>
              <FieldSkeleton />
              <FieldSkeleton />
            </>
          )}
        </div>
      </div>
    </FormSectionSkeleton>

    <FormSectionSkeleton>
      <div className="grid gap-4 md:grid-cols-2">
        <FieldSkeleton />
        <div className="md:col-span-2">
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
      </div>
    </FormSectionSkeleton>
  </SkeletonStatus>
);

/** Fallback cấp route cho màn chi tiết và màn tạo người dùng: breadcrumb + tiêu đề + 3 nút + form. */
export const UserFormPageSkeleton = ({ isCreate = false }: { isCreate?: boolean }) => {
  const { can } = usePermissions();
  const aiOnly = !isCreate && !can("User.Read");
  return (
    <div className="space-y-6">
      <Skeleton className="h-4 w-48" />
      <PageSkeleton withIcon={!isCreate} actions={aiOnly ? Number(can("User.ReadAll")) : 3}>
        <div className="space-y-5">
          {!aiOnly && <UserFormSkeleton hasAvatar={!isCreate} isCreate={isCreate} />}
          {!isCreate && <UserAiPermissionsSkeleton canUpdate={can("User.Update")} />}
        </div>
      </PageSkeleton>
    </div>
  );
};
