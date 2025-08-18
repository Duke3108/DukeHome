import { endpoints } from "@/apis/axios";
import axios from "axios";

export const apiGetCredentialsFormAccessToken = (accessToken) => axios({
    method: "get",
    url: `${endpoints.auth.getCredentialFromAccessToken}${accessToken}`,
})

export const apiGetProvinces = () => axios({
    method: "get",
    url: endpoints.external.getProvinces
})

export const apiGetCommunes = (idProvince) => axios({
    method: "get",
    url: `${endpoints.external.getCommunes}${idProvince}`
})