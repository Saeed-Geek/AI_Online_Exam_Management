import Arrowleft from '@/components/icons/Arrowleft'
import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import MessageField from '@/components/ui/MessageField'
import React, { useState } from 'react'
import Image from 'next/image'
import Switch from '@/components/ui/Switch'
import Arrowup from '@/components/icons/Arrowup'
import { useDispatch } from 'react-redux'
import { courseAction } from '@/components/store'
const steps = [
  "Step 1 : Basic Information",
  "Step 2 : Add questions",
  "Step 3 : Customized settings",
  "Step 4 : Finish",
];
const Create_new_exam = () => {
    const dispatch = useDispatch();

  return (<>
  
  <main>
       <div className="bottom p-6 flex flex-col gap-6 min-h-screen  ">
               <h1 className="large-bold text-[var(--color-Text-primary)] mb-4 md:hidden flex items-center gap-3"><Arrowleft />Create An Exam</h1>
              
              <div className="flex flex-col gap-6 bg-[var(--color-Background-bg-secondary)] max-w-[790px] mx-auto border border-[var(--color-Border-border-primary)] p-4 rounded-2xl">
                 <div className=" rounded-2xl  flex flex-col gap-6">
                   <InputField label='Title of Exam' placeholder='Please allow up to 80 characters for the test title.' className='placeholder:text-base placeholder:text-[var(--color-Text-secondary)]' />
                   <ul className="flex flex-col gap-6 md:flex-row md:gap-0 md:items-end md:justify-between md:gap-6 ">
                    <li className='md:w-[588px]' ><InputField label='Exam Category' value='Default category' className=' placeholder:font-normal placeholder:text-base  placeholder:text-[var(--color-Text-secondary)] placeholder:leading-5 placeholder:line-clamp-1' /></li>
                    <li><Button  variant='secondary' label='Select category' className='border border-[var(--color-Border-border-pink)] !text-[#9971f0] !mt-0 !py-[10px] !px-3' /></li>
                   </ul>

               </div>
                
                    <h1 className="medium-regular text-[var(--color-Text-secondary)] flex items-center gap-3"><Switch />Hide: will not be displayed on your 
homepage </h1>
              <button className="flex text-[#804EEC] items-center justify-start gap-3 large-medium">
                Advanced Settings
                <Arrowup /> 
                </button>  
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-6">
                <h1 className='inline-flex items-center gap-0.5 text-sm font-medium  leading-4 text-[var(--color-Text-primary)]' >Change  Cover</h1>
                <div className="border border-[var(--color-Border-border-focused)] border-dashed bg-[var(--color-Background-bg-primary)] rounded-2xl flex flex-col items-center justify-center gap-6 px-[24px] py-[30px] ">
                    <Image src="/images/img_upload.png" alt="cover"  width={60} height={49}/>
                  <div className="flex flex-col items-center gap-3 text-center">
                                      <p className='medium-medium text-[var(--color-Text-primary)]'>Click or Drop your picture here, or <span className='text-[var(--color-Border-border-pink)]'>Browse</span></p>
                  <p className='small-regular text-[var(--color-Text-secondary)]'>Recommended image size: 1080 x 780 pixels Accepted image formats: JPG, PNG.</p>
                  </div>               
                </div>
              </div>
            </div>
            <InputField label='Keywords' placeholder='Keywords separated by commas' className='placeholder:text-[var(--color-Text-secondary)]' />
              <MessageField label='Description' placeholder='Click for more info' maxLength={250} className='h-[171px]' />
              </div>
              
           </div>
            <ul className="bg-[var(--color-Background-bg-secondary)] p-6  flex flex-col gap-3 md:flex-row md:justify-end">
                               <li  className='md:w-[99px] h-[36px]'><Button variant='secondary' label='Cancel' className='!mt-0'  onClick={()=>dispatch(courseAction.toggle({val:false}))} /></li>
                              <li className='md:w-[132px] h-[36px]'> <Button variant='primary' label='Continue' className='!mt-0' onClick={()=>dispatch(courseAction.increment())} /></li>
                           </ul>
  </main>
  </>
  )
}

export default Create_new_exam