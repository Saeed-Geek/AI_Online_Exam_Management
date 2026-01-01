'use client'
import Arrowleft from '@/components/icons/Arrowleft'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import InputField from '@/components/ui/InputField'
import MessageAdjust from '@/components/ui/MessageAdjust'
import Radio from '@/components/ui/Radio'
import Smallbutton from '@/components/ui/Smallbutton'
import React from 'react'
import Image from 'next/image'
import QR from '@/components/icons/QR'
import Download from '@/components/icons/Download'
const Showurl = () => {
  return (
   <>
             <div className="p-6 flex flex-col gap-6 md:flex-row ">
         
         <h1 className="large-bold flex items-center gap-3 text-[var(--color-Text-primary)] pb-4 md:hidden">
           <Arrowleft /> Share Url
         </h1>
       
           <div className="pa bg-[var(--color-Background-bg-secondary)] flex-1 border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden p-4 gap-6 flex flex-col">
             <div className="flex flex-col gap-4">
               
                   <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Share URL</h1>
               <hr className='mt-5 mb-2 border-t border-[var(--color-Border-border-primary)]' />
              
                 <div className="flex flex-col gap-6">
                   <h1 className='medium-regular text-[var(--color-Text-secondary)]'>Method 1 : Share the registration link</h1>
                   <div className="h-[415px] bg-[var(--color-Background-bg-primary)] border border-[var(--color-Border-border-primary)] rounded-2xl p-4 flex flex-col justify-between">
                        <ul className='flex items-center justify-between gap-4 w-full'>
                            <li className='flex-1' ><InputField value='https : //home. onlineexammaker.com/register/gZAIGek0pX5.htm1' classN='line-clamp-1 w-[130px]' /></li>
                            <li><Smallbutton variant='secondary' icon={<Image src="/images/fa.svg" alt="" width={20} height={20} />} className='h-[36px] w-[36px]' /></li>
                            <li><Smallbutton variant='secondary' icon={<Image src="/images/x.svg" alt="" width={20} height={20} />} className='h-[36px] w-[36px]' /></li>
                        </ul>
                        <ul className=" flex flex-col md:flex-row gap-3">
                        <li className='md:w-[132px]'><Button variant='primary' label='Copy' className='!mt-0 ' /></li>
                        <li className='md:w-[99px]'><Button variant='secondary' label='Open' className='!mt-0'/></li>
                        </ul>
                   </div>
               </div>
   
               
             </div>
   
             
             <div className="flex flex-col gap-6">
               
   
             </div>
           </div>
           <div className="pa bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden p-4 gap-6 flex flex-col">
             <div className="flex flex-col gap-4">
                 <div className="flex flex-col gap-6">
                   <h1 className='medium-regular text-[var(--color-Text-secondary)]'>Method 1 : Share the registration link</h1>
                   <div className="h-[409px] bg-[var(--color-Background-bg-primary)] border border-[var(--color-Border-border-primary)] rounded-2xl p-4 flex flex-col justify-between">
                        <div className="">
                            <QR />
                        </div>
                        <div className=" flex flex-col gap-3">
                        <Button variant='primary' leftIcon={<Download />} label='Download QR Code' className='!mt-0' />
                       
                        </div>
                   </div>
               </div>
   
               
             </div>
   
             
           </div>
          
           
       </div>
       
       <ul className="bg-[var(--color-Background-bg-secondary)] p-6  flex flex-col gap-3 md:flex-row md:justify-end">
               <li className='md:w-[99px] h-[36px]'><Button variant='secondary' label='Cancel' className='!mt-0'/></li>
               <li className='md:min-w-[132px] h-[36px]'><Button variant='primary' label='View registration list' className='!mt-0' /></li>
           </ul>
         </>
  )
}

export default Showurl