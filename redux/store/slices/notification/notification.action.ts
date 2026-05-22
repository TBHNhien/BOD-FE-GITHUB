import { createAsyncThunk } from "@reduxjs/toolkit";
import { getListNotification } from "@/views/Account/components/Notification/service/notification.service";
import { QueryParams } from "@/views/Account/components/Notification/type";
import { setLoading, setNotificationList, setError } from "./notificationSlice.reducer";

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
