import { UserForgotPassword, UserInterface, UserRegister } from "@/interface/auth";
import { AppDispatch } from "../../store";
import { setAuth, setAuthFail, setLoading, setOtpSuccess } from "./authSlice.reducer";
import authenticationapi from "@/actions/auth";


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
                access: dataResponse.access,
                refresh: dataResponse.refresh
            }
            dispatch(setAuth({user, token, isRemember}));
            return true;
        } catch(e) {
            const errorMsg = 'Số điện thọai hoặc mật khẩu không đúng.';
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

// {
//   "phoneNumber": "0914705078",
//   "otpCode": "1111",
//   "purpose": "Register"
// }
// {
//   "phoneNumber": "0914705078",
//   "purpose": "Register"
// }