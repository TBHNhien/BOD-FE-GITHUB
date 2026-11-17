"use client";

import type { ReactNode } from "react";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { ErrorState } from "@/shared/components/feedback/ErrorState";
import { TableSkeleton } from "@/shared/components/feedback/Skeletons";

export interface DataListViewProps {
  loading: boolean;
  error?: unknown;
  errorSource?: unknown;
  isEmpty: boolean;
  onRetry?: () => void;
  toolbar?: ReactNode;
  pagination?: ReactNode;
  emptyAction?: ReactNode;
  loadingFallback?: ReactNode;
  children: ReactNode;
}

export const DataListView = ({
  loading,
  error,
  errorSource,
  isEmpty,
  onRetry,
  toolbar,
  pagination,
  emptyAction,
  loadingFallback,
  children,
}: DataListViewProps) => {
  const actualError = errorSource ?? error;

  const renderBody = () => {
    if (loading) {
      return loadingFallback ?? <TableSkeleton rows={6} />;
    }
    if (actualError) {
      return <ErrorState error={actualError} onRetry={onRetry} />;
    }
    if (isEmpty) {
      return <EmptyState action={emptyAction} />;
    }
    return (
      <div className="space-y-3">
        {children}
        {pagination}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {toolbar}
      {renderBody()}
    </div>
  );
};
