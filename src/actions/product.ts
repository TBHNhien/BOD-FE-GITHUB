import { createAxiosServerSide } from "@/apis/axiosServer"
import callApi from "@/apis/handleApi";
import { ApiRouters } from "@/constants/api-routes";

const getProductDetail = async(slug: string) => {
    const url = `${ApiRouters.PRODUCT}/${slug}`
    const axiosServer = createAxiosServerSide();
    const res: any = await axiosServer.get(url)
    return res
}

const getProductList = async(page: number, pageSize: number, cateId?: number) => {
    const params = new URLSearchParams({
        Page: String(page),
        PageSize: String(pageSize),
        IsAdmin: "true",
        IsActive: "true"
    });
    if(cateId) {
        params.append("CategoryId", String(cateId))
    }

    const url = `${ApiRouters.PRODUCT}?${params.toString()}`
    return await callApi(url)
}

const getProductListSlug = async(page: number, pageSize: number, slug?: string) => {
    const params = new URLSearchParams({
        Page: String(page),
        PageSize: String(pageSize),
        IsAdmin: "true"
    });
    if(slug) {
        params.append("CategorySlug", String(slug))
    }

    const url = `${ApiRouters.PRODUCT}?${params.toString()}`
    return await callApi(url)
}

export {
    getProductDetail,
    getProductList,
    getProductListSlug
}
