import { createSlice } from "@reduxjs/toolkit";


const initialState={

    cart:null,

    items:[],

    totalItems:0

};



const cartSlice=createSlice({

    name:"cart",


    initialState,


    reducers:{


        setCart:(state,action)=>{


            state.cart=action.payload;


            state.items =
            action.payload.products || [];


            state.totalItems =
            state.items.reduce(
                (total,item)=>
                total+item.quantity,
                0
            );


        },



        clearCart:(state)=>{


            state.cart=null;

            state.items=[];

            state.totalItems=0;


        }


    }


});



export const {

    setCart,

    clearCart


}=cartSlice.actions;



export default cartSlice.reducer;