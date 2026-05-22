import callApi from "@/apis/handleApi";
import { QueryParams } from "../type";
import { ApiRouters } from "@/constants/api-routes";


export const getListNotification = (params: QueryParams) => {
    const url = ApiRouters.NOTIFICATION;
    return callApi(url, params, 'get');
}

export const getNotificationDetail = (id: number) => {
    const url = `${ApiRouters.NOTIFICATION}/${id}`;
    return callApi(url);
}

export const markAsRead = (id: number) => {
    const url = `${ApiRouters.NOTIFICATION}/${id}/read`;
    return callApi(url, undefined, 'post');
}