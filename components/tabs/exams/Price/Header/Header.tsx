import Plus from '@/components/icons/Plus'
import Button from '@/components/ui/Button'
import React, { memo } from 'react'

const Header = ({setShowCreateExam}:any) => {
  return (
    
     <div className="top md:flex md:justify-between md:items-center">
                <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Price Quizzes</h1>
                <div className="md:w-[220px]">
                <Button variant='primary' className='md:mt-0'  label='Add New Price Quiz' leftIcon={<Plus />}  onClick={() => setShowCreateExam(true)}
 />
                </div>
            </div>
             
  )
}

export default memo(Header)
