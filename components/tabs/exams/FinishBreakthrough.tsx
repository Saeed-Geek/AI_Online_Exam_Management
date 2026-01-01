'use client'
import Arrowleft from '@/components/icons/Arrowleft'

import Squarepattern from '@/components/icons/Squarepattern'
import { RootState } from '@/components/store'
import Button from '@/components/ui/Button'
import dynamic from 'next/dynamic'
import React from 'react'
import { useSelector } from 'react-redux'

const Checkillustrations = dynamic(() => import('@/components/icons/Checkillustrations'),{ssr:false});
const Checkillustrations_Dark = dynamic(() => import('@/components/icons/Checkillustrations_Dark'),{ssr:false});
const FinishBreakthrough = () => {
  const theme = useSelector((state:RootState) => state.theme.mode);
  return (
   <>
    <div className="p-6 flex flex-col gap-6 max-w-[790px] mx-auto min-h-screen  ">
      {/* Title */}
      <h1 className="large-bold flex items-center gap-3 text-[var(--color-Text-primary)] mb-4 md:hidden">
        <Arrowleft /> Finish Breakthrough
      </h1>
    
    <div className="pa bg-[var(--color-Background-bg-secondary)] min-h-screen border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden">
         
    <div className="py-6 px-4 flex flex-col gap-4">
        <div className="flex  items-center flex-col gap-4">
            <div className="h-[272px] w-[279px] relative">
                <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-20  ">
                              {theme === 'dark' ? <Checkillustrations_Dark /> : <Checkillustrations />}
                            </div>   
                <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10 " style={{ width: "253px", height: "272px" }}>
                {/* <Squarepattern color='#fff' b='' strength={1} size={40}/> */}
                            <Squarepattern color='var(--color-Background-bg-secondary)' b='var(--color-Border-border-primary)' strength={1} size={40}/>
                
                </div>
            </div>
        </div>
      <div className="flex flex-col text-center gap-4">
        <h1 className='large-bold text-[var(--color-Text-primary)]'>The advance was created successfully</h1>
        <div className="flex flex-col gap-5">
            <p className='small-regular text-[var(--color-Text-secondary)]'>Exam start time: 2025 Jan, 22 01:31 To 2025 Feb 22, 2025 01:31</p>
        <p className='medium-medium text-[var(--color-Text-secondary)]'>It is currently in draft status, and candidates can only break through after it is released</p>
        </div>
      </div>
    </div>
    </div>
    
    
    
    
       
    
    </div>
     <ul className="bg-[var(--color-Background-bg-secondary)] p-6  flex flex-col gap-3 md:flex-row md:justify-end">
                        <li><Button variant='secondary' label='Preview' className='!mt-0'/></li>
                        <li><Button variant='primary' label='Publish' className='!mt-0' /></li>
                    </ul>
                    
   </>
  )
}

export default FinishBreakthrough
