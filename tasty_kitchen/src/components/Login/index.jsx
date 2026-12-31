import './index.css'
import login_mobile_logo from '../../assets/login_mobile_logo.png'
import { useState} from 'react'
import Cookies from 'js-cookie'
import {useNavigate,Navigate} from 'react-router'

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
                <input type='text' id='userName' className='bg-[#E2E8F0] rounded-lg w-100% mt-3 h-[40px]' value={username} onChange={onChangeUserName}/>
            </div>
        )
    }
    const renderPassword=()=>{
        return(
            <div className='m-4 flex flex-col mt-6'>
                <label className='w-[66px] h-[16px] font-dm font-bold text-[12px] leading-[16px] uppercase' >
                    Password
                </label>
                <input type='password' id='passweord' className='bg-[#E2E8F0] rounded-lg w-100% mt-3 h-[40px]' value={password} onChange={onChangePassword}/>
            </div>
        )
    }
    const jwtToken = Cookies.get("jwt_token")
    if(jwtToken !== undefined){
        return <Navigate to="/" replace />
    }

    return (
        <>
        <div className='flex justify-between'>
            <h1 className='self-end font-dm font-medium text-2xl leading-8 tracking-normal text-center align-middle ml-4 pl-3'>Login</h1>
            <img src={login_mobile_logo} className='w-[387px] h-[387px]'/>
        </div>
        <form className='mt-6 ml-3' onSubmit={onSubmitForm}>
        {renderUserName()}
        {renderPassword()}
        <p className='text-[#EF4444] text-[12px] ml-4'>{error_msg}</p>
        <div className='text-center mx-4 mt-8'>
            <button type="submit" className='w-full h-[40px] rounded-lg bg-[#F7931E] font-dm font-bold text-white text-[14px]'>
                Login
            </button>
        </div>
        </form>
        </>

    )
    }
    export default Login