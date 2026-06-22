import { createAsyncThunk } from "@reduxjs/toolkit";
import { getListNotification, getNotificationCount, markAsRead } from "@/views/Account/components/Notification/service/notification.service";
import { QueryParams } from "@/views/Account/components/Notification/type";
import { setLoading, setNotificationList, setError, setUnreadCount, markAllAsReadNoti } from "./notificationSlice.reducer";

export const fetchNotificationsAsync = createAsyncThunk<
    any,
    QueryParams | undefined,
    { rejectValue: string }
>(
    "notification/fetchNotificationsAsync",
    async (params, thunkAPI) => {
        if (!params || !params.page || params.page === 1) {
            thunkAPI.dispatch(setLoading());
        }
        try {
            const res = await getListNotification(params);
            const items = res?.data?.items || [];
            const page = params?.page || 1;
            thunkAPI.dispatch(setNotificationList({ items, page }));
            return { items, page };
        } catch (error: any) {
            thunkAPI.dispatch(setError(error));
            return thunkAPI.rejectWithValue(
                error?.response?.data?.message || error?.message || "Lấy danh sách thông báo thất bại"
            );
        }
    }
);

export const fetchNotificationCountAsync = createAsyncThunk<
    any,
    void,
    { rejectValue: string }
>(
    "notification/fetchNotificationCountAsync",
    async (_, thunkAPI) => {
        try {
            const res = await getNotificationCount();
            const unread = res?.data?.unread ?? 0;
            thunkAPI.dispatch(setUnreadCount(unread));
            return unread;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(
                error?.response?.data?.message || error?.message || "Lấy số thông báo thất bại"
            );
        }
    }
);

export const markAllAsReadAsync = createAsyncThunk<
    any,
    void,
    { rejectValue: string }>
    (
    "notification/markAllAsReadAsync",
    async (_, thunkAPI) => {
        try {
            const res = await markAsRead();

            if (!res?.success) {
                return thunkAPI.rejectWithValue(
                    res?.message || "Lỗi khi đánh dấu tất cả đã đọc"
                );
            }

            thunkAPI.dispatch(markAllAsReadNoti());

            return res.data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(
                error?.response?.data?.message || error?.message || "Lỗi khi đánh dấu tất cả đã đọc"
            );
        }
    }
);
