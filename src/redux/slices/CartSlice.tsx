import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
  id: number;
  img: string;
  name: string;
  price: number;
  desc: string;
  category: string;
  rating: number;
  qyt: number;
}


interface CartState {
  cart: CartItem[];
  total:number
}

const initialState: CartState = {
  cart: [],
  total:0
};





const CartSlice=createSlice({
    name:'cart',
    initialState,
    reducers:{
        addToCart:(state,action:PayloadAction<CartItem>)=>{
       const existingitem=state.cart.find((item)=>item.id===action.payload.id);
       if(existingitem){
         existingitem.qyt+=1;
       }
       else{
           state.cart.push({...action.payload,qyt:1});
      
       }
       state.total=state.cart.reduce((total,item)=>total+item.price*item.qyt,0)


        },
        removeToCart:(state,action:PayloadAction<{id:number}>)=>{
            console.log("======>",action.payload.id)

           state.cart= state.cart.filter((item)=>item.id!==action.payload.id)
            state.total=state.cart.reduce((total,item)=>total+item.price,0)
        },
        increaseQuantity:(state,action:PayloadAction<{id:number}>)=>{
            const item=state.cart.find((item)=>item.id===action.payload.id)
            if(item){
                item.qyt+=1;
            }
             state.total=state.cart.reduce((total,item)=>total+item.price*item.qyt,0)

        },
        decreaseQuantity:(state,action:PayloadAction<{id:number}>)=>{
            const item=state.cart.find((item)=>item.id===action.payload.id)
            if(item && item.qyt >1){
                item.qyt-=1;
            }
             state.total=state.cart.reduce((total,item)=>total+item.price*item.qyt,0)
   
      
    },


      
    }
})
export const{addToCart,removeToCart, increaseQuantity,  decreaseQuantity}=CartSlice.actions;

export default CartSlice.reducer