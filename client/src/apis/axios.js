import axios from "axios";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_SERVER_URL || "http://localhost:5000/api/v1",
});

axiosInstance.interceptors.request.use((config) => {
    const store = window.localStorage.getItem("DukeHome/user");
    if (store) {
        const parsedStore = JSON.parse(store);
        if (parsedStore && parsedStore.state?.token) {
            config.headers["Authorization"] = `Bearer ${parsedStore.state.token}`;
        }
    }
    return config;
});

axiosInstance.interceptors.response.use(
    (response) => {
        // Handle successful responses
        return response;
    },
    (error) => {
        // Handle errors
        return Promise.reject(error);
    }
);

export default axiosInstance;

export const endpoints = {
    auth: {
        getCredentialFromAccessToken: "https://www.googleapis.com/oauth2/v1/userinfo?access_token=",
        signInWithGoogle: "/auth/login/google"
    },
    user: {
        getCurrentUser: "/user/current"
    },
    external: {
        getProvinces: "https://vietnam-administrative-division-json-server-swart.vercel.app/province",
        getCommunes: "https://vietnam-administrative-division-json-server-swart.vercel.app//commune/?idProvince=",

    }
}
