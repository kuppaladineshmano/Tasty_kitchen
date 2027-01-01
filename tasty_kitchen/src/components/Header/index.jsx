import './index.css'
import {useState} from 'react'
import tasty_kitchen_logo from '../../assets/tasty_kitchen_logo.png'
import { IoMenuSharp } from "react-icons/io5";
import {Link} from 'react-router'
import { IoIosCloseCircle } from "react-icons/io";
import Cookies from 'js-cookie'
import {Navigate,useNavigate} from 'react-router'

const Header=()=>{
    const navigate = useNavigate()
    const [showMenu,setShowMenu]=useState(false)
    const onClickMenu=()=>{
        setShowMenu(prevState=> !prevState)
    }
    const onClickClose=()=>{
        setShowMenu(false)
    }
    const onClickLogOut=()=>{
        Cookies.remove("jwt_token")
        navigate("/login",{replace:true})

    }
    const jwtToken = Cookies.get("jwt_token")
    if(jwtToken === undefined){
        return <Navigate to="/login" replace/>
    }
    return(
        <>
        <div className='header-bg-container flex p-3 h-[64px] w-100 justify-between bg-[#F8FAFC]'>
            <div className='logo-container flex gap-2'>
                <img className='w-[39px] h-8  top-4 left-6 absolute opacity-100 ' src={tasty_kitchen_logo} />
                <h1 className='font-dm font-dm font-bold text-base text-[#F7931E] w-[118px] h-6 absolute top-5 left-[71px] leading-6 tracking-normal self-center'>Tasty Kitchens</h1>
            </div>
            <button className='w-6 h-6 top-5 right-6 absolute' onClick={onClickMenu} type='button'><IoMenuSharp className="w-full h-full"/></button>

        </div>
        {showMenu && 
            <div className='menu-container flex justify-between ml-[24px] mb-[24px]'>
                <div className='flex gap-5' >
                    <Link to="/" className='font-roboto text-base w-[42px] mt-5 h-[26px] font-medium'>Home</Link>
                    <Link to="/cart" className='font-roboto text-base w-[42px] mt-5 h-[26px] text-[#F7931E] font-medium'>Cart</Link>
                    <button className='bg-[#F7931E] w-[73px] h-8 flex gap-2 rounded-lg mt-4 py-2 px-4 rotate-0 opacity-100 text-white font-inter font-medium text-xs leading-4 tracking-normal' onClick={onClickLogOut} type='button'>Logout</button>
                </div>
                <button type='button' className='w-6 h-6 mx-6 mt-5 ' onClick={onClickClose}><IoIosCloseCircle className='w-full h-full' /></button>
            </div>}
        </>
    )
}
export default Header