
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://internaltomcat.diwise.in/SmartCityAdminPanel",
});

export const getAllBlogs = async () => {
  try {
    const response = await axiosInstance.get("/blog/getallblogs");
    return response.data;
  } catch (error) {
    console.error("GET ALL BLOGS API ERROR:", error);
    throw error.response?.data || error;
  }
};

export const getByTitle = async (title) => {
  try {
    const response = await axiosInstance.get("/blog/getByTitle", {
      params: {
        title: title,
      },
    });

    return response.data;
  } catch (error) {
    console.error("GET BLOG BY TITLE API ERROR:", error);
    throw error.response?.data || error;
  }
};
