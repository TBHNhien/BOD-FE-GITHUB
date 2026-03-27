import callApi from "@/apis/handleApi"
import { ApiRouters } from "@/constants/api-routes"

class OrderAPI {
    getOrderList = async(page: number, size: number, code?: string) => {
        const params = new URLSearchParams();
        params.append("page", String(page));
        params.append("page_size", String(size));
        if(code?.trim()){
            params.append("code", code.trim());
        }
        const url = `${ApiRouters.ORDERS}?${params.toString()}`;
        return await callApi(url);
    }
    orderDetail = async(orderCode: string) => {
        const url = `${ApiRouters.ORDERS}/${orderCode}`;
        return await callApi(url)
    }
}

const orderApi = new OrderAPI();
export default orderApi