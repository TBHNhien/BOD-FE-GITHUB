import { createAxiosServerSide } from "@/apis/axiosServer"
import { ApiRouters } from "@/constants/api-routes";

const getProductDetail = async(slug: string) => {
    const url = `${ApiRouters.PRODUCT}/${slug}`
    const axiosServer = createAxiosServerSide();
    const res: any = await axiosServer.get(url)
    return res
}

export {
    getProductDetail
}
