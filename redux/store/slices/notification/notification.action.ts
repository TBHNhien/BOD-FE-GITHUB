import { createAsyncThunk } from "@reduxjs/toolkit";
import { getListNotification, getNotificationCount } from "@/views/Account/components/Notification/service/notification.service";
import { QueryParams } from "@/views/Account/components/Notification/type";
import { setLoading, setNotificationList, setError, setUnreadCount } from "./notificationSlice.reducer";

export const fetchNotificationsAsync = createAsyncThunk<
    any,
    QueryParams,
    { rejectValue: string }
>(
    "notification/fetchNotificationsAsync",
    async (params, thunkAPI) => {
        thunkAPI.dispatch(setLoading());
        try {
            const res = await getListNotification(params);
            const items = res?.data?.items || [];
            thunkAPI.dispatch(setNotificationList(items));
            return items;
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
    number | undefined,
    { rejectValue: string }
>(
    "notification/fetchNotificationCountAsync",
    async (user_id, thunkAPI) => {
        try {
            const res = await getNotificationCount(user_id);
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
