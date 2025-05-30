import {createSlice} from '@reactjs/toolkit'
import { useReducer } from 'react'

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

        logout:() =>{
            state.status = false,
            state.userData = null
        }

         
    }
})

//Assignment : maake store for post methods


export const authReducer = authSlice.reducers;

export const {login, logout} = authSlice.actions
