import { createSlice } from "@reduxjs/toolkit"
import { FORGOT_PASSWORD, LOGIN, LOGIN_SUCCESS, REGISTER } from "./type";

type AuthModalType = 'login' | 'register' | 'forgot-password' | 'login-success' | 'change-password' | null;

interface AuthModalState {
  isOpen: boolean;
  authType: AuthModalType;
}
const initialState: AuthModalState = {
  isOpen: false,
  authType: null,
}
const authModalSlice = createSlice({
    name: 'authModal',
    initialState,
    reducers: {
        openLogin: (state) => {
            state.isOpen = true;
            state.authType = LOGIN;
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
        openLoginSuccess: (state) => {
            state.isOpen = true;
            state.authType = LOGIN_SUCCESS
        },
        closeAuthModal: (state) => {
            state.isOpen = false;
            state.authType = null;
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
    closeAuthModal, 
    switchAuthType,
    openLoginSuccess
} = authModalSlice.actions;
export default authModalSlice.reducer;