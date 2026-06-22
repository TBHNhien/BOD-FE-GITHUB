import callApi from "@/apis/handleApi"
import { ApiRouters } from "@/constants/api-routes"

class OrderAPI {
    getOrderList = async(page: number, size: number, code?: string, keyword?: string, status?: string, recurring_order_id?:string) => {
        const params = new URLSearchParams();
        params.append("page", String(page));
        params.append("page_size", String(size));
        if(code?.trim()){
            params.append("code", code.trim());
        }
        if(keyword?.trim()){
            params.append("keyword", keyword.trim());
        }
        if(status?.trim()){
            params.append("status", status.trim());
        }
        if(recurring_order_id?.trim()){
            params.append("recurring_order_id", recurring_order_id.trim());
        }
        const url = `${ApiRouters.ORDERS}?${params.toString()}`;
        return await callApi(url);
    }
    getOrderSummary = async(recurring_order_id?: string, keyword?: string) => {
        const params = new URLSearchParams();
        if(recurring_order_id?.trim()){
            params.append("recurring_order_id", recurring_order_id.trim());
        }
        if(keyword?.trim()){
            params.append("keyword", keyword.trim());
        }
        const url = `${ApiRouters.ORDERS}/summary?${params.toString()}`;
        return await callApi(url)
    }
    orderDetail = async(orderCode: string) => {
        const url = `${ApiRouters.ORDERS}/${orderCode}`;
        return await callApi(url)
    }
}

const orderApi = new OrderAPI();
export default orderApi