import callApi from "@/apis/handleApi";
import { ApiRouters } from "@/constants/api-routes";
import { BlogQueryParams } from "@/interface/blog";

const getBlogs = async (params?: BlogQueryParams) => {
  const url = `${ApiRouters.BLOG}`;
  const res = await callApi(url, params || undefined, "get");
  return res?.data || res;
};

const getBlogBySlug = async (slug: string) => {
  const url = `${ApiRouters.BLOG}/slug/${slug}`;
  const res = await callApi(url, undefined, "get");
  return res?.data || res;
};

export { getBlogs, getBlogBySlug };
