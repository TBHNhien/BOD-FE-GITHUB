import callApi from "@/apis/handleApi";
import { CreateRecurringOrderFormValues } from "../type";
import { ApiRouters } from "@/constants/api-routes"


export const createRecurringOrder = (payload: CreateRecurringOrderFormValues) => {
    const url = ApiRouters.RECURRING_ORDER;
    return callApi(url, payload, 'post');
}

export const getListRecurringOrder = (params: { Page?: number, PageSize?: number, Status?: string, Code?: string }) => {
    const url = ApiRouters.RECURRING_ORDER;
    return callApi(url, params, 'get');
}
export const summaryRecurringOrder = () => {
    const url = `${ApiRouters.RECURRING_ORDER}/summary`;
    return callApi(url, {}, 'get');
}

export const getRecurringOrderDetail = (id: string) => {
    const url = `${ApiRouters.RECURRING_ORDER}/${id}`;
    return callApi(url, {}, 'get');
}

export const toggleRecurringOrder = (id: string) => {
    const url = `${ApiRouters.RECURRING_ORDER}/${id}/toggle`;
    return callApi(url,{}, 'patch');
}
export const cancelRecurringOrder = (id: string, reason?: string) => {
    const url = `${ApiRouters.RECURRING_ORDER}/${id}/cancel`;
    return callApi(url,{ reason: reason }, 'patch');
}
export const getTaxInfo = (taxNumber: string) => {
    const url = `${ApiRouters.TAX_INFO}/${taxNumber}`;
    return callApi(url);
}
export const getStoreInfo = (page: number, pageSize: number, lat: number, lng: number) => {
    const params = new URLSearchParams();
    params.set('page', page.toString());
    params.set('page_size', pageSize.toString());
    params.set('lat', lat.toString());
    params.set('lng', lng.toString());
    const url = `${ApiRouters.STORE_INFO}?${params.toString()}`;
    return callApi(url);
}