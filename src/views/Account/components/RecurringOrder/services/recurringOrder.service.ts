import callApi from "@/apis/handleApi";
import { CreateRecurringOrderFormValues } from "../type";
import { ApiRouters } from "@/constants/api-routes"


export const createRecurringOrder = (payload: CreateRecurringOrderFormValues) => {
    const url = ApiRouters.RECURRING_ORDER;
    return callApi(url, payload, 'post');
}