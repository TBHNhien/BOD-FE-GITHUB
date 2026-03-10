import { removeTokenAuth, saveAuthToStorage, setTokenAuth } from "@/lib/helper";
import { createSlice } from "@reduxjs/toolkit";


interface AuthState {
    user: any;
    status: boolean;
    errors: any;
    loading: boolean;
}

const initialState: AuthState = {
    user: null,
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
            state.errors = '';
            setTokenAuth(action.payload.token);
            saveAuthToStorage(state);
        },
        updateInformation: (state, action) => {
            state.user = action.payload;
            state.loading = false;
            state.status = true;
            state.errors = '';
            saveAuthToStorage(state);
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
            state.errors = '';
            removeTokenAuth();
            saveAuthToStorage(state);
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
} = actions;
export default reducer;