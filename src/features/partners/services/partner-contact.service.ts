import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  CompanyContactScope,
  PartnerContact,
  PartnerContactPayload,
} from "../types/partner-contact.type";

export const getCompanyContacts = (
  scope: CompanyContactScope,
  companyId: number,
  options?: RequestOptions,
) =>
  callApi<PartnerContact[]>(
    ApiRouters.COMPANY_CONTACTS.LIST(scope, companyId),
    undefined,
    "get",
    options,
  );

export const createCompanyContact = (
  scope: CompanyContactScope,
  companyId: number,
  payload: PartnerContactPayload,
) => callApi<PartnerContact>(ApiRouters.COMPANY_CONTACTS.LIST(scope, companyId), payload, "post");

export const updateCompanyContact = (
  scope: CompanyContactScope,
  companyId: number,
  contactId: number,
  payload: PartnerContactPayload,
) =>
  callApi<PartnerContact>(
    ApiRouters.COMPANY_CONTACTS.DETAIL(scope, companyId, contactId),
    payload,
    "put",
  );

export const deleteCompanyContact = (
  scope: CompanyContactScope,
  companyId: number,
  contactId: number,
) =>
  callApi<null>(
    ApiRouters.COMPANY_CONTACTS.DETAIL(scope, companyId, contactId),
    undefined,
    "delete",
  );
