import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AddressItem } from "@/views/Account/components/DeliveryAddress/types";

interface AddressState {
    addressList: AddressItem[];
    loading: boolean;
    error: any;
}

const initialState: AddressState = {
    addressList: [],
    loading: false,
    error: null,
};

export const addressSlice = createSlice({
    name: "address",
    initialState,
    reducers: {
        setLoading: (state) => {
            state.loading = true;
            state.error = null;
        },
        setAddressList: (state, action) => {
            state.addressList = action.payload;
            state.loading = false;
            state.error = null;
        },
        setError: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { setLoading, setAddressList, setError } = addressSlice.actions;
export default addressSlice.reducer;
