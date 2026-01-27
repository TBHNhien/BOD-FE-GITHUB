import { AppDispatch } from "@/redux/store/store";

let dispatch: AppDispatch

export const injectDispatch = (d: AppDispatch) => {
    dispatch = d;
}

export const getDispatch = () => {
    if(!dispatch) throw new Error("Dispatch error");
    return dispatch;
}