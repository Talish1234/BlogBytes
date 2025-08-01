import axios from "axios";

const apiRequest = axios.create({
    baseURL:"https://localhost:3000/api",
    withCredentials:true});
export default apiRequest;