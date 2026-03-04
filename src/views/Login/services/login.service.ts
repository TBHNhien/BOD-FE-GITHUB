
import callApi from '@/apis/handleApi';
import { ApiRouters } from '@/constants/api-routes';
import { LoginFormData } from '../types';

const login = async (payload: LoginFormData) => {
    const url = `${ApiRouters.LOGIN}`;
    return await callApi(url, payload, "post");
}

export {
    login,
}