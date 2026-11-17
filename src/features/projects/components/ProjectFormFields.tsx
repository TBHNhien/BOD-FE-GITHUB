"use client";

import { ProjectAssetsSection } from "./form/ProjectAssetsSection";
import { ProjectFinanceSection } from "./form/ProjectFinanceSection";
import { ProjectGeneralSection } from "./form/ProjectGeneralSection";
import { ProjectProfileSection } from "./form/ProjectProfileSection";
import type { ProjectFormMode } from "./form/project-form.types";

export const ProjectFormFields = ({ mode }: { mode: ProjectFormMode }) => (
  <div className="space-y-4">
    <ProjectGeneralSection mode={mode} />
    <ProjectProfileSection />
    <ProjectFinanceSection mode={mode} />
    <ProjectAssetsSection />
  </div>
);
