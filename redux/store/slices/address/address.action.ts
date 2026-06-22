import { getAddress } from "@/actions/common";
import { AppDispatch } from "../../store";
import { setAddressList, setError, setLoading } from "./addressSlice.reducer";

export const fetchAddressList = () => {
    return async (dispatch: AppDispatch) => {
        dispatch(setLoading());
        try {
            const res = await getAddress();
            if (res?.success) {
                dispatch(setAddressList(res.data || []));
                return res.data;
            } else {
                dispatch(setError("Không thể tải danh sách địa chỉ"));
            }
        } catch (error: any) {
            const errorMsg = error?.message || "Có lỗi xảy ra khi tải danh sách địa chỉ";
            dispatch(setError(errorMsg));
            return Promise.reject(errorMsg);
        }
    };
};
