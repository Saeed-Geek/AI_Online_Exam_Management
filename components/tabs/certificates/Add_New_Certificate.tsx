'use client'
import Plus from '@/components/icons/Plus'
import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import React from 'react'
import Image from 'next/image'
import ChangeLa from '@/components/icons/changeLayout'
import Smallbutton from '@/components/ui/Smallbutton'
import GridInterface from '@/components/icons/GridInterface'
import Im from '@/components/icons/Image'
import CodeText from '@/components/icons/CodeText'
import TypeText from '@/components/icons/TypeText'
import TypeTwoText from '@/components/icons/TypeTwoText'
import Arrowleft from '@/components/icons/Arrowleft'
import Left from '@/components/icons/Left'
import Cross from '@/components/icons/Cross'
import SmallCross from '@/components/icons/SmallCross'
import LeftReload from '@/components/icons/LeftReload'
import RightLoad from '@/components/icons/RightLoad'
import Delete from '@/components/icons/Delete'
import ActiveRadio from '@/components/ui/ActiveRadio'
import { courseAction } from '@/components/store'
import { useDispatch } from 'react-redux'
const Add_New_Certificate = () => {
    const dispatch = useDispatch();
  return (
     <>
    <main  className=' min-h-screen py-6'>
        
        <div className="flex justify-center w-full">
            <div className="max-w-[692px] w-full bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-lg ">
            <div className="flex justify-between items-center border-b border-[var(--color-Border-border-primary)] p-4">
                <h1 className='large-semi-bold text-[var(--color-Text-primary)]'>Panel</h1>
                <ul className='flex items-center gap-3'>
                    <li><Smallbutton variant='secondary' icon={<LeftReload />} /></li>
                    <li><Smallbutton variant='secondary' icon={<RightLoad />} /></li>
                    <li><Smallbutton variant='secondary' icon={<Delete />} /></li>
                </ul>
            </div>
            <div className="flex flex-col gap-6 p-4 ">
                <div className="flex flex-col gap-4 ">
                    <InputField label='Certificate Name' placeholder='Enter Certificate Name' className='w-full' />
                    <InputField label='Certificate Type' placeholder='Enter Certificate Type' className='w-full' />
                    <ul className='grid grid-cols-2 gap-4 items-end'>
                        <li><InputField value='470 width' label='Canvas Size' /></li>
                        <li><InputField value='470 height'  /></li>

                    </ul>
                </div>
                <div className="">
                     <div className="rounded-xl overflow-hidden flex justify-center bg-[var(--color-Background-bg-primary)] border border-[var(--color-Border-border-primary)] ">
                                    <div className=" w-[450px]  relative">
                                             <div className="bg w-full h-full  relative overflow-hidden">
                                
                                    {/* Gradient Outline Wrapper */}
                                    <Image src="/images/image_3410.svg" width={412} height={145} alt="" />
                                
                                    </div>
                                    </div>
                                    </div>
                </div>
                <div className="flex flex-col gap-[10px]">
                    <h1 className='large-medium text-[var(--color-Text-secondary)]'>Background color</h1>
                    <ul className='flex items-center gap-2'>
                        <li className='flex items-center gap-2'><ActiveRadio bg="#804EEC" /><h1>#804EEC</h1></li>
                        <li className='flex items-center gap-2'><ActiveRadio bg="#58BBAC" /><h1>#58BBAC</h1></li>
                        <li className='flex items-center gap-2'><ActiveRadio bg="#DC6803" /><h1>#DC6803</h1></li>
                        <li className='flex items-center gap-2'><ActiveRadio bg="#F0C24C" /><h1>#F0C24C</h1></li>
                        <li className='flex items-center gap-2'><ActiveRadio bg="#66A2CF" /><h1>#66A2CF</h1></li>
                        <li className='flex items-center gap-2'><ActiveRadio bg="#FF75E5" /><h1>#FF75E5</h1></li>

                    </ul>
                </div>
            </div>
            </div>
        </div>
    </main>
   
    <ul className="bg-[var(--color-Background-bg-secondary)] p-6 flex justify-end gap-3">
                <li className='min-w-[171px]'><Button variant='secondary' label='Cancel' className='!mt-0 !py-2 !px-3' onClick={()=>dispatch(courseAction.toggle({val:false}))}/></li>
                <li className='min-w-[171px]'><Button variant='primary' label='Continue' className='!mt-0 !py-2 !px-3' />
</li>
            </ul>
    </>
  )
}

export default Add_New_Certificate
