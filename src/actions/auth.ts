import callApi from "@/apis/handleApi"
import { ApiRouters } from "@/constants/api-routes"
import { ChangePasswordPayload, UpdateProfilePayload } from "@/views/Account/components/PersonalInfo/types/profile";

class AuthenticationApi {
    login = async(data: any) => {
        const url = `${ApiRouters.AUTHENTICATION}/login`;
        return await callApi(url, data, 'post');
    }
    googleLogin = async(data: any) => {
        const url = `${ApiRouters.LOGIN_GOOGLE}`;
        return await callApi(url, data, 'post');
    }
    facebookLogin = async(data: any) => {
        const url = `${ApiRouters.LOGIN_FACEBOOK}`;
        return await callApi(url, data, 'post');
    }
    checkPhone = async(data: any) => {
        const url = `${ApiRouters.CHECK_PHONE}`;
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
    verifyOtpCollaborator = async(data: any) => {
        const url = `${ApiRouters.COLLABORATORS}/verify-email`;
        return await callApi(url, data, 'post');
    }
    acceptContract = async() => {
        const url = `${ApiRouters.COLLABORATORS}/contract/accept`;
        return await callApi(url, undefined, 'post');
    }
    rejectContract = async(data: {reason: string}) => {
        const url = `${ApiRouters.COLLABORATORS}/contract/reject`;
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
    collaboratorsContract = async(data: {token: string}) => {
        const url = `${ApiRouters.COLLABORATORS}/contract/check`;
        return await callApi(url, data, 'post')
    }
    updateProfile = async (data: UpdateProfilePayload) => {
      const url = ApiRouters.USER
      const response = await callApi(url, data, 'put')
      return response.data
    }
    uploadAvatar = async (file: File) => {
      const url = ApiRouters.FILE
      const formData = new FormData()
      formData.append('files', file)
    
      const response = await callApi(url, formData, 'post')
      return response.data
    }
    getUrlAvatar = async ({filePath}: { filePath: string }) => {
      const url = `${ApiRouters.FILE}/${filePath}`
      const response = await callApi(url)
      return response.data
    }
    changePassword = async (data: ChangePasswordPayload) => {
        const url = `${ApiRouters.USER}/${'password'}`
        const response = await callApi(url, data, 'put')
        return response.data
    }
    getMyRank = async() => {
        const url = `${ApiRouters.MY_RANK}`;
        return await callApi(url);
    }
    getRanks = async() => {
        const url = `${ApiRouters.RANK}`;
        return await callApi(url);
    }
    setCookie = async() => {
        const url = `${ApiRouters.COOKIE}`;
        return await callApi(url, undefined, 'post')
    }
    logout = async() => {
        const url = `${ApiRouters.COOKIE}`;
        return await callApi(url, undefined, 'delete');
    }
    fcmToken = async(payload: {
        deviceId: string,
        deviceName: string,
        phoneNumber: string,
        token: string
    }) => {
        const url = `${ApiRouters.FCM_TOKEN}`;
        return await callApi(url, payload, 'post');
    }
}
const authenticationapi = new AuthenticationApi();
export default authenticationapi;