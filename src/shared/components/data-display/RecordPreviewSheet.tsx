"use client";

import type { ReactNode } from "react";
import { DetailSheet } from "./DetailSheet";

export interface RecordPreviewField {
  label: string;
  value: ReactNode;
}

export interface RecordPreviewView {
  title: string;
  description?: string;
  badge?: ReactNode;
  fields: RecordPreviewField[];
}

export interface RecordPreviewSheetProps<T> {
  record: T | null;
  onClose: () => void;
  getView: (record: T) => RecordPreviewView;
  footer?: (record: T) => ReactNode;
}

export const RecordPreviewSheet = <T,>({
  record,
  onClose,
  getView,
  footer,
}: RecordPreviewSheetProps<T>) => {
  const view = record === null ? null : getView(record);

  return (
    <DetailSheet
      open={record !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={view?.title ?? ""}
      description={view?.description}
      footer={record !== null && footer ? footer(record) : undefined}
    >
      {Boolean(view?.badge) && (
        <div className="flex flex-wrap items-center gap-2">{view?.badge}</div>
      )}
      {view !== null && (
        <dl className="divide-border divide-y">
          {view.fields.map((field) => (
            <div
              key={field.label}
              className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-4 py-3"
            >
              <dt className="text-muted-foreground text-xs font-medium">{field.label}</dt>
              <dd className="text-foreground min-w-0 text-sm font-medium break-words">
                {field.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </DetailSheet>
  );
};
