import { createAxiosServerSide } from "@/apis/axiosServer"


/**
 * 
 * @param slug 
 * khai báo tiếp url
 * const res: any = await axiosServer.get(url)
 * return về res
 */
const getProductDetail = async(slug: string) => {
    const axiosServer = createAxiosServerSide();
    
}