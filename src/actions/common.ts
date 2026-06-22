import callApi from "@/apis/handleApi";
import { ApiRouters } from "@/constants/api-routes"

const getProvinces = async(page: number, size: number) => {
    const url = `${ApiRouters.PROVINCE}?page=${page}&page_size=${size}&code=12`;
    return await callApi(url)
}

const getWards = async (page: number, size: number, provinceId: number, name?: string) => {
  const params = new URLSearchParams({
    province_id: String(provinceId),
    page: String(page),
    page_size: String(size),
  });

  if (name?.trim()) {
    params.set("name", name.trim());
  }

  const url = `${ApiRouters.WARDS}?${params.toString()}`;
  return await callApi(url);
};
const updateAddress = async(payload: any) => {
    const url = `${ApiRouters.ADDRESS}`;
    return await callApi(url, payload, 'post')
}

const getAddress = async() => {
    const url = `${ApiRouters.ADDRESS}`;
    return await callApi(url)
}

const deleteAddress = async(payload: any) => {
    const url = `${ApiRouters.ADDRESS}`;
    return await callApi(url, payload, 'delete')
}

const getPayments = async() => {
    const url = `${ApiRouters.PAYMENTS.METHOD}`;
    return await callApi(url)
}

const getDeliveryMethods = async() => {
    const url = `${ApiRouters.DELIVERY.METHOD}`;
    return await callApi(url)
}

const getDeliveryMethodsCalculateFee = async(payload: any) => {
    const url = `${ApiRouters.DELIVERY.CALCULATE_FEE}`;
    return await callApi(url, payload, 'post')
}

const getBanners = async() => {
    const url = `${ApiRouters.BANNER}`;
    return await callApi(url)
}

const getStores = async(lat: string, lng: string) => {
    const url = `${ApiRouters.STORE}?lat=${lat}&lng=${lng}&page=1&page_size=1`
    return await callApi(url);
}

export {
    getProvinces,
    getWards,
    updateAddress,
    getAddress,
    deleteAddress,
    getPayments,
    getDeliveryMethods,
    getDeliveryMethodsCalculateFee,
    getBanners,
    getStores
}