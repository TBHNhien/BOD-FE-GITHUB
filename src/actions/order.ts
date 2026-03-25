import callApi from "@/apis/handleApi"
import { ApiRouters } from "@/constants/api-routes"

class OrderAPI {
    orderDetail = async(orderCode: string) => {
        const url = `${ApiRouters.ORDERS}/${orderCode}`;
        return await callApi(url)
    }
}

const orderApi = new OrderAPI();
export default orderApi