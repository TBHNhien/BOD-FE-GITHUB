import basket from "@/actions/basket";
import { getStores } from "@/actions/common";
import { checkPromotion } from "@/actions/promotion";
import { showCustomToast } from "@/components/toast/CustomToast";
import { ERROR_CODE } from "@/constants/error";
import { PAYMENT_METHOD_CODES } from "@/constants/appInfo";
import { BonusItems, CartProduct, CustomerCheckout, GiftProduct, PaymentMethodItem, Voucher } from "@/interface/cart";
import { RemoveCart, saveCartToSessionStorage, saveCartToStorage } from "@/lib/helper";
import { getCartGiftSelectionId } from "@/views/CartPage/cartItem.helper";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../../store";
import { clearCart, setBuyNowItem, setCart, setLoading, setQrCode, setStoreId, setStoreInfo } from "./cat.reducer";

const inFlightBasketRequests = new Set<string>();
const inFlightBuyNowBasketRequests = new Set<string>();

interface CartPayload {
    productId: number;
    quantity: number
    addedFromPromotionPageId?: number | null;
}

interface CartByBuyNowPayload {
    productId: number;
    quantity: number;
    data: any;
    addedFromPromotionPageId?: number | null;
}

interface RemoveCartItemPayload {
    productId: number
}

interface RemovePromotionFromCartPayload {
    productIds: number[]
}

interface BasketItemPayload {
  id: number;
  quantity: number;
  addedFromPromotionPageId?: number | null;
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
        quantity: item.quantity,
        addedFromPromotionPageId: item.addedFromPromotionPageId || null
    }))
}

/**
 * 
 * @param prevProd 
 * @param productId 
 * @param quantity 
 * @returns 
 * border
 */
export const buildNextProductsForAdd = (
    prevProd: any[] = [],
    productId: number,
    quantity: number,
    addedFromPromotionPageId?: number | null
): BasketItemPayload[] => {
    const normalized = toBasketPayloadItems(prevProd);
    const existed = normalized.find((item) => item.id === productId);
    if(existed){
        return normalized.map((item) => item.id === productId ? { ...item, quantity: item.quantity + quantity } : item)
    }

    return [...normalized, { id: productId, quantity, addedFromPromotionPageId: addedFromPromotionPageId || null }]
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
        quantity: Number(item.quantity),
        addedFromPromotionPageId: item.addedFromPromotionPageId || null
    })).filter((item) => item.id !== targetId);
};

const buildProductQuantityMap = (products: Array<{ id: number; quantity: number }> = []) => {
    return products.reduce<Record<number, number>>((acc, item) => {
        acc[Number(item.id)] = Number(item.quantity || 0);
        return acc;
    }, {});
};

const getAdjustedGiftQuantity = (currentQuantity: number, prevProductQuantity: number, nextProductQuantity: number) => {
    if (prevProductQuantity <= 0) {
        return currentQuantity;
    }

    const quantityPerProduct = currentQuantity / prevProductQuantity;
    return Math.max(0, Math.round(quantityPerProduct * nextProductQuantity));
};

const buildVoucherPayloadWithUpdatedGiftQuantities = (currentVoucher: Voucher | null, prevProducts: any[] = [], nextProducts: Array<{ id: number; quantity: number }>) => {
    if (!currentVoucher) {
        return null;
    }

    const prevProductQuantityMap = buildProductQuantityMap(
        prevProducts.map((item) => ({
            id: Number(item.id),
            quantity: Number(item.quantity || 0),
        }))
    );

    const nextProductQuantityMap = buildProductQuantityMap(nextProducts);

    return {
        ...currentVoucher,
        gifts: (currentVoucher.gifts || []).map((gift: GiftProduct) => {
            const triggerProductId = Number(gift.triggerProductId || 0);
            const prevProductQuantity = prevProductQuantityMap[triggerProductId];
            const nextProductQuantity = nextProductQuantityMap[triggerProductId];

            if (triggerProductId && prevProductQuantity !== undefined && nextProductQuantity !== undefined) {
                return {
                    ...gift,
                    quantity: getAdjustedGiftQuantity(
                        Number(gift.quantity || 0),
                        prevProductQuantity,
                        nextProductQuantity
                    ),
                };
            }

            return gift;
        }),
        bonusItems: (currentVoucher.bonusItems || []).map((bonus: BonusItems) => {
            const triggerProductId = Number(bonus.triggerProductId || bonus.productId || 0);
            const prevProductQuantity = prevProductQuantityMap[triggerProductId];
            const nextProductQuantity = nextProductQuantityMap[triggerProductId];

            if (triggerProductId && prevProductQuantity !== undefined && nextProductQuantity !== undefined) {
                return {
                    ...bonus,
                    quantity: getAdjustedGiftQuantity(
                        Number(bonus.quantity || 0),
                        prevProductQuantity,
                        nextProductQuantity
                    ),
                };
            }

            return bonus;
        }),
    };
};

const buildVoucherPayloadWithoutTriggeredProducts = (currentVoucher: Voucher | null, productIds: number[] = []) => {
    if (!currentVoucher) {
        return null;
    }

    const targetProductIds = productIds.map(Number);

    return {
        ...currentVoucher,
        gifts: (currentVoucher.gifts || []).filter((gift: GiftProduct) => {
            return !targetProductIds.includes(Number(gift.triggerProductId || 0));
        }),
        bonusItems: (currentVoucher.bonusItems || []).filter((bonus: BonusItems) => {
            return !targetProductIds.includes(Number(bonus.triggerProductId || bonus.productId || 0));
        }),
    };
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
        case PAYMENT_METHOD_CODES.COD:
            return PaymentMethodEnumFE.COD;
        case PAYMENT_METHOD_CODES.ATM:
            return PaymentMethodEnumFE.ATM;
        case PAYMENT_METHOD_CODES.MOMO:
            return PaymentMethodEnumFE.MOMO;
        case PAYMENT_METHOD_CODES.ZALO_PAY:
            return PaymentMethodEnumFE.ZALOPAY;
        case "credit_card":
        case PAYMENT_METHOD_CODES.CREDIT_CARD:
            return PaymentMethodEnumFE.CREDIT_CARD;
        case PAYMENT_METHOD_CODES.AIRPAY:
            return PaymentMethodEnumFE.AIRPAY;
        case PAYMENT_METHOD_CODES.MOCA:
            return PaymentMethodEnumFE.MOCA;
        case PAYMENT_METHOD_CODES.SHOPEE_PAY:
            return PaymentMethodEnumFE.SHOPEEPAY;
        case PAYMENT_METHOD_CODES.BANK_TRANSFER:
            return PaymentMethodEnumFE.BANKTRANSFER
        default:
            throw new Error("Unsupported payment method");
    }
};

export const createCartAsync = createAsyncThunk<
    any,
    CartPayload,
    { rejectValue: string }
>(
    "cart/createCartAsync",
    async ({ productId, quantity, addedFromPromotionPageId }, thunkAPI) => {
        thunkAPI.dispatch(setLoading(true));

        try {
            const payload = {
                products: [
                    {
                        id: productId,
                        quantity,
                        addedFromPromotionPageId: addedFromPromotionPageId || null,
                    },
                ],
            };

            const res = await basket.createBasket(payload);
            const cartData = res.data;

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
                const message = "Sản phẩm " + error?.message + " hiện không khả dụng hoặc đã ngừng kinh doanh."
                return thunkAPI.rejectWithValue(message);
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
    async ({ productId, quantity, addedFromPromotionPageId }, thunkAPI) => {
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
                quantity,
                addedFromPromotionPageId
            );

            const res = await basket.updateBasket(
                { products: nextProducts },
                basketId
            );
            const cartData = res.data;
            dispatch(setCart(cartData));

            return cartData;
        } catch (error: any) {
            const firstError = error?.errors?.[0]
            if (firstError?.code === ERROR_CODE.OUT_OF_STOCK) {
                return rejectWithValue("Sản phẩm đã hết hàng");
            }
            if (firstError?.code === ERROR_CODE.PRODUCT_NOT_AVAILABLE) {
                const message = "Sản phẩm " + error?.message + " hiện không khả dụng hoặc đã ngừng kinh doanh."
                return rejectWithValue(message);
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
    async ({ productId, quantity, addedFromPromotionPageId }, thunkAPI) => {
        const { dispatch, getState, rejectWithValue } = thunkAPI;
        dispatch(setLoading(true));
        try {
            const state = getState();
            const basketId = state.cart.basketId;
            const prevProducts = state.cart.data.products || [];
            let res;
            if (!basketId) {
                res = await basket.createBasket({
                    products: [{ id: productId, quantity, addedFromPromotionPageId: addedFromPromotionPageId || null }],
                });
                const cartData = res.data;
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
                quantity,
                addedFromPromotionPageId
            );
            const prevVoucher = state.cart.data?.voucher || null;
            const updatePayload = prevVoucher 
                ? { products: nextProducts, voucher: prevVoucher } 
                : { products: nextProducts };

            res = await basket.updateBasket(updatePayload, basketId);
            const cartData = res.data;
            dispatch(setCart(cartData));
            return cartData;
        } catch (error: any) {
            const firstError = error?.errors?.[0]
            if (firstError?.code === ERROR_CODE.OUT_OF_STOCK) {
                return rejectWithValue("Sản phẩm đã hết hàng");
            }
            if (firstError?.code === ERROR_CODE.PRODUCT_NOT_AVAILABLE) {
                const message = "Sản phẩm " + error?.message + " hiện không khả dụng hoặc đã ngừng kinh doanh."
                return rejectWithValue(message);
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
        inFlightBasketRequests.add(basketId);

        try {
            const res = await basket.getBasket(basketId);
            const cartData = res.data;
            
            dispatch(setCart(cartData));
            return cartData;
        } catch (error: any) {
            return rejectWithValue(error?.response?.data?.message || error?.message ||"Lấy giỏ hàng thất bại");
        } finally {
            inFlightBasketRequests.delete(basketId);
            dispatch(setLoading(false));
        }
    },
    {
        condition: (basketId) => {
            return !inFlightBasketRequests.has(basketId);
        },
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
        inFlightBuyNowBasketRequests.add(basketId);
        try {
            const res = await basket.getBasket(basketId);
            const cartData = res.data;
            thunkAPI.dispatch(setBuyNowItem(cartData));
            return cartData;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error?.response?.data?.message || error?.message ||"Lấy giỏ hàng thất bại");
        } finally {
            inFlightBuyNowBasketRequests.delete(basketId);
            thunkAPI.dispatch(setLoading(false));
        }
    },
    {
        condition: (basketId) => {
            return !inFlightBuyNowBasketRequests.has(basketId);
        },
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
            const prevVoucher = state.cart.data?.voucher || null;
            const nextVoucher = buildVoucherPayloadWithUpdatedGiftQuantities(prevVoucher, prevProducts, nextProducts);
            const updatePayload = prevVoucher ? { products: nextProducts, voucher: nextVoucher } : { products: nextProducts };
            const res = await basket.updateBasket(updatePayload, basketId);
            const cartData = res.data;
            dispatch(setCart(cartData));
            return cartData;
        } catch (error) {
            let errorMsg = error?.response?.data?.message || error?.message || "Cập nhật số lượng thất bại";
            const firstError = error?.errors?.[0]
            if (firstError?.code === ERROR_CODE.OUT_OF_STOCK) {
                errorMsg = "Số lượng sản phẩm trong kho không đủ";
            }
            if (firstError?.code === ERROR_CODE.PRODUCT_NOT_AVAILABLE) {
                errorMsg = "Sản phẩm " + error?.message + " hiện không khả dụng hoặc đã ngừng kinh doanh.";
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
            const prevVoucher = state.cart.data?.voucher || null;
            const updatePayload = prevVoucher 
                ? { products: nextProducts, voucher: prevVoucher } 
                : { products: nextProducts };

            const res = await basket.updateBasket(updatePayload, basketId);
            const cartData = res.data;
            dispatch(setCart(cartData));

            return cartData;
        }catch(e) {
            return rejectWithValue(e?.response?.data?.message || e?.message || "Xoá sản phẩm khỏi giỏ hàng thất bại")
        } finally {
            dispatch(setLoading(false))
        }
    }
)

export const removePromotionFromCartAsync = createAsyncThunk<
    any,
    RemovePromotionFromCartPayload,
    { state: RootState; rejectValue: string }
>(
    "cart/removePromotionFromCartAsync",
    async({ productIds }, thunkAPI) => {
        const { dispatch, getState, rejectWithValue } = thunkAPI;
        dispatch(setLoading(true));
        console.log("oke chay qua day roi")
        try {
            const state = getState();
            const basketId = state.cart.basketId;
            const prevProducts = state.cart.data.products || [];
            const prevVoucher = state.cart.data?.voucher || null;

            if (!basketId) {
                return rejectWithValue("Không tìm thấy giỏ hàng");
            }

            const targetProductIds = productIds.map(Number);
            const nextProducts = prevProducts.map((item: any) => ({
                    id: Number(item.id),
                    quantity: Number(item.quantity),
                    addedFromPromotionPageId: item.addedFromPromotionPageId || null,
                })).filter((item) => !targetProductIds.includes(item.id));

            if (nextProducts.length === 0) {
                await basket.deleteBasket(basketId);
                RemoveCart();
                dispatch(clearCart());
                return {
                    success: true,
                    deletedBasket: true
                };
            }

            const nextVoucher = buildVoucherPayloadWithoutTriggeredProducts(prevVoucher, targetProductIds);

            const updatePayload = prevVoucher ? { products: nextProducts, voucher: nextVoucher } : { products: nextProducts };

            const res = await basket.updateBasket(updatePayload, basketId);
            const cartData = res.data;
            dispatch(setCart(cartData));
            return cartData;
        } catch (error: any) {
            return rejectWithValue(
                error?.response?.data?.message ||
                error?.message ||
                "Xoá combo khỏi giỏ hàng thất bại"
            );
        } finally {
            dispatch(setLoading(false));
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
                const openTime = res?.data?.items?.[0]?.openTime ?? null;
                const closeTime = res?.data?.items?.[0]?.closeTime ?? null;
                const storeName = res?.data?.items?.[0]?.name ?? '';

                if (!storeId) {
                    return rejectWithValue("Không tìm thấy cửa hàng phù hợp với địa chỉ giao hàng");
                }else{
                    dispatch(setStoreId(storeId));
                    dispatch(setStoreInfo({
                        storeName,
                        openTime,
                        closeTime,
                    }));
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
                        success: true,
                        openTime,
                        closeTime,
                        storeName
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
        const res = await checkPromotion(checkPromotionPayload);

        const updatePayload = {
            products: currentProducts.map((item: any) => ({
                id: Number(item.id),
                quantity: Number(item.quantity),
                addedFromPromotionPageId: item.addedFromPromotionPageId || null,
            })),
            voucher: {
                code: nextVoucherCode,
                discount: Number(res?.data?.totalDiscount || 0),
                gifts: currentVoucher?.gifts || [],
                bonusItems: currentVoucher?.bonusItems || [],
            },
        };

        const basketResponse = await basket.updateBasket(
            updatePayload,
            currentBasketId
        );

        const data = basketResponse.data;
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
            if (firstError?.code === ERROR_CODE.VOUCHER_PER_CUSTOMER_LIMIT_EXCEEDED) {
                return rejectWithValue("Bạn đã đạt giới hạn số lần sử dụng mã giảm giá này.");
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
            const currentVoucher = isCartCheckout ? state.cart.data?.voucher || null : state.cart.cartBuyNow?.voucher || null;

            const currentBasketId = isCartCheckout ? basketId : basketIdBuyNow;

            if (!currentBasketId) {
                return rejectWithValue("Không tìm thấy giỏ hàng");
            }

            const payload = {
                products: currentProducts.map((item: any) => ({
                    id: Number(item.id),
                    quantity: Number(item.quantity),
                    addedFromPromotionPageId: item.addedFromPromotionPageId || null,
                })),
                voucher: {
                    code: "",
                    discount: 0,
                    gifts: currentVoucher?.gifts || [],
                    bonusItems: currentVoucher?.bonusItems || []
                }
            };

            const basketResponse = await basket.updateBasket(payload, currentBasketId);
            const data = basketResponse.data;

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
            const user = state.auth.user;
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
                    phone: user?.phone || customer.phone,
                    fullname: user?.fullName || customer.fullName,
                    address: address,
                    email: user?.email || customer.email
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
                    expectedDeliveredTime: customer?.expectedDeliveredTime || null,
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
                const message = "Sản phẩm " + error?.message + " hiện không khả dụng hoặc đã ngừng kinh doanh."
                return rejectWithValue(message);
            }
            if (firstError?.code === ERROR_CODE.EXPECTED_DELIVERY_TIME_PAST) {
                return rejectWithValue("Thời gian giao hàng dự kiến phải ở tương lai.");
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
    async({productId,  quantity, data, addedFromPromotionPageId  }, thunkAPI) => {
        const { dispatch, rejectWithValue } = thunkAPI;
        try {
            let res: any;
            res = await basket.createBasket({
                products: [{ id: productId, quantity, addedFromPromotionPageId: addedFromPromotionPageId || null }],
            });
            const cartData = res.data;
                
            saveCartToSessionStorage({
                basketId: cartData.basketId,
                createdAt: new Date().toISOString(),
            });
            dispatch(setBuyNowItem(cartData))
            return cartData;
        } catch (error) {
            const firstError = error?.errors?.[0]
            if (firstError?.code === ERROR_CODE.OUT_OF_STOCK) {
                return rejectWithValue("Sản phẩm đã hết hàng");
            }            
            if (firstError?.code === ERROR_CODE.PRODUCT_NOT_AVAILABLE) {
                const message = "Sản phẩm " + error?.message + " hiện không khả dụng hoặc đã ngừng kinh doanh."
                return rejectWithValue(message);
            }
            return rejectWithValue(error?.response?.data?.message || error?.message || "Mua nhanh thất bại")
        } 
    }
)

export const updateGiftSelectionAsync = createAsyncThunk<
    any,
    { productId: number, selectedGiftIds: number[] },
    { state: RootState, rejectValue: string }
>(
    "cart/updateGiftSelectionAsync",
    async({ productId, selectedGiftIds }, thunkAPI) => {
        const { dispatch, getState, rejectWithValue } = thunkAPI;
        dispatch(setLoading(true));
        try {
            const state = getState();

            const basketId = state.cart.basketId;
            const basketIdBuyNow = state.cart.cartBuyNow?.basketId;
            const checkoutSource = state.cart.checkoutSource;
            const isCartCheckout = checkoutSource === "cart";

            const currentData = isCartCheckout ? state.cart.data : state.cart.cartBuyNow;

            const currentProducts = currentData?.products || [];
            const currentVoucher = currentData?.voucher || null;
            const currentBasketId = isCartCheckout ? basketId : basketIdBuyNow;

            if (!currentBasketId) {
                return rejectWithValue("Không tìm thấy giỏ hàng");
            }

            const selectedGiftIdSet = new Set(selectedGiftIds.map(Number));
            const productGifts = currentProducts.flatMap((item: CartProduct) => item.gifts || []);
            const productBonusItems = currentProducts.flatMap((item: CartProduct) => item.bonusItems || []);

            const mappedGiftPayload = productGifts.map((gift: GiftProduct) => {
                const giftParentId = Number(gift.triggerProductId || 0);
                const isTargetProduct = giftParentId === Number(productId);
                const isSelected = isTargetProduct ? selectedGiftIdSet.has(getCartGiftSelectionId(gift)) : !!gift.selected;

                return {
                    id: gift.id,
                    giftId: gift.giftId || gift.id,
                    productId: gift.productId,
                    triggerProductId: giftParentId,
                    value: Number(gift.value || 0),
                    name: gift.name || "",
                    description: gift.description || "",
                    image: gift.image || "",
                    quantity: Number(gift.quantity || 1),
                    selectAll: gift.selectAll,
                    isValid: gift.isValid,
                    selected: isSelected,
                };
            });
            const mappedBonusItemsPayload = productBonusItems.map((bonus: BonusItems) => {
                const bonusParentId = Number(bonus.triggerProductId || bonus.productId || 0);
                const isTargetProduct = bonusParentId === Number(productId);
                const isSelected = isTargetProduct ? selectedGiftIdSet.has(getCartGiftSelectionId(bonus)) : bonus.selected !== undefined ? !!bonus.selected : true;

                return {
                    productId: bonus.productId,
                    triggerProductId: bonusParentId,
                    slug: bonus.slug || "",
                    quantity: Number(bonus.quantity || 1),
                    selectAll: bonus.selectAll,
                    selected: isSelected,
                    id: bonus.id || bonus.productId,
                    name: bonus.name || "",
                    description: bonus.description || "",
                    image: bonus.image || "",
                    value: Number(bonus.value || 0),
                    isValid: bonus.isValid
                };
            });

            const updatePayload = {
                products: currentProducts.map((item: any) => ({
                    id: Number(item.id),
                    quantity: Number(item.quantity),
                    addedFromPromotionPageId: item.addedFromPromotionPageId || null,
                })),
                voucher: {
                    code: currentVoucher?.code || "",
                    discount: Number(currentVoucher?.discount || 0),
                    gifts: mappedGiftPayload,
                    bonusItems: mappedBonusItemsPayload,
                },
            };

            const basketResponse = await basket.updateBasket(
                updatePayload,
                currentBasketId
            );
            const data = basketResponse.data;
            if (isCartCheckout) {
                dispatch(setCart(data));
            } else {
                dispatch(setBuyNowItem(data));
            }

            return data;
        } catch (error: any) {
            return rejectWithValue(error?.response?.data?.message || error?.message || "Cập nhật quà tặng thất bại");
        } finally {
            dispatch(setLoading(false));
        }
    }
);
