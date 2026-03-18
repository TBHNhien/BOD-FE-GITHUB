import callApi from "@/apis/handleApi"
import { ApiRouters } from "@/constants/api-routes"

class BasketAPI {
    createBasket = async(payload: any) => {
        return await callApi(ApiRouters.BASKET, payload, 'post');
    }
    getBasket = async(id: string) => {
        const url = `${ApiRouters.BASKET}/${id}`;
        return await callApi(url)
    }
}

const basket = new BasketAPI();
export default basket