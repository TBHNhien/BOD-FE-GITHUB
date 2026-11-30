import { useQuery } from "@tanstack/react-query";
import { crmQueries } from "../queries/crm.queries";

export const useCrmBundle = () => useQuery(crmQueries.bundle());
