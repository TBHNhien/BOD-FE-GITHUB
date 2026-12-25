import type { CrmCustomer360Data, CrmUpdateCustomerPayload } from "../types/crm.type";

/** PUT hồ sơ công ty: giữ nguyên các trường đã tải, chỉ thay tên người đại diện. */
export const toCustomerRepresentativeUpdate = (
  customer: CrmCustomer360Data,
  representativeName: string,
): CrmUpdateCustomerPayload => ({
  name: customer.name,
  status: customer.status,
  partnerType: customer.partnerType,
  representativeName: representativeName.trim() || null,
  taxCode: customer.taxCode,
  phone: customer.phone,
  email: customer.email,
  address: customer.address,
  ...(customer.notes !== undefined ? { notes: customer.notes } : {}),
  onboardedDate: customer.onboardedDate,
  ...(customer.isDigitalTransformation !== undefined
    ? { isDigitalTransformation: customer.isDigitalTransformation }
    : {}),
  ...(customer.provinceId !== undefined ? { provinceId: customer.provinceId } : {}),
  ...(customer.industryIds !== undefined ? { industryIds: customer.industryIds } : {}),
  ...(customer.ownerUserId !== undefined ? { ownerUserId: customer.ownerUserId } : {}),
});
