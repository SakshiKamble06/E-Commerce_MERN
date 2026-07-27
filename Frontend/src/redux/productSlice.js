import { createSlice } from "@reduxjs/toolkit";


const initialState={

    products:[],

    product:null,

    featuredProducts:[],

    latestProducts:[],

    loading:false,

    error:null

};



const productSlice=createSlice({

    name:"products",

    initialState,


    reducers:{


        setProducts:(state,action)=>{

            state.products=action.payload;

        },



        setProduct:(state,action)=>{

            state.product=action.payload;

        },



        setFeaturedProducts:(state,action)=>{

            state.featuredProducts=action.payload;

        },



        setLatestProducts:(state,action)=>{

            state.latestProducts=action.payload;

        },



        setLoading:(state,action)=>{

            state.loading=action.payload;

        },


        setError:(state,action)=>{

            state.error=action.payload;

        }


    }

});



export const {

    setProducts,

    setProduct,

    setFeaturedProducts,

    setLatestProducts,

    setLoading,

    setError


}=productSlice.actions;



export default productSlice.reducer;
