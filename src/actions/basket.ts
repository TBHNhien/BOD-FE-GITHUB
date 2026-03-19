import callApi from "@/apis/handleApi"
import { ApiRouters } from "@/constants/api-routes"

class BasketAPI {
    createBasket = async(payload: any) => {
        return await callApi(ApiRouters.BASKET, payload, 'post');
    }
    updateBasket = async(payload: any, basketId: string) => {
        const url = `${ApiRouters.BASKET}/${basketId}`;
        return await callApi(url, payload, 'put');
    }
    deleteBasket = async(basketId: string) => {
        const url = `${ApiRouters.BASKET}/${basketId}`;
        return await callApi(url, undefined, "delete");
    }
    getBasket = async(id: string) => {
        const url = `${ApiRouters.BASKET}/${id}`;
        return await callApi(url)
    }
}

const basket = new BasketAPI();
export default basket