import axios, { endpoints } from "./axios";

export const apiGetUser = () => axios({
    method: "get",
    url: endpoints.user.getCurrentUser,
})
