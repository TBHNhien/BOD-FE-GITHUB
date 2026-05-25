import callApi from "@/apis/handleApi";
import { CountParam, QueryParams } from "../type";
import { ApiRouters } from "@/constants/api-routes";


export const getListNotification = (params: QueryParams) => {
    const url = ApiRouters.NOTIFICATION;
    return callApi(url, params);
}

export const getNotificationDetail = (id: number) => {
    const url = `${ApiRouters.NOTIFICATION}/${id}`;
    return callApi(url);
}

export const markAsRead = (id: number) => {
    const url = `${ApiRouters.NOTIFICATION}/${id}/read`;
    return callApi(url, undefined, 'post');
}

export const getNotificationCount = (user_id: number) => {
    const url = `${ApiRouters.NOTIFICATION}/count-read`;
    return callApi(url, { user_id });
}