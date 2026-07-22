import axiosInstance from "../api/axiosInstance";


export const getCategories=()=>{

    return axiosInstance.get(
        "/categories/getAllCategories"
    );

};



export const getBrands=()=>{

    return axiosInstance.get(
        "/brands/getAllBrands"
    );

};



export const getFeaturedProducts=()=>{

    return axiosInstance.get(
        "/products/getFeaturedProducts"
    );

};



export const getLatestProducts=()=>{

    return axiosInstance.get(
        "/products/getLatestProducts"
    );

};



export const getTopRatedProducts=()=>{

    return axiosInstance.get(
        "/products/getTopRatedProducts"
    );

};