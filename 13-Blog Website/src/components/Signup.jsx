import react,{useState} from 'react'
import authServices from '../appwrite/auth';
import {login as authLogin} from '../store/authSlice';
import {Input, Button, Logo} from './index'
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { useRef } from 'react';
function Signup(){
    const inputRef = useRef()
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {register, handleSubmit} = useForm();
    const [error, setError] = useState("")
    
    const signup = async function(data){
        console.log(data)
        setError("")
        try {
            const session = await authServices.createAccount(data);
            console.log(session);
            
            // if(session){
            //     const userData = await authServices.getCurrentUser()
            //     if(userData) dispatch(authLogin(userData))
            //     navigate('/')
            // }
        } catch (error) {
            // setError(error.message)
            setError(error.message)
        }
    }

    return (
        <div className="flex items-center justify-center">
            <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
                <div className="mb-2 flex justify-center">
                    <span className="inline-block w-full max-w-[100px]">
                        <Logo width="100%" />
                    </span>
                </div>
                <h2 className="text-center text-2xl font-bold leading-tight">Sign up to create account</h2>
                <p className="mt-2 text-center text-base text-black/60">
                    Already have an account?&nbsp;
                    <Link
                        to="/login"
                        className="font-medium text-primary transition-all duration-200 hover:underline"
                    >
                        Sign In
                    </Link>
                </p>
                {error && <p className="text-red-600 mt-8 text-center">{error}</p>}


                {/* //Sigup form */}
                <form onSubmit = {handleSubmit(signup)} >
                    <div className='space-y-5'>
                        {/* //Full name input box */}
                        <Input
                        label = "Full Name:"
                        type= "text"
                        placeholder = "Enter your name"
                        
                        {...register("name" ,{
                            required : true
                        })}
                        
                        />
                        {/* //Email Input box */}
                        <Input
                        label = "Email : "
                        type = "email"
                        placeholder = "Enter your email"
                        
                        {...register("email",{
                            required : true,
                            validate : {
                                matchPattern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                "Email address must be a valid address",
                            }
                        })} 
                        
                        />

                        {/* //Password Input box */}
                        <Input
                        label = "Password :"
                        type = "password"
                        placeholder = "Enter your Password"
                        
                        {...register("password", {
                            required : true,
                            validate : {
                                matchPattern : (value) => /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/.test(value) || "Password must contain at least 8 character,1 uppercase, 1 lowercase letter,1 number and 1 special characters"
                            }
                        })}
                        
                        />
                        <Button type='submit' className = "w-full focus:outline-2 focus:outline-offset-1 focus:outline-blue-500">
                            Create Account
                        </Button>

                    </div>
                </form>
            </div>

        </div>
    )
}


export  default Signup;