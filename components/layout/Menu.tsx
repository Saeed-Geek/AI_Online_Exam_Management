import React from 'react'
import Main from './Sidebar/Main'
import Management from './Sidebar/Management'
import System from './Sidebar/System'

const Menu = () => {
  return (
    <div className='bg-[var(--color-Background-bg-secondary)] min-h-[50px] border border-[var(--color-Border-border-primary)] rounded-lg p-4 overflow-hidden absolute '>
               <Main />
               <hr  className='border-t border-[var(--color-Border-border-primary)] border-dashed my-4 w-full hidden lg:block'/>
              <Management />
                <hr  className='border-t border-[var(--color-Border-border-primary)] border-dashed my-4 hidden lg:block'/>
              <System />
    </div>
  )
}

export default Menu