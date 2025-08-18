import axios, { endpoints } from "./axios";

export const apiSignInWithGoogle = (data) => axios({
    method: "post",
    url: endpoints.auth.signInWithGoogle,
    data
})