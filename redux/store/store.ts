import { loadStateFromLocalStorage } from '@/lib/helper';
import { injectDispatch } from '@/lib/storeInjector';
import { baseApi } from '@/services/baseApi';
import { configureStore } from '@reduxjs/toolkit';
import authModal from './slices/auth/authModal.reducer';
import authReducer from './slices/auth/authSlice.reducer';
import cartReducer from './slices/cart/cat.reducer';
import addressReducer from './slices/address/addressSlice.reducer';
import notificationReducer from './slices/notification/notificationSlice.reducer';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    authModal:authModal,
    address: addressReducer,
    notification: notificationReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
  preloadedState: loadStateFromLocalStorage(),
})

injectDispatch(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
