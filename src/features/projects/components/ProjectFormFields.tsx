"use client";

import type { ProjectDetail } from "../types/project.type";
import { ProjectGeneralSection } from "./form/ProjectGeneralSection";
import { ProjectPlanSection } from "./form/ProjectPlanSection";
import { ProjectProfileSection } from "./form/ProjectProfileSection";
import type { ProjectFormMode } from "./form/project-form.types";

interface ProjectFormFieldsProps {
  mode: ProjectFormMode;
  /** Bản ghi đang sửa — hiển thị trạng thái chỉ đọc và giữ nhãn lĩnh vực đã liên kết. */
  project?: ProjectDetail;
}

export const ProjectFormFields = ({ mode, project }: ProjectFormFieldsProps) => (
  <div className="space-y-4">
    <ProjectGeneralSection mode={mode} project={project} />
    <ProjectProfileSection />
    <ProjectPlanSection />
  </div>
);
