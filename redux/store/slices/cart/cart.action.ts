import basket from "@/actions/basket";
import { User } from "@/interface/auth";
import { BonusItems, CartProduct, CustomerCheckout, GiftProduct, PaymentMethodItem } from "@/interface/cart";
import { RemoveCart, RemoveCartByNow, saveCartToSessionStorage, saveCartToStorage } from "@/lib/helper";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../../store";
import { clearBuyNowItem, clearCart, setBuyNowItem, setCart, setLoading, setQrCode, setStoreId } from "./cat.reducer";
import { checkPromotion } from "@/actions/promotion";
import { showCustomToast } from "@/components/toast/CustomToast";
import { ERROR_CODE } from "@/constants/error";
import { getStores } from "@/actions/common";
import { getProductDetail } from "@/actions/product";

interface CartPayload {
    productId: number;
    quantity: number;
}

interface CartByBuyNowPayload {
    productId,
    quantity: number;
    data: any;
}

interface RemoveCartItemPayload {
    productId: number
}

interface BasketItemPayload {
  id: number;
  quantity: number;
}

interface DeliveryPayload {
    address: string;
    deliveryId: number;
    latitude?: string | null;
    longitude?: string | null;
}

interface Payment { 
    orderCode: string
    baseUrl: string;
    paymentMethod: string;
}

interface CheckoutBasket {
    paymentInfo: PaymentMethodItem;
    customer: CustomerCheckout;
    baseUrl: string;
    address: string;
    long: string;
    lat: string;
}

interface VoucherBasket{
    voucher: string;
}

/**
 * @param products 
 * @description 
 * @returns
 */
export const toBasketPayloadItems = (products: any = []): BasketItemPayload[] => {
    return products.map((item) => ({
        id: item.id,
        quantity: item.quantity
    }))
}

/**
 * 
 * @param prevProd 
 * @param productId 
 * @param quantity 
 * @returns 
 */
export const buildNextProductsForAdd = (prevProd: any[] = [], productId: number, quantity: number): BasketItemPayload[] => {
    const normalized = toBasketPayloadItems(prevProd);
    const existed = normalized.find((item) => item.id === productId);
    if(existed){
        return normalized.map((item) => item.id === productId ? { ...item, quantity: item.quantity + quantity } : item)
    }

    return [...normalized, { id: productId, quantity}]
}

/**
 * 
 * @param prevProducts 
 * @param productId 
 * @param quantity 
 * @returns 
 */
export const buildNextProductsForUpdateQuantity = (prevProducts: any[] = [], productId: number, quantity: number): BasketItemPayload[] => {
    const normalized = toBasketPayloadItems(prevProducts);

    if(quantity <= 0){
        return normalized.filter((item) => item.id !== productId);
    }

    return normalized.map((item) => item.id === productId ? { ...item, quantity } : item);
}
/**
 * 
 * @param prevProducts 
 * @param productId 
 * @returns 
 */

export const buildNextProductsForRemove = (prevProducts: any[] = [], productId: number) => {
    const targetId = Number(productId);
    return prevProducts.map((item) => ({
        id: Number(item.id),
        quantity: Number(item.quantity)
    })).filter((item) => item.id !== targetId);
};

/**
 * 
 * @param fullName 
 * @returns 
 */
export const splitFullName = (fullName?: string) => {
    if (!fullName) {
        return { firstName: '', lastName: '' }
    }
    const parts = fullName.trim().split(/\s+/)
    if (parts.length === 1) {
        return {
            firstName: parts[0],
            lastName: ''
        }
    }
    return {
        firstName: parts.slice(0, -1).join(' '), 
        lastName: parts[parts.length - 1]       
    }
}

export const attachGiftsToProducts = async (products: CartProduct[] = [], promotionData: any = {}) => {
    const gifts = promotionData?.gifts || [];
    const bonusItems = promotionData?.bonusItems || [];
    
    const enrichedBonusItems = await Promise.all(
        bonusItems.map(async (bonus: BonusItems) => {
            if (bonus.slug) {
                try {
                    const res = await getProductDetail(bonus.slug);
                    if (res?.data) {
                        const productData = res.data;
                        return {
                            id: bonus.productId, 
                            productId: bonus.triggerProductId,
                            sku: productData.basicInfo?.sku || "",
                            name: productData.basicInfo?.name || "",
                            description: productData.basicInfo?.description || "",
                            image: productData.basicInfo?.images?.[0]?.desktopUrl || "",
                            value: productData.salesInfo?.sellingPrice || 0,
                            quantity: bonus.quantity || 1,
                            isValid: true,
                        };
                    }
                } catch (error) {
                    console.error("Lỗi khi lấy chi tiết bonus item:", error);
                }
            }
            return {
                id: bonus.productId,
                productId: bonus.triggerProductId,
                sku: "",
                name: "",
                description: "",
                image: "",
                value: 0,
                quantity: bonus.quantity || 1,
                isValid: true
            };
        })
    );

    return products.map((product: CartProduct) => {
        const productGifts = gifts.filter((gift: GiftProduct) => gift.productId === product.id);
        const productBonus = enrichedBonusItems.filter((b: BonusItems) => b.productId === product.id);
        
        return {
            ...product,
            gifts: [...productGifts, ...productBonus]
        };
    });
};

export enum PaymentMethodEnumFE {
    COD = 0,
    ATM = 1,
    MOMO = 2,
    ZALOPAY = 3,
    CREDIT_CARD = 4,
    AIRPAY = 5,
    MOCA = 6,
    SHOPEEPAY = 7,
    BANKTRANSFER = 8,
}


const mapPaymentMethod = (code: string): number => {
    switch (code.toLowerCase()) {
        case "cod":
            return PaymentMethodEnumFE.COD;
        case "atm":
            return PaymentMethodEnumFE.ATM;
        case "momo":
            return PaymentMethodEnumFE.MOMO;
        case "zalopay":
            return PaymentMethodEnumFE.ZALOPAY;
        case "credit_card":
        case "creditcard":
            return PaymentMethodEnumFE.CREDIT_CARD;
        case "airpay":
            return PaymentMethodEnumFE.AIRPAY;
        case "moca":
            return PaymentMethodEnumFE.MOCA;
        case "shopeepay":
            return PaymentMethodEnumFE.SHOPEEPAY;
        case "banktransfer":
            return PaymentMethodEnumFE.BANKTRANSFER
        default:
            throw new Error("Unsupported payment method");
    }
};

export const syncPromotionToBasket = async (basketId: string, cartData: any, prevVoucher: any = {}) => {
    const promoRes = await checkPromotion({ basketId });

    const gifts = promoRes?.data?.gifts || [];
    const bonusItems = promoRes?.data?.bonusItems || [];

    if (gifts.length === 0 && bonusItems.length === 0) {
        return promoRes;
    }

    const updatePayload = {
        products: cartData.products.map((item: any) => ({
            id: Number(item.id),
            quantity: Number(item.quantity),
        })),
        voucher: {
            ...prevVoucher,
            gifts: promoRes.data?.gifts || [],
            bonusItems: promoRes.data?.bonusItems || [],
        }
    };
    const updateRes = await basket.updateBasket(updatePayload, basketId);
    if (updateRes.success) {
        Object.assign(cartData, updateRes.data);
    }
    return promoRes;
};

export const createCartAsync = createAsyncThunk<
    any,
    CartPayload,
    { rejectValue: string }
>(
    "cart/createCartAsync",
    async ({ productId, quantity }, thunkAPI) => {
        thunkAPI.dispatch(setLoading(true));

        try {
            const payload = {
                products: [
                    {
                        id: productId,
                        quantity,
                    },
                ],
            };

            const res = await basket.createBasket(payload);
            const cartData = res.data;
            if(res.success){
                const promoRes = await checkPromotion({ basketId: cartData.basketId});
                cartData.products = await attachGiftsToProducts(cartData.products, promoRes?.data);
            }

            saveCartToStorage({
                basketId: cartData.basketId,
                createdAt: new Date().toISOString(),
            });

            thunkAPI.dispatch(setCart(cartData));
            return cartData;
        } catch (error: any) {
            const firstError = error?.errors?.[0]
            if (firstError?.code === ERROR_CODE.OUT_OF_STOCK) {
                return thunkAPI.rejectWithValue("Sản phẩm đã hết hàng");
            }
            if (firstError?.code === ERROR_CODE.PRODUCT_NOT_AVAILABLE) {
                return thunkAPI.rejectWithValue("Sản phẩm hiện không khả dụng hoặc đã ngừng kinh doanh.");
            }
            return thunkAPI.rejectWithValue(error?.response?.data?.message || error?.message || "Tạo giỏ hàng thất bại");
        } finally {
            thunkAPI.dispatch(setLoading(false));
        }
    }
);

export const addItemToCartAsync = createAsyncThunk<
    any,
    CartPayload,
    { state: RootState; rejectValue: string }
>(
    "cart/addItemToCartAsync",
    async ({ productId, quantity }, thunkAPI) => {
        const { dispatch, getState, rejectWithValue } = thunkAPI;
        dispatch(setLoading(true));

        try {
            const state = getState();
            const basketId = state.cart.basketId;
            const prevProducts = state.cart.data.products || [];

            if (!basketId) {
                return rejectWithValue("Không tìm thấy giỏ hàng");
            }

            const nextProducts = buildNextProductsForAdd(
                prevProducts,
                productId,
                quantity
            );

            const res = await basket.updateBasket(
                { products: nextProducts },
                basketId
            );
            const cartData = res.data;
            if(res.success){
                const promoRes = await checkPromotion({ basketId: cartData.basketId});
                cartData.products = await attachGiftsToProducts(cartData.products, promoRes?.data);
            }
            dispatch(setCart(cartData));

            return cartData;
        } catch (error: any) {
            const firstError = error?.errors?.[0]
            if (firstError?.code === ERROR_CODE.OUT_OF_STOCK) {
                return rejectWithValue("Sản phẩm đã hết hàng");
            }
            if (firstError?.code === ERROR_CODE.PRODUCT_NOT_AVAILABLE) {
                return rejectWithValue("Sản phẩm hiện không khả dụng hoặc đã ngừng kinh doanh.");
            }
            return rejectWithValue(error?.response?.data?.message || error?.message || "Thêm sản phẩm vào giỏ hàng thất bại");
        } finally {
            dispatch(setLoading(false));
        }
    }
);

export const addOrUpdateCartAsync = createAsyncThunk<
    any,
    CartPayload,
    { state: RootState; rejectValue: string }
>(
    "cart/addOrUpdateCartAsync",
    async ({ productId, quantity }, thunkAPI) => {
        const { dispatch, getState, rejectWithValue } = thunkAPI;
        dispatch(setLoading(true));
        try {
            const state = getState();
            const basketId = state.cart.basketId;
            const prevProducts = state.cart.data.products || [];
            let res;
            if (!basketId) {
                res = await basket.createBasket({
                    products: [{ id: productId, quantity }],
                });
                const cartData = res.data;
                if(res.success){
                    const prevVoucher = state.cart.data?.voucher || {};
                    const promoRes = await syncPromotionToBasket(cartData.basketId, cartData, prevVoucher);
                    cartData.products = await attachGiftsToProducts(cartData.products, promoRes?.data);
                }
                saveCartToStorage({
                    basketId: cartData.basketId,
                    createdAt: new Date().toISOString(),
                });
                dispatch(setCart(cartData));
                return cartData;
            }
            const nextProducts = buildNextProductsForAdd(
                prevProducts,
                productId,
                quantity
            );
            
            const prevVoucher = state.cart.data?.voucher;
            const payload = prevVoucher 
                ? { products: nextProducts, voucher: prevVoucher } 
                : { products: nextProducts };

            res = await basket.updateBasket(payload, basketId);
            const cartData = res.data;
            if(res.success){
                const prevVoucher = state.cart.data?.voucher || {};
                const promoRes = await syncPromotionToBasket(cartData.basketId, cartData, prevVoucher);
                cartData.products = await attachGiftsToProducts(cartData.products, promoRes?.data);
            }
            dispatch(setCart(cartData));
            return cartData;
        } catch (error: any) {
            const firstError = error?.errors?.[0]
            if (firstError?.code === ERROR_CODE.OUT_OF_STOCK) {
                return rejectWithValue("Sản phẩm đã hết hàng");
            }
            if (firstError?.code === ERROR_CODE.PRODUCT_NOT_AVAILABLE) {
                return rejectWithValue("Sản phẩm hiện không khả dụng hoặc đã ngừng kinh doanh.");
            }
            return rejectWithValue(error?.response?.data?.message || error?.message || "Thêm sản phẩm vào giỏ hàng thất bại");
        } finally {
            dispatch(setLoading(false));
        }
    }
);

export const getBasketAsync = createAsyncThunk<
    any,
    string,
    { state: RootState; rejectValue: string }
>(
    "cart/getBasketAsync",
    async (basketId, thunkAPI) => {
        const { dispatch, getState, rejectWithValue } = thunkAPI;
        dispatch(setLoading(true));

        try {
            const res = await basket.getBasket(basketId);
            const cartData = res.data;
            
            if (res.success) {
                const promoRes = await checkPromotion({ basketId: cartData.basketId });
                cartData.products = await attachGiftsToProducts(cartData.products, promoRes?.data);
            }
            dispatch(setCart(cartData));
            return cartData;
        } catch (error: any) {
            return rejectWithValue(error?.response?.data?.message || error?.message ||"Lấy giỏ hàng thất bại");
        } finally {
            dispatch(setLoading(false));
        }
    }
);

export const getBuyNowBasketAsync = createAsyncThunk<
    any,
    string,
    { rejectValue: string }
>(
    "cart/getBuyNowBasketAsync",
    async (basketId, thunkAPI) => {
        thunkAPI.dispatch(setLoading(true));
        try {
            const promoRes = await checkPromotion({ basketId });
            const res = await basket.getBasket(basketId);
            const cartData = res.data;
            cartData.products = await attachGiftsToProducts(cartData.products, promoRes?.data);
            thunkAPI.dispatch(setBuyNowItem(cartData));
            return cartData;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error?.response?.data?.message || error?.message ||"Lấy giỏ hàng thất bại");
        } finally {
            thunkAPI.dispatch(setLoading(false));
        }
    }
);

export const updateCartItemQuantityAsync = createAsyncThunk<
    any,
    CartPayload,
    { state: RootState; rejectValue: string }
>(
    "cart/updateCartItemQuantityAsync",
    async({ productId, quantity }, thunkAPI) => {
        const { dispatch, getState, rejectWithValue } = thunkAPI;
        dispatch(setLoading(true));

        try {
            const state = getState();
            const basketId = state.cart.basketId;
            const prevProducts = state.cart.data.products || [];

            if(!basketId)
                return rejectWithValue("Không tìm thấy giỏ hàng");

            const nextProducts = buildNextProductsForUpdateQuantity(prevProducts, productId, quantity);
            
            const prevVoucher = state.cart.data?.voucher;
            const payload = prevVoucher 
                ? { products: nextProducts, voucher: prevVoucher } 
                : { products: nextProducts };
            
            const res = await basket.updateBasket(payload, basketId);
            const cartData = res.data;
            if(res.success){
                const prevVoucher = state.cart.data?.voucher || {};
                const promoRes = await syncPromotionToBasket(cartData.basketId, cartData, prevVoucher);
                cartData.products = await attachGiftsToProducts(cartData.products, promoRes?.data);
            }
            dispatch(setCart(cartData));
            return cartData;
        } catch (error) {
            let errorMsg = error?.response?.data?.message || error?.message || "Cập nhật số lượng thất bại";
            const firstError = error?.errors?.[0]
            if (firstError?.code === ERROR_CODE.OUT_OF_STOCK) {
                errorMsg = "Số lượng sản phẩm trong kho không đủ";
            }
            if (firstError?.code === ERROR_CODE.PRODUCT_NOT_AVAILABLE) {
                errorMsg = "Sản phẩm hiện không khả dụng hoặc đã ngừng kinh doanh.";
            }
            showCustomToast({
                message: errorMsg,
                type: "error",
            })
            return rejectWithValue(errorMsg)
        } finally {
            dispatch(setLoading(false));
        }
    }
)

export const removeCartItemAsync = createAsyncThunk<
    any,
    RemoveCartItemPayload,
    { state: RootState; rejectValue: string }
>(
    "cart/removeCartItemAsync",
    async({ productId }, thunkAPI) => {
        const { dispatch, getState, rejectWithValue } = thunkAPI;
        dispatch(setLoading(true));

        try{
            const state = getState();
            const basketId = state.cart.basketId;
            const prevProducts = state.cart.data.products || [];

            if(!basketId) 
                return rejectWithValue("Không tìm thấy giỏ hàng");

            const nextProducts = buildNextProductsForRemove(prevProducts, productId);
            if(nextProducts.length === 0){
                await basket.deleteBasket(basketId);
                RemoveCart();
                dispatch(clearCart());
                return {
                    success: true,
                    deletedBasket: true
                }
            }
            const prevVoucher = state.cart.data?.voucher;
            const payload = prevVoucher 
                ? { products: nextProducts, voucher: prevVoucher } 
                : { products: nextProducts };

            const res = await basket.updateBasket(payload, basketId);
            const cartData = res.data;
            if(res.success){
                const prevVoucher = state.cart.data?.voucher || {};
                const promoRes = await syncPromotionToBasket(cartData.basketId, cartData, prevVoucher);
                cartData.products = await attachGiftsToProducts(cartData.products, promoRes?.data);
            }
            dispatch(setCart(cartData));

            return cartData;
        }catch(e) {
            return rejectWithValue(e?.response?.data?.message || e?.message || "Xoá sản phẩm khỏi giỏ hàng thất bại")
        } finally {
            dispatch(setLoading(false))
        }
    }
)

export const applyDeliveryAsync = createAsyncThunk<
    any,
    DeliveryPayload,
    { state: RootState, rejectValue: string }
>(
    "cart/applyDeliveryAsync",
    async({ address, deliveryId, latitude, longitude  }, thunkAPI) => {
        const { dispatch, getState, rejectWithValue } = thunkAPI;
        dispatch(setLoading(true));
        try {
            const state = getState();
            const basketId = state.cart.basketId;
            let storeId: string | null = null;
            const basketIdBuyNow = state.cart.cartBuyNow?.basketId;
            const checkoutSource = state.cart.checkoutSource;
            const isBuyCart = checkoutSource === 'cart';
            const hasLocation = !!latitude && !!longitude && String(latitude).trim() !== "" && String(longitude).trim() !== "";
            if(!basketId && !basketIdBuyNow)
                return rejectWithValue("Không tìm thấy giỏ hàng")
            if(hasLocation){
                const res = await getStores(String(latitude), String(longitude));
                storeId = res?.data?.items?.[0]?.id ?? null;
                if (!storeId) {
                    return rejectWithValue("Không tìm thấy cửa hàng phù hợp với địa chỉ giao hàng");
                }else{
                    dispatch(setStoreId(storeId));
                    const payload = {
                        basketId: isBuyCart ? basketId : basketIdBuyNow,
                        address,
                        deliveryMethodId: deliveryId,
                        latitude: latitude ?? null,
                        longitude: longitude ?? null,
                        storeId: storeId
                    }
                    await basket.addDelivery(payload);
                    await dispatch(isBuyCart ? getBasketAsync(basketId) : getBuyNowBasketAsync(basketIdBuyNow));
                    return {
                        success: true
                    }
                }
            }else{
                return rejectWithValue("Vui lòng chọn địa chỉ nhận hàng")
            }
        } catch (error) {
            return rejectWithValue(error?.response?.data?.message || error?.message || "Thêm đơn vị vận chuyển thất bại")
        } finally{
            dispatch(setLoading(false))
        }
    }
)

export const applyVoucherAsync = createAsyncThunk<
  any,
  VoucherBasket,
  { state: RootState; rejectValue: string }
>(
    "cart/applyVoucherAsync",
    async ({ voucher }, thunkAPI) => {
        const { dispatch, getState, rejectWithValue } = thunkAPI;
        dispatch(setLoading(true));

        try {
            const state = getState();

            const basketId = state.cart.basketId;
            const basketIdBuyNow = state.cart.cartBuyNow?.basketId;
            const checkoutSource = state.cart.checkoutSource;
            const isCartCheckout = checkoutSource === "cart";

            const phone = state.auth.user?.phone || "";

            const currentData = isCartCheckout ? state.cart.data : state.cart.cartBuyNow;

            const currentProducts = currentData?.products || [];
            const currentVoucher = currentData?.voucher || null;
            const currentBasketId = isCartCheckout ? basketId : basketIdBuyNow;

            if (!currentBasketId) {
                return rejectWithValue("Không tìm thấy giỏ hàng");
            }

            const nextVoucherCode = voucher.trim();
            const prevVoucherCode = currentVoucher?.code?.trim?.() || "";

            const checkPromotionPayload = {
                code: nextVoucherCode,
                basketId: currentBasketId,
                phoneNumber: phone,
            };

        const promoRes = await checkPromotion(checkPromotionPayload);

        const updatePayload = {
            products: currentProducts.map((item: any) => ({
                id: Number(item.id),
                quantity: Number(item.quantity),
            })),
            voucher: {
                code: nextVoucherCode,
                discount: Number(promoRes?.data?.totalDiscount || 0),
            },
        };

        const basketResponse = await basket.updateBasket(
            updatePayload,
            currentBasketId
        );

        const data = basketResponse.data;
        data.products = await attachGiftsToProducts(data.products, promoRes?.data);

        if (isCartCheckout) {
            dispatch(setCart(data));
        } else {
            dispatch(setBuyNowItem(data));
        }

        return {
            ...data,
            replacedVoucher:
            Boolean(prevVoucherCode) &&
            prevVoucherCode.toLowerCase() !== nextVoucherCode.toLowerCase(),
            success: true
        };
        } catch (error: any) {
            const firstError = error?.errors?.[0];
            if (firstError?.code === ERROR_CODE.CODE_UNAVAILABLE) {
                return rejectWithValue("Mã giảm giá không hợp lệ. Vui lòng thử lại.");
            }
            if (firstError?.code === ERROR_CODE.PROMOTION_EXPIRED) {
                return rejectWithValue("Voucher đã hết hạn");
            }
            
            return rejectWithValue(
                firstError?.message ||
                // error?.response?.data?.message ||
                // error?.message ||
                "Áp dụng voucher thất bại"
            );
        } finally {
            dispatch(setLoading(false));
        }
    }
);

export const removeVoucherAsync = createAsyncThunk<
    any,
    void,
    { state: RootState; rejectValue: string }
>(
    "cart/removeVoucherAsync",
    async (_, thunkAPI) => {
        const { dispatch, getState, rejectWithValue } = thunkAPI;
        dispatch(setLoading(true));

        try {
            const state = getState();

            const basketId = state.cart.basketId;
            const basketIdBuyNow = state.cart.cartBuyNow?.basketId;
            const checkoutSource = state.cart.checkoutSource;
            const isCartCheckout = checkoutSource === "cart";

            const currentProducts = isCartCheckout ? state.cart.data?.products || [] : state.cart.cartBuyNow?.products || [];

            const currentBasketId = isCartCheckout ? basketId : basketIdBuyNow;

            if (!currentBasketId) {
                return rejectWithValue("Không tìm thấy giỏ hàng");
            }
            const promoRes = await checkPromotion({
                basketId: currentBasketId,
            });

            const payload = {
                products: currentProducts.map((item: any) => ({
                    id: Number(item.id),
                    quantity: Number(item.quantity),
                })),
                voucher: {
                    code: "",
                    discount: 0,
                    gifts: promoRes?.data?.gifts || [],
                    bonusItems: promoRes?.data?.bonusItems || []
                }
            };

            const basketResponse = await basket.updateBasket(payload, currentBasketId);
            const data = basketResponse.data;
            data.products = await attachGiftsToProducts(data.products, promoRes?.data);

            if (isCartCheckout) {
                dispatch(setCart(data));
            } else {
                dispatch(setBuyNowItem(data));
            }

            return data;
        } catch (error: any) {
            return rejectWithValue(
                error?.response?.data?.message ||
                error?.message ||
                "Xoá voucher thất bại"
            );
        } finally {
            dispatch(setLoading(false));
        }
    }
);

export const checkOutAsync = createAsyncThunk <
    any,
    CheckoutBasket,
    { state: RootState, rejectValue: string }
>(
    "cart/checkOutAsync",
    async({ paymentInfo, customer, baseUrl, address, lat, long }, thunkAPI) => {
        const { dispatch, getState, rejectWithValue } = thunkAPI;
        dispatch(setLoading(true));
        try {
            const state = getState();
            let storeId: string | null = null;
            const { basketId, createdAt, delivery } = state.cart;
            const deliveryBuyNow = state.cart.cartBuyNow?.delivery;
            const basketIdBuyNow = state.cart.cartBuyNow?.basketId;
            const checkoutSource = state.cart.checkoutSource;
            const isBuyCart = checkoutSource === 'cart';
            if(!basketId && !basketIdBuyNow)
                return rejectWithValue("Không tìm thấy giỏ hàng")
            storeId = state.cart.storeId;
            const payload = {
                customer: {
                    phone: customer?.phone,
                    fullname: customer?.fullName,
                    address: address,
                    email: customer?.email
                },
                invoice: {
                    address: customer.companyAddress,
                    companyName: customer.companyName,
                    email: customer.invoiceEmail,
                    taxCode: customer.taxCode
                },
                shippingInfo: {
                    phone: customer?.phone,
                    fullname: customer?.fullName,
                    address,
                    email: customer?.email,
                    createdTime: new Date().toISOString(),
                    expectedDeliveredTime: new Date().toISOString(),
                    amount: delivery?.amount ?? deliveryBuyNow?.amount,
                    deliveryMethodId: delivery?.deliveryMethodId ?? deliveryBuyNow?.deliveryMethodId,
                    feeId: delivery?.feeId ?? deliveryBuyNow?.feeId,
                    latitude: lat,
                    longitude: long,
                },
                payment: {
                    paymentMethod: mapPaymentMethod(paymentInfo.code),
                    paymentProvider: paymentInfo.code.toUpperCase(),
                    redirectUrl: baseUrl,
                    cancelUrl: baseUrl

                },
                note: customer.orderNote,
                orderType: 'Delivery',
                storeId,
                getAccessories: false
            }
            const res = await basket.checkout(payload, isBuyCart ? basketId : basketIdBuyNow);
            const payUrl = res?.data?.payment?.payUrl;

            if (!payUrl) {
                if (isBuyCart) {
                    await dispatch(clearCart());
                    await dispatch(clearBuyNowItem());
                    RemoveCart();
                    RemoveCartByNow();
                } else {
                    await dispatch(clearBuyNowItem());
                    RemoveCartByNow();
                }
            }
            const qrCodeUrl = res?.data?.payment?.qrCodeUrl || null;
            dispatch(setQrCode(qrCodeUrl));
            return {
                success: true,
                orderCode: res?.data?.orderCode,
                payUrl: res?.data?.payment?.payUrl,
                qrCodeUrl,
            }
        } catch (error) {
            const firstError = error?.errors?.[0]
            if (firstError?.code === ERROR_CODE.OUT_OF_STOCK) {
                return rejectWithValue("Sản phẩm đã hết hàng");
            }
            if (firstError?.code === ERROR_CODE.PRODUCT_NOT_AVAILABLE) {
                return rejectWithValue("Sản phẩm hiện không khả dụng hoặc đã ngừng kinh doanh.");
            }
            return rejectWithValue(error?.response?.data?.message || error?.message || error?.errors?.[0]?.code)
        } finally{
            dispatch(setLoading(false))
        }
    }
)


export const paymentAsync = createAsyncThunk<
    any,
    Payment,
    { state: RootState, rejectValue: string }
>(
    "cart/paymentAsync",
    async({ baseUrl, paymentMethod, orderCode }, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;
        try {
            const payload = {
                orderCode,
                paymentMethod: paymentMethod.toUpperCase(),
                paymentProvider: paymentMethod.toUpperCase(),
                redirectUrl: baseUrl,
                cancelUrl: baseUrl
            }
            const res = await basket.payment(payload);
            return res.data;
        } catch (error) {
            return rejectWithValue(error?.response?.data?.message || error?.message || "Lỗi Payment")
        } 
    }
)

export const cartByBuyNowAsync = createAsyncThunk<
    any, 
    CartByBuyNowPayload, 
    { state: RootState, rejectValue: string }
>(
    "cart/cartByBuyNowAsync",
    async({productId,  quantity, data  }, thunkAPI) => {
        const { dispatch, rejectWithValue } = thunkAPI;
        try {
            let res: any;
            res = await basket.createBasket({
                products: [{ id: productId, quantity }],
            });
            const cartData = res.data;
            if(res.success){
                const promoRes = await syncPromotionToBasket(cartData.basketId, cartData);
                cartData.products = await attachGiftsToProducts(cartData.products, promoRes?.data);
            }
                
            saveCartToSessionStorage({
                basketId: cartData.basketId,
                createdAt: new Date().toISOString(),
            });
            dispatch(setBuyNowItem(cartData))
        } catch (error) {
            const firstError = error?.errors?.[0]
            if (firstError?.code === ERROR_CODE.OUT_OF_STOCK) {
                return rejectWithValue("Sản phẩm đã hết hàng");
            }            
            if (firstError?.code === ERROR_CODE.PRODUCT_NOT_AVAILABLE) {
                return rejectWithValue("Sản phẩm hiện không khả dụng hoặc đã ngừng kinh doanh.");
            }
            return rejectWithValue(error?.response?.data?.message || error?.message || "Mua nhanh thất bại")
        } 
    }
)




