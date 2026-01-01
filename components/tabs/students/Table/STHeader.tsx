import Plus from '@/components/icons/Plus'
import { courseAction } from '@/components/store'
import Button from '@/components/ui/Button'
import React, { memo } from 'react'
import { useDispatch } from 'react-redux'

const STHeader = () => {
  const dispatch = useDispatch();
  return (
    <main className="min-w-0 flex-1 pb-6  ">
            <div className="top flex flex-col gap-6 md:gap-none  md:flex-row md:justify-between md:items-center">
                <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Signup Forms</h1>
                <ul className="flex flex-col md:flex-row md:items-center gap-4 md:gap-3 ">
                    <li><Button variant='primary' className='!mt-0'  label='Add  New Signup' leftIcon={<Plus />} onClick={()=>dispatch(courseAction.toggle({val:true}))} /></li>
                </ul>
            </div>
          </main>
  )
}

export default memo(STHeader)
