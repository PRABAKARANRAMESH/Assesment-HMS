/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable-next-line @typescript-eslint/no-unused-vars

import { GET_USER, POST_LOGIN_URL } from "./api-constants";
import { apiGet, apiPost } from "./axios-instance";


class APIService {
    Login = async (request:any): Promise<any> => {
        return await apiPost( POST_LOGIN_URL, request);
    };
    getUser = async (): Promise<any> => {
        return await apiGet(GET_USER);
    };
}

export default new APIService();