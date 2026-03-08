import { UserInterface } from "@/interface/auth";
import { AppDispatch } from "../../store";
import { setAuth, setAuthFail, setLoading } from "./authSlice.reducer";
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