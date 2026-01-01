import Cross from '@/components/icons/Cross'
import InputField from '@/components/ui/InputField'
import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import Image from 'next/image'
import Button from '@/components/ui/Button'
import SelectField from '@/components/ui/SelectField'
import { useDispatch, useSelector } from 'react-redux'
import { courseAction } from '@/components/store'
import { RootState } from '@reduxjs/toolkit/query'


const Add_Surveys = () => {
    
    const dispatch = useDispatch();


  return (<>
   <div  className='max-w-[587px] inset-0 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] overflow-hidden rounded-2xl top-[50%] left-[50%]  translate-x-[-50%]  my-24 relative '>
        <ul className='flex justify-between items-center p-6'>
            <li><h1 className='heading-h5 text-[var(--color-Text-primary)]'>Add New Surveys</h1></li>
            <li className='cursor-pointer' onClick={()=>dispatch(courseAction.toggle({val:false}))}><Cross  /></li>
        </ul>
       <div className=" flex flex-col gap-6 p-6">
         <InputField label='Questionaire info' placeholder='Questionnaire Table' />
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
                <h1 className='inline-flex items-center gap-0.5 text-sm font-medium  leading-4 ' >Photo  </h1>
            <div className="border border-[var(--color-Border-border-focused)] border-dashed bg-[var(--color-Background-bg-primary)] rounded-2xl flex flex-col items-center justify-center gap-6 px-[24px] py-[30px] ">
                <Image src="/images/img_upload.png" alt="cover"  width={60} height={49}/>
                <div className="flex flex-col items-center gap-3 text-center">
                                    <p className='medium-medium text-[var(--color-Text-primary)]'>Click or Drop your picture here, or <span className='text-[var(--color-Border-border-pink)]'>Browse</span></p>
                <p className='small-regular text-[var(--color-Text-secondary)]'>Recommended image size: 1080 x 780 pixels Accepted image formats: JPG, PNG.</p>
                </div>               
            </div>
        </div>
        <ul className='flex'>
            <li className='w-[162px]'><Button variant='primary' label='Submit' className='!mt-0' /></li>
        </ul>
            </div>
            <div className="flex flex-col gap-4">
                <SelectField label='Form Component' value='Form Component' options={["Form 1", "Form 2","Form 3","Form 4","Form 5"]} />
                <SelectField label='Form Settings' value='Form Settings' options={["Form 1", "Form 2","Form 3","Form 4","Form 5"]} />
                <SelectField label='Overall Appearance setting' value='Appearance setting' options={["Form 1", "Form 2","Form 3","Form 4","Form 5"]} />
            </div>
           
        </div>
       </div>
         <div className="bg-[var(--color-Background-bg-secondary)] shadow-[0px_-5px_40px_0px_rgba(0,0,0,0.10)] border-t border-[var(--color-Border-border-primary)] p-6">
            <ul className='flex justify-end gap-3'>
                <li className='w-[99px] h-[36px]'><Button variant='secondary' label='Cancel' className='!mt-0 !px-3 !py-2  ' onClick={()=>dispatch(courseAction.toggle({val:false}))}/></li>
                <li className='w-[132px] h-[36px]'><Button variant='primary'  label='Save' className='!mt-0 !px-3 !py-2'/></li>
            </ul>
        </div>
    </div>
 </> )
}

export default Add_Surveys
