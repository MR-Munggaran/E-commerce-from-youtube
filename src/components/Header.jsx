import React, { useContext, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Navbar from './Navbar'
import { MdMenu, MdClose } from 'react-icons/md'
import { FaOpencart } from 'react-icons/fa'

import logo from "../assets/frontend/assets/logo.svg"
import logout from "../assets/frontend/assets/logout.svg"
import user from "../assets/frontend/assets/user.svg"
import { ShopContext } from '../context/ShopContext'

const Header = () => {
  const [menuOpened, setMenuOpened] = useState(false);

  const toggleMenu = () => setMenuOpened(!menuOpened)

    const {getTotalCartItem} = useContext(ShopContext);
  return (
    <header className='fixed top-0 left-0 m-auto max_padd_container w-full bg-white ring-1 ring-slate-900/5 z-10 '>
      <div className="px-4 flexBetween py-3 max-xs:px-2 ">
        <div className=""><Link><img src={logo} alt="Logo" height={66} width={88} /></Link></div>
        {/* Navbar desktop */}
        <Navbar containerStyle={" hidden md:flex gap-x-5 xl:gap-x-10 text-[15px] font-medium "}/>
        {/* Navbar mobile */}
        <Navbar containerStyle={`${menuOpened ? "flex items-start flex-col gap-y-12 fixed top-20 right-8 p-12 bg-white rounded-3xl shadow-md w-64 text-[16px] font-medium ring-1 ring-slate-900/5 transition-all duration-300 " : 
          "flex item-start flex-col gap-y-12 fixed top-20  p-12 bg-white rounded-3xl shadow-md w-64 text-[16px] font-medium ring-1 ring-slate-900/5 transition-all duration-300 -right-[100%]"}`}/>
          {/* Button */}
        <div className="flexBetween sm:gap-x-2 bold-16">
          {!menuOpened ? (<MdMenu className='md:hidden cursor-pointer hover:text-secondary mr-2 p-1 ring-1 ring-slate-900/30 h-8 w-8 rounded-full' onClick={toggleMenu}/>) : 
          (<MdClose className='md:hidden cursor-pointer hover:text-secondary mr-2 p-1 ring-1 ring-slate-900/30 h-8 w-8 rounded-full' onClick={toggleMenu}/> )}
          <div className="flexBetween sm:gap-x-6">
            <NavLink to={"cart-page"} className={"flex pl-2"}><FaOpencart className='p-1 h-8 w-8 ring-slate-900/30 ring-1 rounded-full'/><span className="relative flexCenter w-5 h-5 rounded-full bg-secondary text-white medium-14 -top-2">{getTotalCartItem()}</span></NavLink>
            
            {/* <NavLink to={'logout'} className={"btn_secondary_rounded flexCenter gap-x-2 medium-16"}><img src={logout} className='' height={19} width={19}/>Logout</NavLink> */}

            <NavLink to={'login'} className={'btn_secondary_rounded flexCenter gap-x-2 medium-16'}><img src={user} alt='userIcon' height={19} width={19}/>Login</NavLink>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header