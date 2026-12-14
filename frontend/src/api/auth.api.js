import axios from "axios"
const authAPI = axios.create({
    baseURL: "http://localhost:5001/api/v1/auth",
    headers: {
        "Content-Type": "application/json"
    }
})

export const api = axios.create({
    baseURL: "http://localhost:5001/api/v1",
})

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config;

    },
    (error) => {
        return error;
    }

)

export default authAPI;
