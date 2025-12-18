import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface searchbar{
search:string
}

const initialState:searchbar={
    search:" "
}


const searchSlice=createSlice({
    name:"serach",
    initialState,
    reducers:{
        UpdateSearch:(state,action:PayloadAction<string>)=>{
            console.log("serach",action.payload)
            state.search=action.payload
        }
    }
})

export const {UpdateSearch}=searchSlice.actions

export default searchSlice.reducer
