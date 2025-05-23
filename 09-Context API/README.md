### Problem of Prop Drilling

- This concept arises from the issue of passing `props` between components.
- When passing `props` (for example, `user="darshan"`) from a component like `<Dashboard user="darshan" />` to another component like `<App />`, or to any other component/card, we would need to pass the `props` through all intermediate components, as shown below:

```js
    <Home user="darshan">
        <Top user="darshan">
            <Dashboard user="darshan" />
        </Top>
    </Home>
```

- Without using the Context API, if we need to pass data from one component to another that is not directly connected, we must pass the `props` through all the parent components. This is known as **prop drilling**.
- To solve this problem, **React Context API** is used.
- With the Context API, we can create a **context** (which acts like a global variable). Components like `Dashboard` can provide values to this context, and other components can consume these values directly from the context without the need to pass them through every parent component.

→ This problem and its solution are **entirely associated with React**.

---

### State Management in React

In more complex projects (which we built for our resume), **state management** becomes essential. Several tools and libraries are used for this purpose, including:

- **Redux**
- **Redux Toolkit**
- **React-Redux**
- **Zustand**

These tools help manage and maintain application state efficiently, especially as the app scales in size and complexity.

# Project 09 - Context API

## **What Problem Are We Solving?**

Normally, if you want to share data (like a logged-in user) between components that are far apart in your React app, you have to pass that data through every component in between (this is called **prop drilling**). It gets messy as your app grows.

**Context API** solves this by letting you create a global variable (context) that any component can access directly, no matter how deep it is in the component tree.

---

## **How Does This Project Work?**

### 1. **Creating the Context**

- **UserContext.js**This file creates a context (global variable) using React.createContext().Any component can use this context to get or set the user data.

```js
    import React from 'react'

    // It is like a global variable
    // Now we will wrap all the components, 
    // and all the components will get the accsess of global variable

    const UserContext = React.createContext()

    export default UserContext

    <Dashboard>
        <Leftside>
            <Card/>
        <Leftside/>
    <Dashboard/>
```
### 2. **Providing the Context**

- **UserContextProvider.jsx**
    
    →  This component wraps your app and provides the context value (user and setUser).
    
    →  It uses React state to keep track of the current user.
    
```js
    import React from "react";
    import UserContext from "./UserContext";
            
    //{children} is like props (taking the username and password in children)
    const UserContextProvider =({children}) => {
        const [user, setUser] = React.useState(null)
        
        return(
            <UserContext.Provider value={{user, setUser}}>
            {children}
            </UserContext.Provider>
        )
    }
    export default UserContextProvider;
```
    

### 3. **Using the Context in the App**

- **App.jsx**
    
    The whole app is wrapped in `UserContextProvider`, so every component inside can access the user context.
    
```js
    function App() {
        return (
            <UserContextProvider>
                <Login/>
                <Profile/>
            </UserContextProvider>
        )
    } 
    export default App
```
    

### 4. **Login Component**

- **Login.jsx**
    - Lets the user enter a username and password.
    - When the user clicks "Submit", it calls setUser from the context to save the user info globally.
    
```js
    import React,{useState, useContext} from 'react'
    import UserContext from '../context/UserContext';
    
    function Login() {
    
        const [username, setUsername] = useState("");
        const [password, setPassword] = useState("");
        
        const {setUser} = useContext(UserContext)
    
        const handleSubmit = (e) =>{
            e.preventDefault();
            setUser({username,password})
        } 
      return (
        <div>
            <h2>Login</h2>
            <input
             value= {username}
             onChange={(e) => setUsername(e.target.value)}
             type="text" placeholder='username' />
            {" " }
            <input
             value={password}
             onChange={(e) => setPassword(e.target.value)}
             type="text" placeholder='password' />
            <button onClick={handleSubmit}>Submit</button>
    
        </div>
      )
    }
    
    export default Login
```
    

### 5. **Profile Component**

- **Profile.jsx**
    - Reads the user from the context.
    - If no user is logged in, it asks the user to log in.
    - If the username or password is empty, it asks the user to enter both.
    - If both are present, it welcomes the user by name.
    
```js
    import React,{useContext} from 'react'
    import UserContext from '../context/UserContext'
    
    function Profile() {
    
        const {user} = useContext(UserContext);
        
        if(!user){
            return <div>Please Login</div>
        }
        if(!user.username.trim() || !user.password.trim()){
          return <div>enter username and password</div>
        }
        
        return (
        <div>Welcome {user.username}</div>
      )
    }
    
    export default Profile
```
    

---

## **How Does Data Flow?**

1. **User opens the app**↓
2. **User enters username and password in Login**↓
3. **Login component saves user info to context using setUser**↓
4. **Profile component reads user info from context and displays a message**↓
5. **Any other component in the app could also access or update the user info directly from context, without prop drilling**

---

## **In Short**

- **Context API** lets you share data (like user info) across your app without passing it through every component.
- You create a context, provide it at the top level, and use it wherever you need.
- This project demonstrates that with a simple login/profile example.

---

**This makes your code cleaner, easier to manage, and avoids the headache of prop drilling!**
