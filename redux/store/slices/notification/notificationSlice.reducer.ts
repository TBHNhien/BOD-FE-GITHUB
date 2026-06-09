import { NotificationItems } from "@/views/Account/components/Notification/type";
import { createSlice } from "@reduxjs/toolkit";

interface NotificationState{
    notificationList: NotificationItems[];
    loading: boolean;
    error: any;
    initialized: boolean;
    unreadCount: number;
    hasMore: boolean;
    refreshKey: number;
}

const initialState: NotificationState ={
    notificationList: [],
    loading: false,
    error: null,
    initialized: false,
    unreadCount: 0,
    hasMore: true,
    refreshKey: 0,
}

export const notificationSlice = createSlice({
    name: "notification",
    initialState,
    reducers: {
        setLoading: (state) => {
            state.loading = true;
            state.error = null;
            state.initialized =true;
            state.hasMore = true;
        },
        setNotificationList: (state, action) => {
            const { items, page } = action.payload;
            if (page === 1) {
                state.notificationList = items;
            } else {
                const existingIds = new Set(state.notificationList.map(n => n.id));
                const uniqueNewItems = items.filter((item: NotificationItems) => !existingIds.has(item.id));
                state.notificationList = [...state.notificationList, ...uniqueNewItems];
            }
            state.hasMore = items.length >= 10;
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
        markAllAsReadNoti: (state) => {
            state.notificationList.forEach((notification) => {
                notification.read = true;
            });
            state.unreadCount = 0;
            state.loading = false;
            state.error = null;
        },
        setError: (state, action) => {
            state.loading = false;
            state.error = action.payload;
            state.initialized = true;
            state.hasMore = false;
        },
        setUnreadCount: (state, action) => {
            state.unreadCount = action.payload;
        },
        notifyNewNotification: (state) => {
            state.refreshKey += 1;
        },
    },
})

export const {setLoading, setNotificationList, setError, markAsReadNoti, markAllAsReadNoti, setUnreadCount, notifyNewNotification} = notificationSlice.actions;
export default notificationSlice.reducer;
