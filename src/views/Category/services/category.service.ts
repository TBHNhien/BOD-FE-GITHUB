import callApi from "@/apis/handleApi";
import { ApiRouters } from "@/constants/api-routes";
import { Category } from "../types";

const getCategories = async (): Promise<Category[]> => {
    const url = `${ApiRouters.CATEGORIES}`;
    const response = await callApi(url,null,'get');
    return response.data;
}

const getCategoryById = async (categoryId: number): Promise<Category> => {
    const url = `${ApiRouters.CATEGORIES}/${categoryId}`
    const response = await callApi(url, null, 'get')
    return response.data
}

export { getCategories, getCategoryById }