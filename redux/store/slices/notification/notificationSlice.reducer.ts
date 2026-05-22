import { NotificationItems } from "@/views/Account/components/Notification/type";
import { createSlice } from "@reduxjs/toolkit";

interface NotificationState{
    notificationList: NotificationItems[];
    loading: boolean;
    error: any;
    initialized: boolean
}

const initialState: NotificationState ={
    notificationList: [],
    loading: false,
    error: null,
    initialized: false
}

export const notificationSlice = createSlice({
    name: "notification",
    initialState,
    reducers: {
        setLoading: (state) => {
            state.loading = true;
            state.error = null;
            state.initialized =true;
        },
        setNotificationList: (state, action) => {
            state.notificationList = action.payload;
            state.loading = false;
            state.error = null;
            state.initialized = true;
        },
        markAsReadNoti: (state, action) => {
            const { id } = action.payload;
            const notification = state.notificationList.find((notification) => notification.id === id);
            if (notification) {
                notification.read = true;
            }
            state.loading = false;
            state.error = null;
        },
        markAllAsRead: (state) => {
            state.notificationList.forEach((n) => {
                n.read = true;
            });
            state.loading = false;
            state.error = null;
        },
        setError: (state, action) => {
            state.loading = false;
            state.error = action.payload;
            state.initialized = true;
        },
    },
})

export const {setLoading, setNotificationList, setError, markAsReadNoti, markAllAsRead} = notificationSlice.actions;
export default notificationSlice.reducer;
