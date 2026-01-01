'use client';
import React, { memo } from 'react'
import Button from '../ui/Button'
import Calendar from '../icons/Calendar'
import Search from '../icons/Search'
import Bell from '../icons/Bell'
import Smallbutton from '../ui/Smallbutton'
import Menu from '../icons/Menu'
import Me from './Menu/Menu';
import Arrowdown from '../icons/arrowdown'
import { useSelector } from 'react-redux';

 function Header() {
    const [open, setOpen] = React.useState(false);
  
  return (
    <div className='md:hidden flex justify-between bg-[var(--color-Background-bg-secondary)] items-center px-6 py-4 border-b border-[var(--color-Border-border-primary)]'>
      <div className="l relative">
            <Smallbutton variant='secondary' icon={<Menu  />} onClick={() => setOpen((prev) => !prev)} />
         {open && <Me   />}

      </div>
      <div className="flex items-center justify-center gap-2">
      
        <Smallbutton variant='secondary' icon={<Search  />} />
        <Smallbutton variant='secondary' icon={<Calendar  />} />
        <Smallbutton variant='secondary' icon={<Bell  />} />
        
        <button className='flex items-center justify-center gap-2'>
            <div className="w-8 h-8 relative">
<img className="w-8 h-8 left-0 top-0 absolute rounded-3xl" src="/images/avat_1.png" />
</div>
        <div className="">
            <Arrowdown />
        </div>
        </button>
      </div>
    </div>
  )
}

export default memo(Header)
