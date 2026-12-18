import type { ReactNode } from "react";
import { FolderOpen } from "lucide-react";

export const DocumentGroupGrid = ({ children }: { children: ReactNode }) => (
  <div className="@container">
    <div className="divide-muted-foreground/40 grid grid-cols-1 divide-y divide-dashed @min-[48rem]:grid-cols-2 @min-[48rem]:divide-x @min-[48rem]:divide-y-0">
      {children}
    </div>
  </div>
);

export const DocumentGroup = ({ title, children }: { title: ReactNode; children: ReactNode }) => (
  <div className="min-w-0 py-4 first:pt-0 last:pb-0 @min-[48rem]:py-0 @min-[48rem]:first:pr-4 @min-[48rem]:last:pl-4">
    <h3 className="border-muted-foreground/40 text-foreground flex items-center gap-2 border-b border-dashed pb-3 text-sm font-semibold">
      <FolderOpen aria-hidden className="text-primary size-4 shrink-0" />
      {title}
    </h3>
    {children}
  </div>
);
