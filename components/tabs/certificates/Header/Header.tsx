import Arrowdown from '@/components/icons/arrowdown'
import Plus from '@/components/icons/Plus'
import { certificateAction, courseAction } from '@/components/store'
import Button from '@/components/ui/Button'
import Search_Input from '@/components/ui/Search'
import React, { memo } from 'react'
import { useDispatch } from 'react-redux'


const Header = () => {
  const dispatch = useDispatch();
  return (
        <main className="min-w-0 flex-1 pb-6 ">
           <div className="top md:flex md:justify-between md:items-center">
               <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Certificates</h1>
               <div className="md:min-w-[120px]">
               <Button variant='primary' className='md:mt-0'  label='Add New Certificates' leftIcon={<Plus />} onClick={()=>dispatch(certificateAction.toggle({val:true}))} />
               </div>
           </div>
       </main >
  )
}

export default memo(Header)