import { axiosInstance } from "../api/axios"

// get

export const getProducts = async () => {
    const res = await axiosInstance.get("/products")
    return res.data
}