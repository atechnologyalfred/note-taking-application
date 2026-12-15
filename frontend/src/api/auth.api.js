import axios from "axios"
const authAPI = axios.create({
    baseURL: import.meta.env.VITE_AUTH_API,
    headers: {
        "Content-Type": "application/json"
    }
})

export const api = axios.create({
    baseURL: import.meta.env.VITE_NOTE_API,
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
console.log("environmental variable", import.meta.env.VITE_AUTH_API)


export default authAPI;
