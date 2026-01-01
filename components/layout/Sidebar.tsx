'use client'
import React,{memo, useEffect, useState} from 'react'
import Smallbutton from '../ui/Smallbutton'
import Logo from '../ui/Logo'
import Squarearrow from '../ui/squarearrow'
import Search_Input from '../ui/Search'
import  Home  from '../icons/Home'
import Tag from '../icons/Tag'
import Notebook from '../icons/Notebook'
import Question from '../icons/Question'
import Student from '../icons/Student'
import Database from '../icons/Database'
import Stat from '../icons/Stat'
import Cert from '../icons/Cert'
import Document from '../icons/document'
import Settings from '../icons/Settings'
import Help from '../icons/Help'
import Arrowdown from '../icons/arrowdown'
import Arrowup from '../icons/Arrowup'
import { useRouter, useSearchParams } from 'next/navigation'
import { MdOutlineLightMode } from "react-icons/md";
import { MdOutlineDarkMode } from "react-icons/md";


import Profileplus from '../icons/Profileplus'
import { removeToken } from './auth'
import Link from 'next/link'
import Header from './Sidebar/Header'
import Search from './Sidebar/Search'
import Main from './Sidebar/Main'
import { toggleTheme } from './use-theme'
import Management from './Sidebar/Management'
import System from './Sidebar/System'
   
const Sidebar = () => {

  return (
    <div  className='hidden   bg-[var(--color-Background-bg-primary)] p-5 min-h-screen md:flex md:flex-col  md:items-start'>  
      
        <Header  />
      <hr  className='border-t border-[var(--color-Border-border-primary)] border-dashed my-5 w-full hidden lg:block'/>
   
       <Search />

       <Main />
     
       <hr  className='border-t border-[var(--color-Border-border-primary)] border-dashed my-4 w-full hidden lg:block'/>
      
      <Management />
        <hr  className='border-t border-[var(--color-Border-border-primary)] border-dashed my-4 hidden lg:block'/>
     
      <System />
   
    
    </div>
  )
}

export default memo(Sidebar)
