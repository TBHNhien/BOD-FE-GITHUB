import { createAxiosServerSide } from "@/apis/axiosServer";
import callApi from "@/apis/handleApi";
import { ApiRouters } from "@/constants/api-routes";

const getListPromotions = async (page: number, size: number) => {
    const params = new URLSearchParams({
        Page: String(page),
        PageSize: String(size),
        is_active: "true",
    });

    const url = `${ApiRouters.PROMOTION}?${params.toString()}`;
    return callApi(url);
};
const getPromotionsDetail = async (slug: string) => {

    const url = `${ApiRouters.PROMOTION}/${slug}`;
    const axiosServer = createAxiosServerSide();
    const res: any = await axiosServer.get(url)
    return res;
};

export { 
    getListPromotions,
    getPromotionsDetail
};