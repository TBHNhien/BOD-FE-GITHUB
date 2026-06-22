import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from './axiosBaseQuery';

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Common'],
  endpoints: () => ({}),
  keepUnusedDataFor: 7200,
  refetchOnFocus: true,
  refetchOnReconnect: true,
});