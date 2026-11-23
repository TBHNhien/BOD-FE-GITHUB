import {
  randomEmail,
  randomPersonName,
  randomPhoneNumber,
  uniqueSuffix,
} from "@/shared/utils/autofill.utils";
import type { UserCreateFormValues } from "../schemas/user.schema";

export const buildUserAutofillValues = (options: {
  managerId?: string;
  roleId?: string;
}): UserCreateFormValues => {
  const person = randomPersonName();
  const suffix = uniqueSuffix().toLowerCase();
  const password = `BodTest@${suffix.slice(0, 4)}1`;
  return {
    username: `bod_${suffix}`.slice(0, 64),
    email: randomEmail(),
    firstName: person.firstName,
    lastName: person.lastName,
    password,
    confirmPassword: password,
    phoneNumber: randomPhoneNumber(),
    managerId: options.managerId ?? "",
    roleId: options.roleId ?? "",
    status: true,
  };
};
