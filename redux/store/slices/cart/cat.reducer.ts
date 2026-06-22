import { BonusItems, BuyNowData, CartState, GiftProduct, StoreInfo } from "@/interface/cart";
import { createSlice } from "@reduxjs/toolkit";

const initialBuyNowState: BuyNowData = {
  basketId: "",
  products: [],
  bonusProducts: [],
  voucher: null,
  delivery: null,
  totalPrice: 0,
  totalDiscount: 0,
  finalPrice: 0,
  orderType: "Delivery",
};

const initialState: CartState = {
  basketId: "",
  totalDiscount: 0,
  totalPrice: 0,
  finalPrice: 0,
  delivery: null,
  createdAt: "",
  storeId: null,
  data: {
    products: [],
    bonusProducts: [],
    voucher: null,
    delivery: null,
    orderType: "Delivery",
  },
  cartBuyNow: { ...initialBuyNowState },
  checkoutSource: 'cart',    
  loading: false,
  error: null,
  message: null,
  qrCode: null,
  storeInfo: null,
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
            state.finalPrice = payload.finalPrice;
            state.delivery = payload.delivery;

            const products = payload.products || [];
            const gifts = payload.voucher?.gifts || [];
            const bonusItems = payload.voucher?.bonusItems || [];

            state.data.products = products.map((product: any) => {
                const matchedBonusItems = bonusItems.filter((bonus: BonusItems) => Number(bonus.triggerProductId) === product.id);
                const enrichedBonusItems = matchedBonusItems.map((bonus: BonusItems) => {
                    let giftImage = bonus.image;
                    if (giftImage && !giftImage.startsWith("http") && !giftImage.startsWith("/")) {
                        const baseUrl = process.env.NEXT_PUBLIC_FILE_URL;
                        giftImage = baseUrl ? `${baseUrl}/${giftImage}` : giftImage;
                    }
                    return {
                        ...bonus,
                        image: giftImage
                    };
                });

                return {
                    ...product,
                    gifts: gifts.filter((gift: GiftProduct) => Number(gift.triggerProductId) === product.id),
                    bonusItems: enrichedBonusItems
                };
            });

            state.data.bonusProducts = payload.bonusProducts || [];
            state.data.voucher = payload.voucher || null;
            state.data.delivery = payload.delivery || null;
            state.data.orderType = payload.orderType || "Delivery";
            state.checkoutSource = 'cart';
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
        clearCart: (state) => {
            state.basketId = "";
            state.totalDiscount = 0;
            state.totalPrice = 0;
            state.createdAt = "";
            state.data.products = [];
            state.data.bonusProducts = [];
            state.data.voucher = null;
            state.data.delivery = null;
            state.data.orderType = "Delivery";
            state.error = null;
            state.message = null;
            state.delivery = null;
            state.finalPrice = 0;
            state.checkoutSource = 'cart';
            state.qrCode = null;
            state.storeId = null;
            state.storeInfo = null;
        },
        setQrCode: (state, action) => {
            state.qrCode = action.payload;
        },
        setBuyNowItem: (state, action) => {
            const payload = action.payload;
            if (!state.cartBuyNow) {
                state.cartBuyNow = { ...initialBuyNowState };
            }
            state.cartBuyNow.basketId = payload.basketId;

            const products = payload.products || [];
            const gifts = payload.voucher?.gifts || [];
            const bonusItems = payload.voucher?.bonusItems || [];

            state.cartBuyNow.products = products.map((product: any) => {
                const matchedBonusItems = bonusItems.filter((bonus: BonusItems) => Number(bonus.triggerProductId) === product.id);
                const enrichedBonusItems = matchedBonusItems.map((bonus: BonusItems) => {
                    let giftImage = bonus.image;
                    if (giftImage && !giftImage.startsWith("http") && !giftImage.startsWith("/")) {
                        const baseUrl = process.env.NEXT_PUBLIC_FILE_URL || "";
                        giftImage = baseUrl ? `${baseUrl}/${giftImage}` : giftImage;
                    }
                    return {
                        ...bonus,
                        image: giftImage
                    };
                });

                return {
                    ...product,
                    gifts: gifts.filter((gift: GiftProduct) => Number(gift.triggerProductId) === product.id),
                    bonusItems: enrichedBonusItems
                };
            });

            state.cartBuyNow.bonusProducts = payload.bonusProducts || [];
            state.cartBuyNow.voucher = payload.voucher || null;
            state.cartBuyNow.delivery = payload.delivery || null;
            state.cartBuyNow.totalPrice = payload.totalPrice || 0;
            state.cartBuyNow.totalDiscount = payload.totalDiscount || 0;
            state.cartBuyNow.finalPrice = payload.finalPrice || 0;
            state.cartBuyNow.orderType = payload.orderType || "Delivery";
            state.checkoutSource = 'buy_now';
        },
        clearBuyNowItem: (state) => {
            state.cartBuyNow = { ...initialBuyNowState },
            state.checkoutSource = 'cart';
            state.storeId = null;
            state.storeInfo = null;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload
        },
        setMessage: (state, action) => {
            state.message = action.payload
        },
        setStoreId: (state, action) => {
            state.storeId = action.payload;
        },
        setStoreInfo: (state, action: { payload: StoreInfo | null }) => {
            state.storeInfo = action.payload;
        }
    }
})

const { reducer, actions } = cartSlice;
export const {
    setLoading,
    setMessage,
    setError,
    setCart,
    updateQuantityCart,
    clearCart,
    setBuyNowItem,
    clearBuyNowItem,
    setQrCode,
    setStoreId,
    setStoreInfo
} = actions;

export default reducer;