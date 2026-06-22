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
    addDelivery = async(payload: any) => {
        const url = `${ApiRouters.DELIVERY.METHOD}/apply`;
        return await callApi(url, payload, 'post');
    }
    checkout = async(payload: any, basketId: string) => {
        const url = `${ApiRouters.BASKET}/${basketId}/checkout`;
        return await callApi(url, payload, 'post')
    }
    payment = async(payload: any) => {
        const url = `${ApiRouters.PAYMENTS.CHECKOUT}`;
        return await callApi(url, payload, "post");
    }
    paymentStatus = async(orderCode: string, token: string) => {
        const url = `${ApiRouters.PAYMENTS.STATUS}/${orderCode}`;

        return await callApi(url, {token}, "get");
    }
}

const basket = new BasketAPI();
export default basket