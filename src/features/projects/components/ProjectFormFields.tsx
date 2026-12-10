"use client";

import type { ProjectDetail } from "../types/project.type";
import { ProjectGeneralSection } from "./form/ProjectGeneralSection";
import { ProjectPlanSection } from "./form/ProjectPlanSection";
import { ProjectProfileSection } from "./form/ProjectProfileSection";
import { ProjectStaffingSection } from "./form/ProjectStaffingSection";

interface ProjectFormFieldsProps {
  /** Bản ghi đang sửa — hiển thị trạng thái chỉ đọc và giữ nhãn lĩnh vực đã liên kết. */
  project?: ProjectDetail;
  /** File logo chọn tạm khi tạo mới (sẽ upload ngay sau khi tạo dự án thành công). */
  pendingLogoFile?: File | null;
  onPendingLogoChange?: (file: File | null) => void;
}

export const ProjectFormFields = ({
  project,
  pendingLogoFile = null,
  onPendingLogoChange,
}: ProjectFormFieldsProps) => (
  <div className="space-y-4">
    <ProjectGeneralSection
      project={project}
      pendingLogoFile={pendingLogoFile}
      onPendingLogoChange={onPendingLogoChange}
    />
    <ProjectStaffingSection />
    <ProjectProfileSection />
    <ProjectPlanSection />
  </div>
);
