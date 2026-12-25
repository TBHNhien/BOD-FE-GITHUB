"use client";

import { CustomerFormDrawer } from "../components/CustomerFormDrawer";

export const CrmCustomerCreateView = () => (
  <CustomerFormDrawer presentation="page" open onOpenChange={() => undefined} />
);
