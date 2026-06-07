import { createSlice } from "@reduxjs/toolkit";

const intialState = {
    cartItems: [],
    wishlistItems: []
}

export const CartSlicer =createSlice({
    name:"cart",
    initialState:intialState,
    reducers:{
        addToCart:(state,action)=>{
            const exsitingItem=state.cartItems.find((item)=>item.id===action.payload.id);
            if(exsitingItem){
                exsitingItem.quantity +=1;
            }
            else{
                state.cartItems.push({...action.payload,quantity:1});
            }
        },
        removeFromCart:(state,action)=>{
            
            state.cartItems=state.cartItems.filter((item)=>item.id!==action.payload);
        },
        increaseQuantity:(state,action)=>{
            const item=state.cartItems.find((item)=>item.id===action.payload);
            if(item){
                item.quantity +=1;
            }
        },
        decreaseQuantity:(state,action)=>{
            const item=state.cartItems.find((item)=>item.id===action.payload);
            if(item && item.quantity > 1){
                item.quantity -=1;
            }
        },
        addTOwishlist:(state,action)=>{
            const exsitingItem=state.wishlistItems.find((item)=>item.id===action.payload.id);
            if(exsitingItem){
                exsitingItem.quantity +=1;
            }
            else{
                state.wishlistItems.push({...action.payload,quantity:1});
            }
        },
        removeFromWishlist:(state,action)=>{
            state.wishlistItems=state.wishlistItems.filter((item)=>item.id!==action.payload)
        }
    }
})

export const {addToCart,removeFromCart,increaseQuantity,decreaseQuantity,addTOwishlist,removeFromWishlist}=CartSlicer.actions;
export default CartSlicer.reducer;