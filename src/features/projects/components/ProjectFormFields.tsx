"use client";

import type { ProjectDetail } from "../types/project.type";
import { ProjectGeneralSection } from "./form/ProjectGeneralSection";
import { ProjectPlanSection } from "./form/ProjectPlanSection";
import { ProjectProfileSection } from "./form/ProjectProfileSection";
import { ProjectStaffingSection } from "./form/ProjectStaffingSection";

interface ProjectFormFieldsProps {
  /** Bản ghi đang sửa — hiển thị trạng thái chỉ đọc và giữ nhãn lĩnh vực đã liên kết. */
  project?: ProjectDetail;
}

export const ProjectFormFields = ({ project }: ProjectFormFieldsProps) => (
  <div className="space-y-4">
    <ProjectGeneralSection project={project} />
    <ProjectStaffingSection />
    <ProjectProfileSection />
    <ProjectPlanSection />
  </div>
);
