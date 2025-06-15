import { useEffect, useState } from 'react';
import './App.css'
import authServices from './appwrite/auth';
import {useDispatch} from 'react-redux';
import {login, logout} from './store/authSlice.js'
import {Header, Footer} from './components/index.js'
import { Outlet } from 'react-router-dom';


function App() {
  //when data will fetch the appwrite , it may take time -> then will will show loading 
  const  [loading, setLoading ] = useState(true);
  
  const dispatch = useDispatch()
  useEffect(()=>{

      //if we get userData , we will set the login status as an active(true) in redux store, otherwise false
      authServices.getCurrentUser()
      .then((userData) =>{
          //some time when user is not present
          //then it returns error object which is non-serialisable(can't pass to the redux store)
          if (userData && userData.$id) {
          // Only keep serializable fields
          const safeUserData = {
            $id: userData.$id,
            email: userData.email,
            name: userData.name,
            // ...other plain fields
          };
          dispatch(login(safeUserData));
        } else {
          dispatch(logout());
        }
      })
      .finally( () => {
        setLoading(false)
      })
      
  }, [])


  return (!loading) ? (
  
    <div className="min-h-screen flex flex-wrap coneent-between bg-gray-400">
      <div className="w-full block">
        <Header/>
        <main>
          <Outlet/>
        </main>
        <Footer/>
      </div>
    </div>
  
  ): null
  
}

export default App
