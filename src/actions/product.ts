import { createAxiosServerSide } from "@/apis/axiosServer"
import { ApiRouters } from "@/constants/api-routes";


/**
 * 
 * @param slug 
 * khai báo tiếp url
 * const res: any = await axiosServer.get(url)
 * return về res
 */
const getProductDetail = async(slug: string) => {
    const url = `${ApiRouters.PRODUCT}/${slug}`
    const axiosServer = createAxiosServerSide();
    const res: any = await axiosServer.get(url)
    return res
}

export {
    getProductDetail
}
