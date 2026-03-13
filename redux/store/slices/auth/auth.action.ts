import { UserForgotPassword, UserInterface, UserRegister } from "@/interface/auth";
import { AppDispatch } from "../../store";
import { logOut, setAuth, setAuthFail, setLoading, setOtpSuccess } from "./authSlice.reducer";
import authenticationapi from "@/actions/auth";
import Cookies from "js-cookie";
import { MEBI_ACCESS_TOKEN, MEBI_REFRESH_TOKEN } from "@/constants/cookies";


export const loginUser = (data) => {
    return async (dispatch: AppDispatch) => {
        dispatch(setLoading())
        try {
            const objData = {
                phoneNumber: data.phone,
                password: data.password
            }
            const isRemember = data.isRemember;
            const response = await authenticationapi.login(objData);
            const dataResponse: UserInterface = response.data;
            const { id, ...restUser } = dataResponse.user;
            const user = {...restUser};
            const token = {
                access: dataResponse.accessToken,
                refresh: dataResponse.refreshToken
            }
            dispatch(setAuth({user, token, isRemember}));
            return true;
        } catch(e) {
            const errorMsg = 'Số điện thoại hoặc mật khẩu không hợp lệ. Vui lòng nhập lại.';
            dispatch(setAuthFail(errorMsg));
            return Promise.reject(errorMsg);
        }
    }
}

export const sendOtp = (phone: string, purpose: string = "Register") => {
    return async(dispatch: AppDispatch) => {
        dispatch(setLoading())
        try {
            const payload = {
                phoneNumber: phone,
                purpose: purpose
            }
                const response = await authenticationapi.sendOTP(payload)
                dispatch(setOtpSuccess())
                return response.data
            } catch (error: any) {
                const errorMsg = error?.response?.data?.message || error?.message || "Không thể gửi mã OTP"
                dispatch(setAuthFail(errorMsg))
                return Promise.reject(errorMsg)
            }
    }
}

export const verifyOtp = (payload: { phoneNumber: string, otpCode: string, purpose: string}) => {
    return async (dispatch: AppDispatch) => {
        dispatch(setLoading())

        try {
            const response = await authenticationapi.verifyOTP(payload)
            const dataResponse = response.data
            const verificationToken = dataResponse.verificationToken
            const userExists = dataResponse.userExists

            dispatch(setOtpSuccess())

            return {
                verificationToken,
                userExists
            }

        } catch (error: any) {
            const errorMsg = error?.response?.data?.message || error?.message || "Xác thực OTP thất bại"
            dispatch(setAuthFail(errorMsg))
            return Promise.reject(errorMsg)
        }
    }
}

export const register = (payload: UserRegister) => {
    return async (dispatch: AppDispatch) => {
        const objData = {
            phoneNumber: payload.phone,
            verificationToken: payload.token,
            password: payload.password,
            confirmPassword: payload.password,
            email: payload.email
        }
        dispatch(setLoading());
        try{
            const res = await authenticationapi.register(objData)
            dispatch(setOtpSuccess())
            return res
        }catch(e){
            const errorMsg = e?.response?.data?.message || e?.message || "Đăng ký thất bại"
            dispatch(setAuthFail(errorMsg))
            return Promise.reject(errorMsg)
        }
    }
}

export const forgotPassword = (payload: UserForgotPassword) => {
    return async (dispatch: AppDispatch) => {
        const objData = {
            phoneNumber: payload.phone,
            verificationToken: payload.token,
            newPassword: payload.newPassword,
            confirmPassword: payload.confirmPassword
        }
        dispatch(setLoading());
        try {
            const res = await authenticationapi.forgotPassword(objData)
            dispatch(setOtpSuccess())
            return res
        } catch(e) {
            const errorMsg = e?.response?.data?.message || e?.message || "Khôi phục mật khẩu thất bại"
            dispatch(setAuthFail(errorMsg))
            return Promise.reject(errorMsg)
        }
    }
}

export const getProfile = () => {
    return async (dispatch: AppDispatch) => {
        dispatch(setLoading())
        try {
            const res = await authenticationapi.profile();
            const dataResponse: UserInterface = res.data;
            const { id, ...restUser } = dataResponse;
            const user = {...restUser};
            const access_token = Cookies.get(MEBI_ACCESS_TOKEN);
            const refresh_token = Cookies.get(MEBI_REFRESH_TOKEN);
            const token = {
                access: access_token,
                refresh: refresh_token
            }
            const isRemember = false;
            dispatch(setAuth({user, token, isRemember}))
        } catch (error) {
            dispatch(logOut(null));
            console.log("chay vao error")
            return Promise.reject(error);
        }
    }
}

// {
//   "phoneNumber": "0914705078",
//   "otpCode": "1111",
//   "purpose": "Register"
// }
// {
//   "phoneNumber": "0914705078",
//   "purpose": "Register"
// }