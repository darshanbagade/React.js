import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos : [{
        id: 1,
        text : "Hello World!",
    }]
}


export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers : {
        // here we write the functionalities
        addTodo : (state, action) => {
            const todo = {
                id : nanoid(),
                text : action.payload //payload is the object that bring the data(text, etc...)
            }
            if(todo.text.trim()){
                state.todos.push(todo);
            }
        },
        removeTodo : (state, action) =>{
            state.todos = state.todos.filter( (todo) => (todo.id !== action.payload) )
        },

        editTodo : (state, action) => {
            state.todos = state.todos.map( (todo) => (todo.id === action.payload.id) ?  { ...todo, text: action.payload.text } : todo )
        }
    }

})

//exporting individual  reducers 
//that will help in components for updating the state of todos (adding todo  or removing todo)
export const {addTodo, removeTodo, editTodo} = todoSlice.actions


//exporting reducers for configureStore
//We have to export all the reducers and register into configureStore
export const todoReducer = todoSlice.reducer