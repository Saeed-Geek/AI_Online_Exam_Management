import React from 'react'
import Main from '../Menu/Main'
import Management from '../Menu/Management'
import System from '../Menu/System'
import  Cross  from '@/components/icons/Cross'

const Menu = () => {
  return (
    <div className='bg-[var(--color-Background-bg-secondary)] min-h-[50px] border border-[var(--color-Border-border-primary)] rounded-lg p-4 overflow-hidden absolute z-20'>
             
               <Main />
               <hr  className='border-t border-[var(--color-Border-border-primary)] border-dashed my-4 w-full '/>
              <Management />
                <hr  className='border-t border-[var(--color-Border-border-primary)] border-dashed my-4 w-full'/>
              <System />
    </div>
  )
}

export default Menu