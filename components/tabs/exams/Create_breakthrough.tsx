'use client'
import Arrowleft from '@/components/icons/Arrowleft'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import InputField from '@/components/ui/InputField'
import Search_Input from '@/components/ui/Search'
import Radio from '@/components/ui/Radio'
import React from 'react'
import  Hamburger  from '@/components/icons/Hamburger'
import Delete from '@/components/icons/Delete'
import Switch from '@/components/ui/Switch'
import MessageField from '@/components/ui/MessageField'
import { courseAction } from '@/components/store'
import { useDispatch } from 'react-redux'

const Create_breakthrough = () => {
  const dispatch = useDispatch();

  return  <>
      <div className="p-6 flex flex-col md:flex-row gap-4 min-h-screen ">
  {/* Title */}
  <h1 className="large-bold flex items-center gap-3 text-[var(--color-Text-primary)] mb-4 md:hidden">
    <Arrowleft /> Create Breakthrough
  </h1>

    <div className="pa bg-[var(--color-Background-bg-secondary)]  border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden p-4 w-[950px]">
        <div className="top flex flex-col gap-6">
            <div className="flex flex-col gap-4">
                <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Add prize Quiz Questions</h1>
                <p className='small-regular text-[var(--color-Text-secondary)]'>Randomly will select 0 questions from 1 categories. (Questions that already in the exam will no show in the category list)</p>
            </div>
            <ul className="w-full flex items-center border border-[var(--color-Border-border-primary)] rounded-lg justify-between">
                <li className='flex items-center gap-3 p-3'><Hamburger /><h1 className='medium-regular'>Category: All Questions</h1></li>
                <li><h1 className='text-[var(--color-Text-primary)] p-3'>Multiple choice<span className='text-[var(--color-Text-tertiary)]'>(2Questions)</span></h1></li>
                <li className='flex items-center gap-3'><p className='text-[var(--color-Text-primary)] p-3'>Select</p><div className="w-[94px]">
                    <InputField value="1"  className='px-0 !py-2' /></div></li>
                <li><h1 className='medium-regular text-[var(--color-Text-primary)] p-3'>Questions</h1></li>
                <li><Delete color='var(--color-Badge-orange)'  /></li>
            </ul>
            <div className="w-[280px]">
                           <Button variant='secondary' label='Add test question Qualification' className='button-button !mt-0'  />
            </div>
            <h1 className='heading-h5 text-[var(--color-Text-primary)]'>The Order of randomly selected question</h1>
            <ul className="flex flex-col gap-4 w-full">
                <li ><h1 className='flex items-center gap-2 small-regular'><span><Radio /></span>Arranged by category - same category, displayed in sequence</h1></li>
                <li ><h1 className='flex items-center gap-2 small-regular'><span><Radio /></span>Arranged randomly</h1></li>

            </ul>
        </div>
    </div>
   <div className="bg-[var(--color-Background-bg-secondary)] p-4 border border-[var(--color-Border-border-primary)] rounded-2xl">
    <div className="flex flex-col justify-between h-full">
        <div className="flex flex-col  gap-6  h-[211px]">
        <h1 className='medium-medium'>Current red envelope balance: <span className='text-[#804EEC] large-medium'>0.00</span> dollars</h1>
        <ul className='grid grid-cols-[95px_1fr] gap-2'>
            <li><Button variant='secondary' label='Add Reward' className='!mt-0 !py-2 !px-3 !text-[12px]' /></li>
            <li className='flex items-center gap-2'><p className='x-small-regular txet-[var(--color-Text-secondary)]'>Shipping information for prize collection</p><Switch /></li>
            
        </ul>
    </div>
    <div className="flex flex-col gap-1">
         <label className="text-[var(--color-Text-primary)] text-sm font-medium leading-4">
          Reward statistics:
        </label>
        <div className="self-stretch pl-3 pr-2 pt-2.5 pb-2 bg-[var(--color-Background-bg-primary)] rounded-[10px] shadow-[0px_1px_2px_0px_rgba(21,28,36,0.05)] h-[138px]">
  <textarea
    className="w-full bg-transparent text-[var(--color-Text-secondary)] text-base font-normal font-['Host_Grotesk'] leading-5 outline-none resize-none"
    placeholder="No reward"
  ></textarea>
</div>

    </div>
    </div>
   </div>
    
</div>
<ul className="bg-[var(--color-Background-bg-secondary)] p-6  flex flex-col gap-3 md:flex-row md:justify-end">
        <li className='md:w-[99px] h-[36px]'><Button variant='secondary' label='Cancel' className='!mt-0' onClick={()=> dispatch(courseAction.toggle({val:false}))}/></li>
        <li className='md:w-[132px] h-[36px]'><Button variant='primary' label='Save' className='!mt-0'  onClick={()=>dispatch(courseAction.increment())}/></li>
    </ul>
  </>
}

export default Create_breakthrough