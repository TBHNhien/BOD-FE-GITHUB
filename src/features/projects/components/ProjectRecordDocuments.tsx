"use client";

import { useQuery } from "@tanstack/react-query";
import { FileText } from "lucide-react";
import { EmptyState, ErrorState, Skeleton } from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { projectQueries } from "../queries/project.queries";
import type { ProjectDocumentKind } from "../types/project-dossier.type";
import { EM_DASH } from "../utils/project.metrics";
import { tm } from "@/shared/utils/message.utils";

export const ProjectRecordDocuments = ({
  projectId,
  type,
  title,
}: {
  projectId: string;
  type: ProjectDocumentKind;
  title: string;
}) => {
  const query = useQuery(projectQueries.documents(projectId));

  if (query.isPending) {
    return <Skeleton className="h-48 w-full rounded-2xl" />;
  }

  if (query.isError) {
    return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  }

  const items = query.data.items.filter((item) => item.type === type);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <FileText className="text-primary size-5" />
        <h3 className="text-foreground text-base font-bold">{title}</h3>
      </div>

      {items.length === 0 ? (
        <EmptyState
          title={tm("labels.projects.noRecordsYet")}
          description={tm("labels.projects.thereAreNoDocumentsInThisGroup")}
        />
      ) : (
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="border-border bg-card flex flex-col gap-2 rounded-2xl border p-5 shadow-2xs"
            >
              <span className="text-foreground text-base font-bold">{item.displayName}</span>
              <span className="text-muted-foreground text-xs">{item.file.fileName}</span>
              <span className="text-foreground text-xs font-semibold tabular-nums">
                {item.documentStatus || EM_DASH}
                {" · "}
                {formatDisplayDate(item.documentDate) || EM_DASH}
              </span>
              {item.notes ? (
                <span className="text-muted-foreground text-xs">{item.notes}</span>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
