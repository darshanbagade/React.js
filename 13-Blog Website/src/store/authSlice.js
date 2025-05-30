import {createSlice} from '@reduxjs/toolkit'


const initialState = {
    status : false,
    userData : null
}

//creating the authStore to store login details -> to check user is logedIn or logOut
const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{

        login : (state, action) => {
            state.status = true,
            state.userData = action.payload
        },

        logout:(state) =>{
            state.status = false,
            state.userData = null
        }

         
    }
})

//Assignment : maake store for post methods


export const authReducer = authSlice.reducer;

export const {login, logout} = authSlice.actions
