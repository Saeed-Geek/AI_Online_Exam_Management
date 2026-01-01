import React, { memo } from 'react'
import Arrowleft from '../icons/Arrowleft'
import Smallbutton from './Smallbutton'
import Left from '../icons/Left'
import Right from '../icons/Right'
import Arrowup from '../icons/Arrowup'
import Button from './Button'
import Chip from './Chip'

const Pagination = () => {
  return (
   <div className="w-full p-4 bg-[var(--color-Background-bg-secondary)] flex flex-col gap-2.5">
  <div className="flex justify-between items-center w-full">
    
    
    <div className="flex items-center gap-6">
      
      
      <Smallbutton variant='secondary' icon={<Left />} />

    
      <div className="flex items-center gap-1">
        <Chip label="1" className='w-8 h-8' bgColor='bg-[var(--color-Background-bg-secondary-hover)]' textColor="text-[var(--color-Text-primary)]" borderColor='border-[var(--color-Border-border-secondary)]'/>

        <Chip label="2" className='w-8 h-8 border-none' bgColor='' textColor="text-[var(--color-Text-primary)]" borderColor=''/>        
        <button className="w-8 h-8 flex items-center justify-center text-sm font-medium text-[var(--color-Text-primary)]">3</button>
        <button className="w-8 h-8 flex items-center justify-center text-sm font-medium text-[var(--color-Text-primary)]">...</button>
        <button className="w-8 h-8 flex items-center justify-center text-sm font-medium text-[var(--color-Text-primary)]">10</button>
      </div>

  
           <Smallbutton variant='secondary' icon={<Right />} />


    </div>

    
    <div className="flex items-center gap-4">
      <span className='x-small-medium text-[var(--color-Text-secondary)]'>
        Showing 1 to 8 of 50 entries
      </span>

        <Button
        variant="secondary"
        size='Small'
        className="!w-[95px] !mt-0"
        label="Show 8"
        rightIcon={<Arrowup  />}
        />
    </div>

  </div>
</div>

  )
}

export default memo( Pagination);
