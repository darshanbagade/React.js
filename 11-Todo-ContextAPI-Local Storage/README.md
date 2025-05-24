# Todo App with React Context API

This project is a simple Todo App built with React. It uses the Context API to manage and share the todo list and related functions across all components, making the code clean and easy to maintain.

---

## What is Context API?

The Context API lets you create a global state (like a shared notice board) that any component in your app can access or update, without passing props through every parent. This avoids "prop drilling" and keeps your code organized.

---

## How Does the Todo App Use Context API?

### 1. Create the Context

- **File:** `src/contexts/TodoContext.js`

```js
import { createContext, useContext } from "react";

export const TodoContext = createContext({
    todos: [],
    addTodo: (todo) => {},
    updateTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}
});

export const TodoProvider = TodoContext.Provider;

export default function useTodo() {
    return useContext(TodoContext);
}
```

**Purpose:**  
Creates a context (`TodoContext`) to hold todos and functions.  
Exports a custom hook `useTodo()` for easy access to the context in any component.

---

### 2. Provide the Context

- **File:** `App.jsx`

```js
import { TodoProvider } from './contexts'
// ...other imports

function App() {
  // State and functions for todos (add, update, delete, toggle, localStorage)
  // ...

  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}>
      {/* App UI */}
    </TodoProvider>
  )
}
```

**Purpose:**  
Wraps the app’s UI in `<TodoProvider>`, making the todo state and functions available to all child components.

---

### 3. Use the Context in Components

#### a. Add a Todo

- **File:** `TodoForm.jsx`

```js
import useTodo from '../contexts/TodoContext';

function TodoForm() {
    const [todo, setTodo] = useState("")
    const { addTodo } = useTodo(); 

    const add = (e) => {
        e.preventDefault();
        if(!todo) return;
        addTodo({ todo, completed: false });
        setTodo("");
    }

    // ...form JSX
}
```

**Purpose:**  
Uses `useTodo()` to get the `addTodo` function from context.  
Lets the user add a new todo.

---

#### b. Show and Manage Todos

- **File:** `TodoItem.jsx`

```js
import useTodo from '../contexts/TodoContext.js';

function TodoItem({ todo }) {
    const { updateTodo, deleteTodo, toggleComplete } = useTodo();

    // ...edit, delete, toggle logic and JSX
}
```

**Purpose:**  
Uses `useTodo()` to get functions for updating, deleting, and toggling todos.  
Lets the user edit, mark as complete, or delete a todo.

---

#### c. List All Todos

- **File:** `App.jsx`

```js
{todos.map((todo) => (
  <div key={todo.id} className='w-full'>
    <TodoItem todo={todo} />
  </div>
))}
```

---

## Visual Flow

1. App starts (`main.jsx`), rendering `App`.
2. App wraps everything in `<TodoProvider>`, making todos and functions available everywhere.
3. `TodoForm` uses context to add new todos.
4. `TodoItem` uses context to update, delete, or toggle todos.
5. App lists all todos using `TodoItem`.
6. Todos are saved in `localStorage` so they persist after refresh.
7. No prop drilling! Any component can access or update todos directly via context.

---

## Why Use Context API Here?

- No need to pass the todo list and functions through every component.
- Any component (form, item, list) can access or change the todos directly.
- Makes your code cleaner, easier to manage, and scalable.

---

## In One Line

**Context API is a global board for your app’s data. Any component can read from or write to it, making your code simple and clean!**