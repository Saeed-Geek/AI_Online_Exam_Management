import Arrowdown from '@/components/icons/arrowdown'
import Button from '@/components/ui/Button'
import Search_Input from '@/components/ui/Search'
import React, { memo } from 'react'
const TableHeader = () => {
  return (
      <div className="max-w-[303px] md:max-w-full top-tab flex flex-col gap-6 md:gap-none md:flex-row md:justify-between md:items-center p-6">
                 <div className="md:w-[191px]">
                   <Search_Input showShortcut={false} className='!px-3 !py-2' />
                 </div>
                 <ul className=" flex flex-col md:flex-row  gap-3">
                 <li><Button variant='secondary' className='!mt-0 !px-3 !py-2 h-full' label='Categories Display' rightIcon={<Arrowdown />} /></li>
                 <li><Button variant='secondary' className='!mt-0 !px-3 !py-2' label='Certificate Name' rightIcon={<Arrowdown />} />
   </li>
             <li><Button variant='secondary' label='Certificate Type' className='!mt-0 !px-3 !py-2 ' rightIcon={<Arrowdown />} />
   </li>
               </ul>
               </div>
  )
}

export default TableHeader