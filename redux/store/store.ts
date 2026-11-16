import { injectDispatch } from '@/lib/storeInjector';
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  // Keep a valid root reducer while no feature slices are registered.
  reducer: (state = {}) => state,
  // reducer: {
   
  //   [baseApi.reducerPath]: baseApi.reducer,
  // },
  // middleware: (getDefaultMiddleware) =>
  //   getDefaultMiddleware().concat(baseApi.middleware),
  // preloadedState: loadStateFromLocalStorage()
});

injectDispatch(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
