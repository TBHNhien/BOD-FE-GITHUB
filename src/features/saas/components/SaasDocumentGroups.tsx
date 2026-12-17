import type { ReactNode } from "react";
import { FolderOpen } from "lucide-react";

export const DocumentGroupGrid = ({ children }: { children: ReactNode }) => (
  <div className="@container">
    <div className="grid grid-cols-1 gap-5 @min-[48rem]:grid-cols-2 @min-[48rem]:gap-8">
      {children}
    </div>
  </div>
);

export const DocumentGroup = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="min-w-0">
    <p className="text-foreground flex items-center gap-2 text-sm font-semibold">
      <FolderOpen aria-hidden className="text-primary size-4 shrink-0" />
      {title}
    </p>
    {children}
  </div>
);
