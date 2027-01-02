import './index.css'
import login_mobile_logo from '../../assets/login_mobile_logo.png'
import { useState} from 'react'
import Cookies from 'js-cookie'
import {useNavigate,Navigate} from 'react-router'
import tasty_kitchen_logo from '../../assets/tasty_kitchen_logo.png'
import login_image from '../../assets/login_image.jpg'

const Login =()=>{
    const navigate= useNavigate()
    const [username,setUserName] = useState("")
    const [password,setPassword] = useState("")
    const [error_msg,setErrorMsg] = useState("")
    const onChangeUserName=(event)=>{
        setUserName(event.target.value)
    }
    const onChangePassword=(event)=>{
        setPassword(event.target.value)
    }
    const onSubmitForm=(event)=>{
        event.preventDefault()

        const checkValidPassword = async()=>{
            const userDetails={username,password}
            const apiUrl = "https://apis.ccbp.in/login"
            const options={
                method:"POST",
              
                body:JSON.stringify(userDetails)
            }
            
            try {
                const response = await fetch(apiUrl, options)
                const data = await response.json()
                if (response.ok) {
                    Cookies.set("jwt_token",data.jwt_token,{expires:30})
                    navigate("/", {replace:true})
                    
                } else {
                    setErrorMsg(data.error_msg)
                }
            } catch (error) {
                setErrorMsg("API Error:", error.message)
            }
        }
        checkValidPassword()

    }
    const renderUserName=()=>{
        return(
            <div className='m-4 mt-6 flex flex-col'>
                <label className='w-[66px] h-[16px] font-dm font-bold text-[12px] leading-[16px] uppercase' >
                    username
                </label>
                <input type='text' id='userName' className='mt-3 h-[40px] w-full rounded-lg bg-[#E2E8F0]]' value={username} onChange={onChangeUserName}/>
            </div>
        )
    }
    const renderPassword=()=>{
        return(
            <div className='m-4 flex flex-col mt-6'>
                <label className='w-[66px] h-[16px] font-dm font-bold text-[12px] leading-[16px] uppercase' >
                    Password
                </label>
                <input type='password' id='passweord' className='mt-3 h-[40px] w-full rounded-lg bg-[#E2E8F0]' value={password} onChange={onChangePassword}/>
            </div>
        )
    }
    const jwtToken = Cookies.get("jwt_token")
    if(jwtToken !== undefined){
        return <Navigate to="/" replace />
    }

    return (
        <div className='flex min-h-screen flex-col md:flex-row'>
            <div className='flex min-h-screen w-full md:w-1/2 items-center justify-center'>
                <div className='w-full max-w-[450px] bg-[#FEFEFF] p-5 shadow-sm md:rounded-lg'>
                    <div className='hidden md:flex flex-col justify-center'>
                        <img src={tasty_kitchen_logo} className='w-[39px] h-8 self-center' alt=""/>
                        <h1 className='font-dm font-bold text-base text-[#F7931E] self-center'>Tasty Kitchens</h1>

                    </div>
                    <div className='flex justify-between  md:hidden'>
                        <h1 className='self-end font-dm font-medium text-2xl leading-8 tracking-normal text-center align-middle ml-4 pl-3'>Login</h1>
                        <img src={login_mobile_logo} className="h-auto w-full max-w-[387px]"/>
                    </div>
                    <form className='mt-6' onSubmit={onSubmitForm}>
                        {renderUserName()}
                        {renderPassword()}
                        <p className='text-[#EF4444] text-[12px] ml-4'>{error_msg}</p>
                        <div className='text-center mx-4 mt-8'>
                            <button type="submit" className='w-full h-[40px] rounded-lg bg-[#F7931E] font-dm font-bold text-white text-[14px]'>
                                Login
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <img src={login_image} className='hidden object-cover w-1/2 h-screen md:block' />
        </div>

    )
    }
    export default Login