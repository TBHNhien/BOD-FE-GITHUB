"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import { FormSection, InputField, StatusBadge } from "@/shared/components";
import { formatNumber, formatVndCompact } from "@/shared/utils/format.utils";
import { useProjectScope } from "../../context/project-scope";
import { projectQueries } from "../../queries/project.queries";
import { resourceFormKey, type ProjectFormValues } from "../../schemas/project.schema";
import type { ProjectDetail, ProjectResourceRoleOption } from "../../types/project.type";

interface StaffingRow {
  key: string;
  name: string;
  /** Đơn giá cấu hình của vai trò; `null` khi không đọc được danh mục. */
  defaultUnitCost: number | null;
  /** Vai trò đã gán cho dự án nhưng nay ngừng sử dụng — vẫn hiện để không mất dữ liệu. */
  inactive: boolean;
  /**
   * Số người ô nhập tự điền khi form chưa có giá trị. Dự án cũ (BE trả `resourceRoleId = null`) lấy số đang lưu
   * theo mã vai trò: ô nhập chạy trước effect ghép dữ liệu cũ bên dưới, điền 0 thì số cũ không bao giờ hiện.
   */
  initialQuantity: number;
}

/**
 * Dòng = vai trò đang dùng (lookups, theo `sortOrder`) + vai trò đã gán nhưng ngừng dùng.
 * Thiếu `Project.ReadAll` (không gọi được lookups) thì chỉ hiện các vai trò đã gán.
 */
const buildRows = (
  catalog: readonly ProjectResourceRoleOption[],
  project: ProjectDetail | undefined,
  catalogLoaded: boolean,
): StaffingRow[] => {
  const legacyQuantityByCode = new Map(
    (project?.resources?.items ?? [])
      .filter((item) => typeof item.resourceRoleId !== "number")
      .map((item) => [item.role, Math.max(0, item.quantity ?? item.count ?? 0)]),
  );
  const rows: StaffingRow[] = [...catalog]
    .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name))
    .map((role) => ({
      key: resourceFormKey(role.id),
      name: role.name,
      defaultUnitCost: role.defaultUnitCost,
      inactive: false,
      initialQuantity: legacyQuantityByCode.get(role.code) ?? 0,
    }));
  const seen = new Set(rows.map((row) => row.key));
  for (const item of project?.resources?.items ?? []) {
    if (typeof item.resourceRoleId !== "number") continue;
    const key = resourceFormKey(item.resourceRoleId);
    if (seen.has(key)) continue;
    seen.add(key);
    rows.push({
      key,
      name: item.roleName || item.role,
      defaultUnitCost: item.defaultUnitCost ?? null,
      inactive: catalogLoaded,
      initialQuantity: Math.max(0, item.quantity ?? item.count ?? 0),
    });
  }
  return rows;
};

const useLookupsRoles = () => {
  const { can } = usePermissions();
  const { isDigitalTransformation } = useProjectScope();
  // Cùng query key với ProjectGeneralSection → dùng chung cache, không gọi thêm request.
  const lookups = useQuery({
    ...projectQueries.lookups({ isDigitalTransformation }),
    enabled: can("Project.ReadAll"),
  });
  if (!lookups.isSuccess) return null;
  return lookups.data.resourceRoles ?? EMPTY_ROLES;
};

const EMPTY_ROLES: readonly ProjectResourceRoleOption[] = [];

export const ProjectStaffingSection = ({ project }: { project?: ProjectDetail }) => {
  const t = useTranslations("projects.staffing");
  const tPh = useTranslations("placeholders");
  const tTips = useTranslations("projects.tooltips");
  const { control, setValue, getValues } = useFormContext<ProjectFormValues>();
  const catalog = useLookupsRoles();
  const rows = buildRows(catalog ?? [], project, catalog !== null);
  const values = useWatch({ control, name: "resources" });

  // Dữ liệu cũ BE chưa gắn `resourceRoleId` (`null`): khớp theo mã vai trò với danh mục để đưa vào form.
  // Không làm vậy thì dòng đó hiện 0 người và lần Lưu kế tiếp (BE thay toàn bộ danh sách) sẽ xoá mất nhân sự cũ.
  useEffect(() => {
    if (!catalog) return;
    const idByCode = new Map(catalog.map((role) => [role.code, role.id]));
    for (const item of project?.resources?.items ?? []) {
      if (typeof item.resourceRoleId === "number") continue;
      const roleId = idByCode.get(item.role);
      if (roleId === undefined) continue;
      const key = resourceFormKey(roleId);
      if (getValues(`resources.${key}`)) continue;
      const quantity = item.quantity ?? item.count ?? 0;
      setValue(`resources.${key}`, {
        quantity: Math.max(0, quantity),
        unitCostOverride: null,
        notes: item.notes ?? null,
      });
    }
    // Vai trò chưa có dữ liệu mặc định 0 người — user chỉ nhập vai trò dự án dùng.
    for (const role of catalog) {
      const key = resourceFormKey(role.id);
      if (getValues(`resources.${key}`)) continue;
      setValue(`resources.${key}`, { quantity: 0, unitCostOverride: null, notes: null });
    }
  }, [catalog, getValues, project, setValue]);

  // Xem trước trên FE khi đang nhập: số lượng × Chi phí mặc định của vai trò.
  // Sau khi lưu, BE tính lại và đồng bộ chi phí Nhân sự của dự án (totalCost / totalEstimatedCost).
  const quantityOf = (key: string) => values?.[key]?.quantity ?? 0;
  const subtotalOf = (row: StaffingRow) => quantityOf(row.key) * (row.defaultUnitCost ?? 0);
  const total = rows.reduce((sum, row) => sum + quantityOf(row.key), 0);
  const totalCost = rows.reduce((sum, row) => sum + subtotalOf(row), 0);

  return (
    <FormSection title={t("title")} icon={<Users className="size-5" />}>
      <p className="text-foreground text-sm font-semibold tabular-nums">
        {t("total", { count: formatNumber(total) })}
        {" · "}
        {t("totalCost", { value: formatVndCompact(totalCost) })}
      </p>
      {rows.length === 0 ? (
        <p className="text-muted-foreground text-sm">{t("noRoles")}</p>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
          {rows.map((row) => (
            <div key={row.key} className="border-border space-y-3 border-t pt-4">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <p className="text-foreground inline-flex flex-wrap items-center gap-2 text-sm font-semibold">
                  {row.name}
                  {row.inactive && <StatusBadge tone="neutral">{t("inactiveRole")}</StatusBadge>}
                </p>
                <p className="text-muted-foreground text-xs tabular-nums">
                  {t("subtotal", { value: formatVndCompact(subtotalOf(row)) })}
                </p>
              </div>
              <InputField<ProjectFormValues>
                name={`resources.${row.key}.quantity`}
                placeholder={tPh("quantity")}
                label={t("headcount")}
                tooltip={tTips("headcount")}
                type="number"
                min={0}
                initialValue={row.initialQuantity}
              />
            </div>
          ))}
        </div>
      )}
    </FormSection>
  );
};
