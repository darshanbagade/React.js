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