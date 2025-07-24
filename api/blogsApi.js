import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://tomcat.diwise.in/DiwiseInAdminPanel",
});

// Add response interceptor to handle auth errors
// axiosInstance.interceptors.response.use(
//     (response) => response,
//     (error) => {
//         if (error.response?.status === 401) {
//             useAuthStore.getState().logout();
//         }
//         return Promise.reject(error);
//     }
// );

export const fetchBlogs = async () => {
    try {
        const response = await axiosInstance.get("/blog/getallblogs");
        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};
