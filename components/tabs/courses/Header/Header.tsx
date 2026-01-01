import UploadIcon from '@/components/icons/UploadIcon'
import Button from '@/components/ui/Button'
import React, { memo } from 'react'

const Header = () => {
  return (
     <main className="min-w-0 flex-1 pb-6 ">
        <div className="top md:flex md:justify-between md:items-center">
            <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Courseware</h1>
            <div className="md:w-[120px]">
            <Button variant='primary' className='md:mt-0'  label='Upload' leftIcon={<UploadIcon />} />
            </div>
        </div>
    
  
    </main >
  )
}

export default memo(Header)