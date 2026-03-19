import callApi from "@/apis/handleApi";
import { ApiRouters } from "@/constants/api-routes"

const getProvinces = async(page: number, size: number) => {
    const url = `${ApiRouters.PROVINCE}?page=${page}&page_size=${size}`;
    return await callApi(url)
}

const getWards = async(page: number, size: number, id: number) => {
    const url = `${ApiRouters.WARDS}?province_id=${id}&page=${page}&page_size=${size}`;
    return await callApi(url)
}


export {
    getProvinces,
    getWards
}