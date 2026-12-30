import './index.css'
import {useState} from 'react'
import tasty_kitchen_logo from '../../assets/tasty_kitchen_logo.png'
import { IoMenuSharp } from "react-icons/io5";

const Header=()=>{
    const [showMenu,setShowMenu]=useState(false)
    const onClickMenu=()=>{
        setShowMenu(prevState=> !prevState)
    }
    return(
        <>
        <div className='header-bg-container flex p-3 h-[64px] justify-between bg-[#F8FAFC]'>
            <div className='logo-container flex gap-2'>
                <img className='w-[39px] h-8  top-4 left-6 absolute opacity-100 ' src={tasty_kitchen_logo} />
                <h1 className='font-dm font-dm font-bold text-base text-[#F7931E] w-[115px] h-6 absolute top-5 left-[71px] leading-6 tracking-normal self-center'>Tasty Kitchen</h1>
            </div>
            <button className='w-6 h-6 top-5 left-[312px] absolute' onClick={onClickMenu} type='button'><IoMenuSharp className="w-full h-full"/></button>

        </div>
        {showMenu && <div className='menu'></div>}
        </>
    )
}
export default Header