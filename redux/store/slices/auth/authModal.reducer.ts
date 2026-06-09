import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { FORGOT_PASSWORD, LOGIN, LOGIN_SUCCESS, REGISTER, VERIFY_PHONE } from "./type";

type AuthModalType = 'login' | 'register' | 'forgot-password' | 'login-success' | 'change-password' | 'verify-phone' | null;

interface AuthModalState {
  isOpen: boolean;
  authType: AuthModalType;
  tempPhone: string;
}
const initialState: AuthModalState = {
  isOpen: false,
  authType: null,
  tempPhone: '',
}
const authModalSlice = createSlice({
    name: 'authModal',
    initialState,
    reducers: {
        openLogin: (state, action: PayloadAction<string | undefined>) => {
            state.isOpen = true;
            state.authType = LOGIN;
            state.tempPhone = action.payload || '';
        },
        openRegister: (state) => {
            state.isOpen = true;
            state.authType = REGISTER;
        },
        openForgotPassword: (state) => {
            state.isOpen = true;
            state.authType = FORGOT_PASSWORD
        },
        openChangePassword: (state) => {
            state.isOpen = true;
            state.authType = 'change-password'
        },
        openVerifyPhone: (state) => {
            state.isOpen = true;
            state.authType = VERIFY_PHONE
        },
        openLoginSuccess: (state) => {
            state.isOpen = true;
            state.authType = LOGIN_SUCCESS
        },
        closeAuthModal: (state) => {
            state.isOpen = false;
            state.authType = null;
            state.tempPhone = '';
        },
        switchAuthType: (state, action) => {
            state.authType = action.payload;
        },
    }
});

export const { 
    openLogin, 
    openRegister, 
    openForgotPassword,
    openChangePassword,
    openVerifyPhone,
    closeAuthModal, 
    switchAuthType,
    openLoginSuccess
} = authModalSlice.actions;
export default authModalSlice.reducer;