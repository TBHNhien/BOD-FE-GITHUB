import callApi from "@/apis/handleApi"
import { ApiRouters } from "@/constants/api-routes"

class AuthenticationApi {
    login = async(data: any) => {
        const url = `${ApiRouters.AUTHENTICATION}/login`;
        return await callApi(url, data, 'post');
    }
    sendOTP = async(data: any) => {
        const url = `${ApiRouters.AUTHENTICATION}/send-otp`;
        return await callApi(url, data, 'post')
    }
    verifyOTP = async(data: any) => {
        const url = `${ApiRouters.AUTHENTICATION}/verify-otp`;
        return await callApi(url, data, 'post')
    }
    register = async(data: any) => {
        const url = `${ApiRouters.AUTHENTICATION}/register`;
        return await callApi(url, data, 'post');
    }
    forgotPassword = async(data: any) => {
        const url = `${ApiRouters.AUTHENTICATION}/set-password`;
        return await callApi(url, data, 'post');
    }
    profile = async() => {
        const url = `${ApiRouters.USER}`;
        return await callApi(url)
    }
    registerCollaborators = async(payload: any) => {
        const url = `${ApiRouters.COLLABORATORS}/register`;
        return await callApi(url, payload, 'post');
    }
    sendOtpEmail = async(data: any) => {
        const url = `${ApiRouters.COLLABORATORS}/registration-otp`;
        return await callApi(url, data, 'post');
    }
    addLinkCollaborators = async(data: any) => {
        const url = `${ApiRouters.COLLABORATORS}/social-links`;
        return await callApi(url, data, 'post');
    }
    deleteLinkCollaborators = async(id: number) => {
        const url = `${ApiRouters.COLLABORATORS}/social-links/${id}`;
        return await callApi(url, undefined, 'delete');
    }
    collaboratorsProfile = async() => {
        const url = `${ApiRouters.COLLABORATORS}/profile`;
        return await callApi(url)
    }
}
const authenticationapi = new AuthenticationApi();
export default authenticationapi;