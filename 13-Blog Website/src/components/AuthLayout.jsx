import React, {useState, useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

 export default function Protected({children , authentication = true }) {
    
    // authentication = false, it means "do not apply authentication". And when 
    // authentication = true, it means "apply authentication".
    
    
    const navigate = useNavigate() 
    const [loader, setLoader] = useState(true)
    const authStatus = useSelector(state => state.auth.status)
    useEffect(()=>{

        //Simple approach
        // if(authStatus){
        //     navigate("/")
        // }else if(!authStatus){
        //     navigate('login')
        // }


        //TODO -> Revise
        if(authentication && authStatus !== authentication){
            navigate('/login');
        }else if(!authentication && authStatus !== authentication){
            navigate('/')
        }
        setLoader(false)
    }, [authStatus, authentication, navigate ])

    return loader ? <h1>Loading</h1> :  <>{children}</>
}

