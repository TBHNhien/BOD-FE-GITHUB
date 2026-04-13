import { User } from "@/interface/auth";
import { removeTokenAuth, setTokenAuth } from "@/lib/helper";
import { createSlice } from "@reduxjs/toolkit";


interface AuthState {
    user: User;
    affiliate: {
        status: string;
    };
    status: boolean;
    errors: any;
    loading: boolean;
}

const initialState: AuthState = {
    user: null,
    affiliate: {
        status: '',
    },
    errors: null,
    loading: false,
    status: false,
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
            state.affiliate.status = '';
            state.errors = '';
            setTokenAuth(action.payload.token);
        },
        setAffiliateUser: (state, action) => {
            state.affiliate.status = action.payload;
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
            removeTokenAuth();
        },
        setOtpSuccess: (state) => {
            state.loading = false;
            state.errors = null;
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
} = actions;
export default reducer;