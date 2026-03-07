import callApi from "@/apis/handleApi"
import { ApiRouters } from "@/constants/api-routes"

class AuthenticationApi {
    login = async(data: any) => {
        const url = `${ApiRouters.AUTHENTICATION}/login`;
        return await callApi(url, data, 'post');
    }
}
const authenticationapi = new AuthenticationApi();
export default authenticationapi;