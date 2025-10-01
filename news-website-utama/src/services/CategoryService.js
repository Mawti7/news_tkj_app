import axiosClient from "../api/axiosClient";

export const fetchCategories = async () => {
    const response = await axiosClient.get("/api/categories");
    return response.data;
}

export const storeCategory = async (categoryData) => {
    const response = await axiosClient.post("/api/categories", categoryData);
    return response.data;
}
 export const updateCategory = async (id, categoryData) => {
    const response = await axiosClient.post("/api/categories/update/" + id + "?_method=PUT", categoryData);
    return response.data;
 }

 export const deleteCategory = async (id) => {
    const response = await axiosClient.delete("/api/categories/" + id);
    return response.data;
 }
