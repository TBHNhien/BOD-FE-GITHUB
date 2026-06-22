import callApi from "@/apis/handleApi";
import { CountParam, QueryParams } from "../type";
import { ApiRouters } from "@/constants/api-routes";


export const getListNotification = (params?: QueryParams) => {
    const url = ApiRouters.NOTIFICATION;
    return callApi(url, params);
}

export const getNotificationDetail = (id: number) => {
    const url = `${ApiRouters.NOTIFICATION}/${id}`;
    return callApi(url);
}

export const markAsRead = (notification_id?: number) => {
    const params = new URLSearchParams();
    if (notification_id !== undefined) {
        params.set('notification_id', notification_id.toString());
    }
    const queryString = params.toString();
    const url = queryString
        ? `${ApiRouters.NOTIFICATION}/read?${queryString}`
        : `${ApiRouters.NOTIFICATION}/read`;
    return callApi(url, undefined, 'post');
}

export const getNotificationCount = () => {
    const url = `${ApiRouters.NOTIFICATION}/count-read`;
    return callApi(url);
}