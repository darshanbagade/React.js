import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from 'react-redux';
import store from './store/store.js'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Protected from './components/AuthLayout.jsx';//AuthLayout
import {
    AddPost,
    AllPosts, 
    EditPost,
    Home,
    Login,
    Post,
    Signup
} from './pages/index.js'
const router = createBrowserRouter([
  {
    path:'/',
    element : <App/>,
    children:[
      {
        path : '/',
        element : <Home/>
      },
      {
        path : '/login',
        element : <Login/>
      },
      {
        path : '/signup',
        element : (
          //AuthLayout
          <Protected authentication={false}>
            <Signup/>
          </Protected>
        )
      },
      {
        path : '/all-posts',
        element : (
          //AuthLayout
          <Protected authentication>
            <AllPosts/>
          </Protected>
        )
      },
      {
        path : '/add-post',
        element : (
          //AuthLayout
          <Protected authentication>
            <AddPost/>
          </Protected>
        )
      },
      {
        path : '/edit-post/:slug',
        element : (
          //AuthLayout
          <Protected authentication={true}>
            
            <EditPost/>
          </Protected>
        )
      },
      {
        path : '/post/:slug',
        element : <Post/>
      }

    ]
  }
])



createRoot(document.getElementById('root')).render(
  <Provider store = {store}>
    <RouterProvider router={router}/>
  </Provider>,
)
