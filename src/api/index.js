import axios from "axios";

const api = axios.create({
    baseURL: "https://dummyjson.com",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json"
    }
})
export default api

api.interceptors.request.use((config) => {
    let token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    // console.log(config)
    if (!config.params) {
        config.params = {};
    }
    config.params = {
        ...config.params,
        limit: config.params.limit ?? 10,
        skip: config.params.skip ?? 0,
    }
    return config;
}, (error) => {
    return Promise.reject(error)
})

api.interceptors.response.use((response) => {
    return response;
}, (error) => {
    localStorage.removeItem("token");
    // window.location.href = "/login";
    return Promise.reject(error)
})
