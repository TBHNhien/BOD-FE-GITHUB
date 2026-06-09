import { createAxiosServerSide } from "@/apis/axiosServer"
import callApi from "@/apis/handleApi";
import { ApiRouters } from "@/constants/api-routes";

type ProductTag =
    | "Unknown"
    | "BestSeller"
    | "Promote"
    | "Suggestion"
    | "Newest"
    | "DecreasePrices"
    | "IncreasePrices";

const getProductDetail = async(slug: string) => {
    const url = `${ApiRouters.PRODUCT}/${slug}`
    const axiosServer = createAxiosServerSide();
    const res: any = await axiosServer.get(url)
    return res
}

const getProductList = async(page: number, pageSize: number, cateId?: number, promotion?: string, kw?: string, name?: string) => {
    const params = new URLSearchParams({
        Page: String(page),
        PageSize: String(pageSize),
        IsAdmin: "true",
        IsActive: "true"
    });
    if(cateId) {
        params.append("CategoryId", String(cateId))
    }

    if(promotion){
        params.append("PromotionSlug", String(promotion))
    }

    if(kw){
        params.append("Keyword", String(kw))
    }

    if(name){
        params.append("Name", String(name))
    }

    const url = `${ApiRouters.PRODUCT}?${params.toString()}`
    return await callApi(url)
}

const getProductListSlug = async (
    page: number,
    pageSize: number,
    categorySlug?: string,
    promotionSlug?: string,
    keyword?: string,
    productTag?: ProductTag,
    name?: string,
    productType?: string
) => {
    const params = new URLSearchParams({
        Page: String(page),
        PageSize: String(pageSize),
        IsAdmin: "true",
        IsActive: "true",
    });

    if (categorySlug?.trim()) {
        params.append("CategorySlug", categorySlug.trim());
    }

    if (promotionSlug?.trim()) {
        params.append("PromotionSlug", promotionSlug.trim());
    }

    if (keyword?.trim()) {
        params.append("Keyword", keyword.trim());
    }

    if (name?.trim()) {
        params.append("Name", name.trim());
    }

    if (productTag) {
        params.append("ProductTag", productTag);
    }

    if(productType?.trim()) {
        params.append("ProductType", productType.trim());
    }

    const url = `${ApiRouters.PRODUCT}?${params.toString()}`;
    return callApi(url);
};

const getProductListRelated = async (slug: string, page: number, pageSize: number) => {
    const params = new URLSearchParams({
        Page: String(page),
        PageSize: String(pageSize),
        IsAdmin: "true",
        IsActive: "true",
    });
    
    const url = `${ApiRouters.PRODUCT}/${slug}/related?${params.toString()}`;
    return callApi(url);
};

export {
    getProductDetail,
    getProductList,
    getProductListSlug,
    getProductListRelated
}
