import authenticationapi from "@/actions/auth";
import { AFFILIATE_STATUS, MEBI_ACCESS_TOKEN, MEBI_REFRESH_TOKEN } from "@/constants/cookies";
import { GetRanksResponse, Rank, User, UserForgotPassword, UserInterface, UserRegister } from "@/interface/auth";
import Cookies from "js-cookie";
import { AppDispatch, RootState } from "../../store";
import { logOut, setAffiliateUser, setAuth, setAuthFail, setLoading, setOtpSuccess } from "./authSlice.reducer";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { SSO_PROVIDERS } from "./type";
import { openVerifyPhone } from "./authModal.reducer";
import { getErrorMessage, setAffiliateStatus, removeAffiliateStatus } from "@/lib/helper";
import { COLLABORATOR_STATUS } from "@/constants/account.constant";

interface FCMToken {
    deviceID: string;
    deviceName: string;
    token: string;
}

const attachRankToUser = (user: User, rankData?: Rank | null): User => {
  if (!rankData) return user;
  return {
    ...user,
    rank: {
      nextRank: rankData.nextRank ?? null,
      currentRank: rankData.currentRank ?? null,
      pointToLevelup: rankData.pointToLevelup ?? 0,
      downRankDate: rankData.downRankDate ?? null,
      freePoint: rankData.freePoint ?? 0,
      expiringPoint: rankData.expiringPoint ?? 0,
      userId: rankData.userId ?? null,
      userPhone: rankData.userPhone ?? "",
      point: rankData.point ?? 0,
      accumulationPoint: user.rank.accumulationPoint ?? 0
    },
  };
};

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
            const errorMsg = getErrorMessage(e, 'Số điện thoại hoặc mật khẩu không hợp lệ. Vui lòng nhập lại!');
            dispatch(setAuthFail(errorMsg));
            return Promise.reject(errorMsg);
        }
    }
}
export const loginSSO = (data: { provider: string; accessToken?: string; idToken?: string }) => {
    return async (dispatch: AppDispatch) => {
        dispatch(setLoading())
        try {
            let response;
            if (data.provider === SSO_PROVIDERS.GOOGLE) {
                response = await authenticationapi.googleLogin({ idToken: data.idToken });
            } else if (data.provider === SSO_PROVIDERS.FACEBOOK) {
                response = await authenticationapi.facebookLogin({ accessToken: data.accessToken });
            } else {
                throw new Error("Provider không hỗ trợ");
            }
            const dataResponse: UserInterface = response.data;
            const { id, ...restUser } = dataResponse.user;
            const user = {...restUser};
            const token = {
                access: dataResponse.accessToken,
                refresh: dataResponse.refreshToken
            }
            dispatch(setAuth({user, token, isRemember: true}));

            const isConfirmed = !!(user?.phoneNumberConfirmed || user?.phone);
            if (!isConfirmed) {
                dispatch(openVerifyPhone());
            }
            
            return true;
        } catch(e: any) {             
            const errorMsg = getErrorMessage(e, 'Đăng nhập thất bại!');
            dispatch(setAuthFail(errorMsg));
            return Promise.reject(errorMsg);
        }
    }
}

export const updateCookie = () => {
    return async () => {
        try {
            await authenticationapi.setCookie();
            return true;
        } catch (error) {
            return Promise.reject(error);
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
                const errorMsg = getErrorMessage(error, "Không thể gửi mã OTP")
                dispatch(setAuthFail(errorMsg))
                return Promise.reject(errorMsg)
            }
    }
}

export const registerMailCollaborators = (email: string) => {
    return async() => {
        try {
            const payload = {
                email
            }
            const res = await authenticationapi.sendOtpEmail(payload);
            return res.success;
        } catch (error: any) {
            const errorMsg = getErrorMessage(error, "Không thể gửi mã OTP")
            return Promise.reject(errorMsg)
        }
    }
}

export const registerCollaborators = (data: any) => {
    return async (dispatch: AppDispatch) => {
        try {
            const payload = {
                fullName: data.fullName,
                contactEmail: data.email,
                agreedToTerms: data.agreeTerms
            }
            const res = await authenticationapi.registerCollaborators(payload);
             if (res.success) {
                dispatch(setAffiliateUser(COLLABORATOR_STATUS.PENDING));
                setAffiliateStatus(COLLABORATOR_STATUS.PENDING);
            }
            return res.success;
        } catch (error: any) {
            const errorMsg = getErrorMessage(error, "Không thể đăng ký cộng tác viên")
            return Promise.reject(errorMsg)
        }
    }
}

export const verifyOtpCollaborator = (data: {email: string, otpCode: string}) => {
    return async() => {
        try {
            const payload = {
                email: data.email,
                otpCode: data.otpCode,
            }
            const res = await authenticationapi.verifyOtpCollaborator(payload);
            return res.success;
        } catch (error: any) {
            const errorMsg = getErrorMessage(error, "Không thể xác thực mã OTP")
            return Promise.reject(errorMsg)
        }
    }
}

export const addLink = (platform: string, url: string) => {
    return async() => {
        try{
            const payload = {
                platform,
                url
            }
            const res = await authenticationapi.addLinkCollaborators(payload);
            return res.data;
        }catch(error: any){
            const errorMsg = getErrorMessage(error, 'Liên kết đã tồn tại')
            return Promise.reject(errorMsg)
        }
    }
} 

export const deleteLink = (id: number) => {
    return async() => {
        try {
            const res = await authenticationapi.deleteLinkCollaborators(id);
            return res.success;
        } catch (error) {
            const errorMsg = error?.response?.data?.message || error?.message || "Không thể gửi mã OTP"
            return Promise.reject(errorMsg)
        }
    }
}

export const getCollaboratorsContract = (token: string) => {
    return async () => {
        try {
            const res = await authenticationapi.collaboratorsContract({token});
            return res;
        } catch (error: any) {
            return Promise.reject(error);
        }
    }
}

export const getProfileCollaborators = () => {
    return async (dispatch: AppDispatch) => {
        try {
            const res = await authenticationapi.collaboratorsProfile();
            dispatch(setAffiliateUser(res.data));
            if (res.data.status) {
                setAffiliateStatus(res.data.status);
            } else {
                removeAffiliateStatus();
            }
            return res.data;
        } catch (error: any) {
            dispatch(setAffiliateUser(''));
            removeAffiliateStatus();
            return null;
        }
    };
};

export const acceptContract = () => {
  return async () => {
    try {
      const res = await authenticationapi.acceptContract();
      return res.success;
    } catch (error: any) {
      const errorMsg = getErrorMessage(error, "Lỗi khi xác nhận hợp đồng");
      return Promise.reject(errorMsg);
    }
  };
};

export const rejectContract = (reason: string) => {
  return async () => {
    try {
      const res = await authenticationapi.rejectContract({ reason });
      return res.success;
    } catch (error: any) {
      const errorMsg = getErrorMessage(error, "Lỗi khi từ chối hợp đồng");
      return Promise.reject(errorMsg);
    }
  };
};

export const verifyOtp = (payload: { phoneNumber: string, otpCode: string, purpose: string}) => {
    return async (dispatch: AppDispatch) => {
        dispatch(setLoading())

        try {
            const response = await authenticationapi.verifyOTP(payload)
            const dataResponse = response.data
            const verificationToken = dataResponse.verificationToken
            const userExists = dataResponse.userExists

            if (dataResponse.accessToken) {
                dispatch(setAuth({
                    user: dataResponse.user,
                    token: {
                        access: dataResponse.accessToken,
                        refresh: dataResponse.refreshToken,
                    }
                }))
            }

            dispatch(setOtpSuccess())

            return {
                verificationToken,
                userExists,
                isLinked: !!dataResponse.accessToken
            }

        } catch (error: any) {
            const errorMsg = getErrorMessage(error, "Xác thực OTP thất bại")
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
            email: payload.email,
            fullName: payload.fullName
        }
        dispatch(setLoading());
        try{
            const res = await authenticationapi.register(objData)
            dispatch(setOtpSuccess())
            return res
        }catch(e){
            const errorMsg = getErrorMessage(e, "Đăng ký thất bại")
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
            const errorMsg = getErrorMessage(e, "Khôi phục mật khẩu thất bại.")
            dispatch(setAuthFail(errorMsg))
            return Promise.reject(errorMsg)
        }
    }
}

export const getProfile = () => {
  return async (dispatch: AppDispatch) => {
    dispatch(setLoading());
    try {
      const res = await authenticationapi.profile();
      const profileData = res.data;
      const rawUser: User = profileData?.user ?? profileData;
      let enrichedUser: User = rawUser;
      try {
        const rankRes = await authenticationapi.getMyRank();
        enrichedUser = attachRankToUser(rawUser, rankRes?.data);
      } catch (rankError) {
        enrichedUser = rawUser;
      }
      const access_token = Cookies.get(MEBI_ACCESS_TOKEN);
      const refresh_token = Cookies.get(MEBI_REFRESH_TOKEN);

      const token = {
        access: access_token,
        refresh: refresh_token,
      };
      dispatch(
        setAuth({
          user: enrichedUser,
          token,
          isRemember: false,
        })
      );
      await dispatch(getProfileCollaborators());
      return enrichedUser;
    } catch (error) {
      dispatch(logOut(null));
      return Promise.reject(error);
    }
  };
};

export const logoutUser = () => {
  return async (dispatch: AppDispatch) => {
    try {
      await authenticationapi.logout();
    } catch (e) {
      console.error("Logout API error:", e);
    }
    dispatch(logOut(null));
    removeAffiliateStatus();
  };
};

export const updateToken = createAsyncThunk<
    any,
    FCMToken,
    { state: RootState, rejectValue: string }
>(
    "auth/updateToken",
    async({ deviceID, deviceName, token }, thunkApi) => {
        const { getState, rejectWithValue } = thunkApi;
        const state = getState();

        const user = state.auth.user;
        if(!deviceID && !deviceName) 
            return rejectWithValue("Không tìm thấy thông tin thiết bị");
        try {
            const payload = {
                deviceId: deviceID,
                deviceName: deviceName,
                phoneNumber: user?.phone,
                token
            }
            await authenticationapi.fcmToken(payload);
            return true;
        } catch (error) {
            console.log(error)
        }
    }
)
// {
//   "phoneNumber": "0914705078",
//   "otpCode": "1111",
//   "purpose": "Register"
// }
// {
//   "phoneNumber": "0914705078",
//   "purpose": "Register"
// }