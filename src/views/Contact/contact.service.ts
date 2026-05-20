import { ApiRouters } from "@/constants/api-routes";
import callApi from "@/apis/handleApi";
import { ContactFormValues } from "./ContactSchema";

export const createContact = (payload: ContactFormValues) => {
    const url = ApiRouters.CONTACTS;
    return callApi(url, payload, 'post');
}