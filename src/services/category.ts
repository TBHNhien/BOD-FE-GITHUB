import { ApiRouters } from "@/constants/api-routes";
import { baseApi } from "./baseApi";

export const categoryApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getApiCategory: builder.query<any, void>({
            query: () => ({
                url: `${ApiRouters.CATEGORIES}`,
                method: "GET"
            }),
            providesTags: ["Common"]
        }),
    }),
    overrideExisting: false,
})

export const { useGetApiCategoryQuery } = categoryApi;