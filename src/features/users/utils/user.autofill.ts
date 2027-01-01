import {
  randomEmail,
  randomPersonName,
  randomPhoneNumber,
  uniqueSuffix,
} from "@/shared/utils/autofill.utils";
import type { UserCreateFormValues } from "../schemas/user.schema";

export const buildUserAutofillValues = (options: { roleId?: string }): UserCreateFormValues => {
  const person = randomPersonName();
  const suffix = uniqueSuffix().toLowerCase();
  const password = `BodTest@${suffix.slice(0, 4)}1`;
  return {
    email: randomEmail(),
    salutation: null,
    firstName: person.firstName,
    lastName: person.lastName,
    password,
    confirmPassword: password,
    phoneNumber: randomPhoneNumber(),
    roleId: options.roleId ?? "",
    status: true,
  };
};
