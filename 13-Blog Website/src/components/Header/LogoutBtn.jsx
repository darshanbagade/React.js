import React from 'react'
import {useDispatch} from 'react-redux'
import authServices from '../../appwrite/auth'
import {logout} from '../../store/authSlice'
function LogoutBtn() {
   
  const dispatch = useDispatch()

  const logoutHandler = () => {

    authServices.logout()
    .then(
      () => dispatch(logout()) //set status : false in redux store
    )
    .catch((err) => {return err})
  }

  return (
    <button classList= 'inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
    onClick={() => logoutHandler() }>Logout</button>
  )
}

export default LogoutBtn