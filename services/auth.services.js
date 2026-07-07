import api from "@/lib/api";

export const registerUser = (role) => {

    const res = api.post(`${role}/register`);
    return res.data;
}