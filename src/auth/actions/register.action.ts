import { tesloApi } from "@/api/tesloApi"
import type { AuthResponse } from "../interfaces/auth.response";

export const registerAction = async(email: string, password: string, fullName: string):Promise<AuthResponse> => {
    try {
        const response = await tesloApi.post<AuthResponse>('/auth/register', {
            email,
            password,
            fullName,
        });
        console.log(response.data);

        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}