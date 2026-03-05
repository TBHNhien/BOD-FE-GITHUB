import callApi from "@/apis/handleApi";
import { ApiRouters } from "@/constants/api-routes";
import { Category } from "../types";

const getCategories = async (): Promise<Category[]> => {
    const url = `${ApiRouters.CATEGORY}`;
    const response = await callApi(url, 'GET');
    return response.data;
}