import { CartState } from "@/interface/cart";
import { createSlice } from "@reduxjs/toolkit";

const initialState: CartState = {
  basketId: "",
  totalDiscount: 0,
  totalPrice: 0,
  createdAt: "",
  data: {
    products: [],
    bonusProducts: [],
    voucher: null,
    delivery: null,
    orderType: "Delivery",
  },
  loading: false,
  error: null,
  message: null
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        setCart: (state, action) => {
            const payload = action.payload;
            state.basketId = payload.basketId;
            state.totalPrice = payload.totalPrice;
            state.totalDiscount = payload.totalDiscount;
            state.data.products = payload.products || [];
            state.data.bonusProducts = payload.bonusProducts || [];
            state.data.voucher = payload.voucher || null;
            state.data.delivery = payload.delivery || null;
            state.data.orderType = payload.orderType || "Delivery";
        },
        updateQuantityCart: (state, action) => {
            const { productId, quantity } = action.payload;
            const product = state.data.products.find(p => p.id === productId);
            let totalPrice = 0;
            let totalDiscount = 0;
            if(product) {
                product.quantity = quantity;
                product.totalPrice = product.price * quantity;
                state.data.products.forEach(p => {
                    totalPrice += p.totalPrice;

                    if(p.discount){
                        totalDiscount += p.discount * p.quantity;
                    }
                });
                state.totalPrice = totalPrice;
                state.totalDiscount = totalDiscount;
            }
        },
        // removeItemLocal: (state, action) => {
        //     const id = action.payload;
        //     state.data.products = state.data.products.filter(p => p.id !== id);
        //     let totalPrice = 0;
        //     let totalDiscount = 0;
        //     state.data.products.forEach(p => {
        //         totalPrice += p.totalPrice;

        //         if (p.discount) {
        //         totalDiscount += p.discount * p.quantity;
        //         }
        //     });
        //     state.totalPrice = totalPrice;
        //     state.totalDiscount = totalDiscount;
        // },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload
        },
        setMessage: (state, action) => {
            state.message = action.payload
        }
    }
})

const { reducer, actions } = cartSlice;
export const {
    setLoading,
    setMessage,
    setError,
    setCart,
    updateQuantityCart
} = actions;

export default reducer;