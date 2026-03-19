import basket from "@/actions/basket";
import { RemoveCart, saveCartToStorage } from "@/lib/helper";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { clearCart, setCart, setLoading, updateQuantityCart } from "./cat.reducer";
import { RootState } from "../../store";

interface CartPayload {
    productId: number;
    quantity: number;
}
interface RemoveCartItemPayload {
    productId: number
}

interface BasketItemPayload {
  id: number;
  quantity: number;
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

            saveCartToStorage({
                basketId: cartData.basketId,
                createdAt: new Date().toISOString(),
            });

            thunkAPI.dispatch(setCart(cartData));
            return cartData;
        } catch (error: any) {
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
            dispatch(setCart(cartData));

            return cartData;
        } catch (error: any) {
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
            res = await basket.updateBasket({ products: nextProducts }, basketId);
            const cartData = res.data;
            dispatch(setCart(cartData));
            return cartData;
        } catch (error: any) {
            return rejectWithValue(error?.response?.data?.message || error?.message || "Thêm sản phẩm vào giỏ hàng thất bại");
        } finally {
            dispatch(setLoading(false));
        }
    }
);

export const getBasketAsync = createAsyncThunk<
    any,
    string,
    { rejectValue: string }
>(
    "cart/getBasketAsync",
    async (basketId, thunkAPI) => {
        thunkAPI.dispatch(setLoading(true));

        try {
            const res = await basket.getBasket(basketId);
            const cartData = res.data;

            thunkAPI.dispatch(setCart(cartData));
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

            const res = await basket.updateBasket({ products: nextProducts}, basketId);
            const cartData = res.data;
            dispatch(setCart(cartData));
            return cartData;
        } catch (error) {
            return rejectWithValue(error?.response?.data?.message || error?.message ||  "Cập nhật số lượng thất bại")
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
            const res = await basket.updateBasket({ products: nextProducts }, basketId);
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
