import { AddressTamp, AffiliateInfo, User } from "@/interface/auth";
import { removeTokenAuth, setTokenAuth } from "@/lib/helper";
import { createSlice } from "@reduxjs/toolkit";


interface AuthState {
    user: User;
    affiliate: AffiliateInfo | null;
    guestAddress: AddressTamp,
    status: boolean;
    errors: any;
    loading: boolean;
    isAffiliateModalClosed: boolean;
}

export const initialState: AuthState = {
    user: null,
    affiliate: null,
    guestAddress: {
        address: '',
        fullAddress: '',
        province: '',
        ward: '',
        lat: '',
        long: '',
    },
    errors: null,
    loading: false,
    status: false,
    isAffiliateModalClosed: false,
}

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setLoading: (state) => {
            state.loading = true;
        },
        setAuth: (state, action) => {
            const { isRemember } = action.payload;
            state.user = action.payload.user;
            state.loading = false;
            state.status = true;
            state.affiliate = null;
            state.errors = '';
            state.isAffiliateModalClosed = false;
            setTokenAuth(action.payload.token);
        },
        setAffiliateUser: (state, action) => {
            state.affiliate = action.payload;
        },
        setGuestAddress: (state, action) => {
            state.guestAddress = {
                ...state.guestAddress,
                ...action.payload
            }
        },
        updateInformation: (state, action) => {
            state.user = action.payload;
            state.loading = false;
            state.status = true;
            state.errors = '';
        },
        setAuthFail: (state, action) => {
            state.user = null;
            state.loading = false;
            state.status = false;
            state.errors = action.payload;
        },
        logOut: (state, action) => {
            state.user = action.payload;
            state.status = false;
            state.loading = false;
            state.errors = '';
            state.affiliate = null;
            state.isAffiliateModalClosed = false;
            removeTokenAuth();
        },
        setOtpSuccess: (state) => {
            state.loading = false;
            state.errors = null;
        },
        setAffiliateModalClosed: (state, action) => {
            state.isAffiliateModalClosed = action.payload;
        }
    }
})

const { reducer, actions } = authSlice;
export const {
    setAuth,
    setAuthFail,
    updateInformation,
    logOut,
    setLoading,
    setOtpSuccess,
    setAffiliateUser,
    setGuestAddress,
    setAffiliateModalClosed,
} = actions;
export default reducer;