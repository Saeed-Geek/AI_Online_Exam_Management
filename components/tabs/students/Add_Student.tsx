import Cross from '@/components/icons/Cross'
import InputField from '@/components/ui/InputField'
import React from 'react'
import Image from 'next/image'
import Button from '@/components/ui/Button'
import SelectField from '@/components/ui/SelectField'
import Plus from '@/components/icons/Plus'
import Smallbutton from '@/components/ui/Smallbutton'
import SmallCross from '@/components/icons/SmallCross'
import { useDispatch, useSelector } from 'react-redux'
import { courseAction } from '@/components/store'
const Add_Student = () => {
   
    
    const dispatch = useDispatch();
  return (<>
  
  <main className='max-w-[587px] bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] overflow-hidden rounded-2xl  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
        <ul className='flex justify-between items-center p-6'>
            <li><h1 className='heading-h5 text-[var(--color-Text-primary)]'>Add New Students</h1></li>
            <li className="flex items-center gap-3 text-lg font-medium text-[var(--color-Text-primary)] pb-[10px]" >
                            <Smallbutton variant='secondary' icon={<SmallCross />} className='!rounded-full w-10 h-10 !bg-[var(--color-Background-bg-primary)]' onClick={()=>dispatch(courseAction.toggle({val:false}))} />
                    </li>
        </ul>
       <div className="flex flex-col gap-6 p-6">
         <ul className="flex flex-col md:flex-row md:items-end  gap-4">
            <li className='md:flex-1'><SelectField label='Group' value='Add New' options={["New 1", "New 2","New 3","New 4","New 5"]} /></li>
           <li className='md:w-[108px]'> <Button variant='primary' label='Select' className='!mt-0 !py-2 !px-3' /></li>
            
         </ul>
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
        
            </div>
            <div className="flex flex-col gap-4">
                <InputField label='Student Name' placeholder='Enter name..' />
                <InputField label='Department' placeholder='Enter department' />
            </div>
           <Button variant='primary' label='Add New Field' leftIcon={<Plus />} className='!mt-0 md:!w-[188px] ' />
        </div>
       </div>
         <div className="bg-[var(--color-Background-bg-secondary)] shadow-[0px_-5px_40px_0px_rgba(0,0,0,0.10)] border-t border-[var(--color-Border-border-primary)] p-6">
            <ul className='flex flex-col md:flex-row md:justify-end gap-3'>
                <li className='md:w-[99px] h-[36px]'><Button variant='secondary' label='Cancel' className='!mt-0 !px-3 !py-2  '/></li>
                <li className='md:w-[132px] h-[36px]'><Button variant='primary'  label='Save' className='!mt-0 !px-3 !py-2'/></li>
            </ul>
        </div>
    </main> 
    </>
  )
}

export default Add_Student
