import type { Path } from "react-hook-form";
import { z } from "zod";
import type { BodMember, BodUpsertPayload } from "../types/org-chart.type";

export const bodSchema = z.object({
  fullName: z.string().trim().min(1, "Vui lòng nhập họ tên.").max(200, "Họ tên tối đa 200 ký tự."),
  position: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập chức danh.")
    .max(200, "Chức danh tối đa 200 ký tự."),
  notes: z.string().trim().max(2000, "Ghi chú tối đa 2.000 ký tự."),
});

export type BodFormValues = z.infer<typeof bodSchema>;

export const BOD_FORM_DEFAULTS: BodFormValues = { fullName: "", position: "", notes: "" };

export const BOD_FORM_FIELD_MAP: Record<string, Path<BodFormValues>> = {
  FullName: "fullName",
  Position: "position",
  Notes: "notes",
};

export const toBodFormValues = (member: BodMember): BodFormValues => ({
  fullName: member.fullName,
  position: member.position,
  notes: member.notes ?? "",
});

export const toBodUpsert = (values: BodFormValues): BodUpsertPayload => ({
  fullName: values.fullName.trim(),
  position: values.position.trim(),
  notes: values.notes.trim() || null,
});
