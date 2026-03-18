import basket from "@/actions/basket";
import { saveCartToStorage } from "@/lib/helper";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { setCart, setLoading, updateQuantityCart } from "./cat.reducer";
import { RootState } from "../../store";

interface CartPayload {
    productId: number;
    quantity: number;
}

export const addToCartAsync = createAsyncThunk<
    any,
    CartPayload,
    { rejectValue: string }
>(
    "cart/addToCartAsync",
    async({productId, quantity}, thunkAPI) => {
        thunkAPI.dispatch(setLoading(true));
        try {
            const payload = {
                products: [
                    {
                        id: productId,
                        quantity
                    }
                ]
            }
            const res = await basket.createBasket(payload);
            const cartData = res.data;
            const createdAt = new Date().toISOString();
            saveCartToStorage({
                basketId: cartData.basketId,
                createdAt
            });
            thunkAPI.dispatch(setCart(cartData));
            return true;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message)
        } finally {
            thunkAPI.dispatch(setLoading(false));
        }
    }
)

export const getBasket = createAsyncThunk<any, string, { rejectValue: string }>(
  'cart/getToCartAsync',
    async (basketId, thunkAPI) => {
        try {
            const res = await basket.getBasket(basketId);
            const cartData = res.data;
            thunkAPI.dispatch(setCart(cartData));
            return true;
        } catch (error) {
            return thunkAPI.rejectWithValue('Failed');
        }
    }
)

export const updateQuantity = createAsyncThunk<
  void,
  CartPayload,
  { state: RootState; rejectValue: string }
>(
  "cart/updateQuantity",
  async ({ productId, quantity }, thunkAPI) => {
    console.log({ productId, quantity })
    const { dispatch, getState, rejectWithValue } = thunkAPI;
    const prevItem = getState().cart.data.products.find(p => p.id === productId);
    try {
      dispatch(updateQuantityCart({ productId, quantity }));

      // await basket.updateItem({ id, quantity })

    } catch (error) {
      if (prevItem) {
        dispatch(updateQuantityCart({
          productId,
          quantity: prevItem.quantity
        }));
      }
      return rejectWithValue("Update quantity failed");
    }
  }
);