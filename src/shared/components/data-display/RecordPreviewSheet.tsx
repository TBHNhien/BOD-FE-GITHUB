"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { DetailSheet } from "./DetailSheet";
import { InfoFieldList } from "./InfoFieldList";

export interface RecordPreviewField {
  label: string;
  value: ReactNode;
  icon?: LucideIcon;
  id?: string;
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
        <InfoFieldList
          rows={view.fields.map((field, index) => ({
            id: field.id ?? `${field.label}-${index}`,
            label: field.label,
            value: field.value,
            icon: field.icon,
          }))}
        />
      )}
    </DetailSheet>
  );
};
