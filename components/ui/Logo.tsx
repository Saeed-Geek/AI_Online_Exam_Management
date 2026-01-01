import React from 'react'
import Smallbutton from './Smallbutton'
import Star_Logo from '../icons/Star_Logo'
const Logo = () => {
  return (
    <div className='flex items-center  gap-[10px]'>
      <Smallbutton variant='primary' icon={<Star_Logo />} className='p-3 w-5 h-5 lg:w-11 lg:h-11'/>
      <h1 className='large-semi-bold text-[var(--color-Text-primary)] hidden lg:block'>Tabor Study</h1>
    </div>
  )
}

export default Logo
