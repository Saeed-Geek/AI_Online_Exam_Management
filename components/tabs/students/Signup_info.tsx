import Arrowleft from '@/components/icons/Arrowleft'
import Delete from '@/components/icons/Delete'
import Hamburger from '@/components/icons/Hamburger'
import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import Radio from '@/components/ui/Radio'
import React from 'react'

const Signup_info = () => {
  return (
    <>
      <div className="p-6 flex flex-col gap-6 ">
  {/* Title */}
  <h1 className="large-bold flex items-center gap-3 text-[var(--color-Text-primary)] mb-4 md:hidden">
    <Arrowleft /> Add New signup
  </h1>

    <div className="pa bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden p-4 h-[752px] md:w-[706px] md:mx-auto">
        <div className="top flex flex-col gap-6">
            <InputField label='Signup Title'  />
            <div className="">
                <h1 className='large-medium'>Registration instructions</h1>
                <p className='small-regular text-[var(--color-Text-secondary)]' >Be sure to check your personal information carefully before submitting your online registration information.</p>
            </div>
            <Button variant='primary' label='Register' className='!mt-0 md:!w-[132px]'  />
            
        </div>
    </div>
   
    
</div>
<ul className="bg-[var(--color-Background-bg-secondary)] p-6  flex flex-col gap-3 md:flex-row md:justify-end">
        <li className='md:w-[99px] h-[36px]'><Button variant='secondary' label='Cancel' className='!mt-0'/></li>
        <li className='md:w-[132px] h-[36px]'><Button variant='primary' label='Save' className='!mt-0' /></li>
    </ul>
  </>
  )
}

export default Signup_info