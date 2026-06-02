import { ApiRouters } from "@/constants/api-routes";
import { baseApi } from "./baseApi";
import { BlogListInterface, BlogQueryParams } from "@/interface/blog";

export const blogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBlogs: builder.query<BlogListInterface, BlogQueryParams | void>({
      query: (params) => ({
        url: `${ApiRouters.BLOG}`,
        method: "GET",
        params: params || undefined,
      }),
      transformResponse: (response: any) => response.data || response,
      providesTags: ["Common"],
    }),
    getBlogBySlug: builder.query<any, string>({
      query: (slug) => ({
        url: `${ApiRouters.BLOG}/slug/${slug}`,
        method: "GET",
      }),
      transformResponse: (response: any) => response.data || response,
      providesTags: ["Common"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetBlogsQuery, useGetBlogBySlugQuery } = blogApi;
