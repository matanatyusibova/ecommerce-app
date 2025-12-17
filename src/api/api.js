import  axios  from "axios";

export const GetProducts = async () => {
    const response = await axios.get("https://dummyjson.com/products")
    return response.data.products
}