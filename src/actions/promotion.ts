import { createAxiosServerSide } from "@/apis/axiosServer";
import callApi from "@/apis/handleApi";
import { ApiRouters } from "@/constants/api-routes";
import { PromotionPayload } from "@/interface/promotion";

const getListPromotions = async (page: number, size: number) => {
    const params = new URLSearchParams({
        Page: String(page),
        PageSize: String(size),
        is_active: "true",
        status: "Active"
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

const checkPromotion = async(payload: PromotionPayload) => {
    const url = `${ApiRouters.PROMOTION}/check`;
    return await callApi(url, payload, 'post')
}

const getListCoupon = async (page: number, size: number, type: string, status: string, basketId?: string) => {
    const params = new URLSearchParams({
        page: String(page),
        page_size: String(size),
        type: String(type),
        status: String(status)
    });
    if(basketId?.trim()){
        params.append("basket_id", basketId.trim())
    }
    const url = `${ApiRouters.COUPON}?${params.toString()}`;
    return callApi(url);
};

const exchangeVoucher = async(id: number) => {
    const url = ApiRouters.REWARDS_EXCHANGES;
    const payload = {
        couponId: id
    }
    return await callApi(url, payload, 'post')
}
export { 
    getListPromotions,
    getPromotionsDetail,
    checkPromotion,
    getListCoupon,
    exchangeVoucher
};