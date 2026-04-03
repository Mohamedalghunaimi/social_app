import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { FaStar } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { context } from './Provider';

const Login = () => {
    const {user,setUser} = useContext(context)
    const [state,setState] = useState("login")
    const [username,setUsername] = useState("")
    const [fullname,setFullname] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState('')
    const nav = useNavigate()
    const registerOrlogin = async(e)=> {
        e.preventDefault()
        try {
            if(state!=="login") {
                axios.defaults.withCredentials =true
                const {data}= await axios.post("http://localhost:5000/api/auth/register",{
                    username,email,fullname,password
                })
                if(data&&data.success) {
                    toast.success(data.message)
                    setState("login")
                }else {
                    toast.error(data.message)
                }
            } else {
                axios.defaults.withCredentials =true
                const {data}= await axios.post("http://localhost:5000/api/auth/login",{
                    email,password
                })  
                if(data&&data.success) {
                    setUser(data.user)
                    nav("/")
                }else {
                    toast.error(data.message)
                }          
            }
        } catch (error) {
            
        }
    }

    return (
    <div className='h-screen w-[100%] bg-blue-50'>
        <div className='container mx-auto px-[5px] sm:px-[0] gap-[10px] py-[20px] flex flex-col h-[100%]'>
            <div>
                <img className='' src={assets.logo} alt='' />
            </div>
            <div className='flex-1 items-center gap-[5px] flex justify-center  sm:justify-between flex-wrap '>
                <div className=' capitalize flex flex-1 flex-col min-w-[200px] gap-[10px]'>
                    <div className=' flex items-center justify-center sm:justify-start gap-[10px]'>
                        <img className=' w-[100px] h-[50px]' src={assets.group_users} alt='' />
                        <div className=' flex flex-col'>
                            <div className=' flex gap-[5px]'>
                                {
                                    Array(5).fill(0).map(()=> (
                                        <span className=' text-orange-500'>
                                            <FaStar/>
                                        </span>
                                    ))
                                }
                            </div>
                            <p className=' font-semibold'>used by +12k developers</p>
                        </div>
                    </div>
                    <h1 className=' text-2xl lg:text-5xl font-bold text-blue-950 text-center sm:text-left'>more than just friends truly connect</h1>
                    <p className=' text-lg lg:text-2xl font-semibold text-blue-900 text-center sm:text-left'>connect with global community on pingup</p>
                </div>
                <div className=' bg-white p-[15px] capitalize shadow-lg rounded-xl flex flex-col gap-[20px] w-[90%] sm:w-[400px]'>
                    <h1 className=' text-center font-bold text-xl'>{state}</h1>
                    <form className='w-[100%]' action={"http://localhost:5000/api/auth/google"}>
                        <button type='submit' className=' w-[100%] flex justify-center items-center gap-[5px] p-[10px] px-[20px] border-[1px] border-gray-300 rounded-full'>
                            <span>
                                <FcGoogle/>
                            </span>
                            <p className=' capitalize'>
                                {state} with google
                            </p>
                        </button>
                    </form>
                    <form className=' flex flex-col gap-[15px]'>
                        {state!=="login"&&
                        <>
                        <input value={fullname} onChange={(e)=>setFullname(e.target.value)} type='text' placeholder='fullname' className=' p-[5px] border-[1px] border-gray-300 rounded-lg' />
                        <input value={username} onChange={(e)=>setUsername(e.target.value)}  type='text' placeholder='username'  className=' p-[5px] border-[1px] border-gray-300 rounded-lg'/>
                        </>
                        }
                        <input value={email} onChange={(e)=>setEmail(e.target.value)} type='email' placeholder='email' className=' p-[5px] border-[1px] border-gray-300 rounded-lg'/>
                        <input value={password} onChange={(e)=>setPassword(e.target.value)} type='password' placeholder='password' className=' p-[5px] border-[1px] border-gray-300 rounded-lg' />
                        {
                            state==="login"?<div>
                                i dont't have an account ? <span onClick={()=>setState("sign up")} className=' font-semibold text-sm text-blue-700 cursor-pointer'>click here</span>
                            </div>:<div>
                                i have already account? <span onClick={()=>setState("login")} className=' font-semibold text-sm text-blue-700 cursor-pointer'>click here</span>
                            </div>
                        }
                        <button onClick={registerOrlogin} type='submit' className=' bg-blue-600 text-white capitalize py-[10px] rounded-lg  text-lg  font-semibold'>
                            {state}
                        </button>
                    </form>
                </div>
            </div>
            
        </div>
      
    </div>
  )
}

export default Login
