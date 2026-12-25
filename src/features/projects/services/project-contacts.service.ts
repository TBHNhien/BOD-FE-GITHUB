import { unwrapApiResult } from "@/shared/api/handle-api";
import { toProjectFormValues, toProjectUpdate } from "../schemas/project.schema";
import { getProjectById, updateProject } from "./project.service";

/** Read the current revision and preserve the project profile before changing only contact links. */
export const saveProjectContactSelection = async (
  projectId: number,
  customerId: number,
  contactIds: number[],
) => {
  const current = unwrapApiResult(await getProjectById(projectId));
  if (current.customerPartnerId !== customerId)
    throw new Error("Khách hàng của dự án đã thay đổi. Vui lòng kiểm tra lại trong dự án.");
  const values = { ...toProjectFormValues(current), contactIds };
  unwrapApiResult(
    await updateProject(projectId, toProjectUpdate(values, current, current.projectRevision ?? 0)),
  );
};
