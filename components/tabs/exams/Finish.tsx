'use client'
import Arrowleft from '@/components/icons/Arrowleft'

import Illustration from '@/components/icons/illustration'
import Squarepattern from '@/components/icons/Squarepattern'
import Button from '@/components/ui/Button'
import Examtable from '@/components/ui/Examtable'
import TabButton from '@/components/ui/TabButton'
import { RootState } from '@/components/store'
import { Plus } from 'lucide-react'
import React, { use } from 'react'
import { Root } from 'react-dom/client'
import { useSelector } from 'react-redux'
import dynamic from 'next/dynamic'

const Checkillustrations = dynamic(() => import('@/components/icons/Checkillustrations'),{ssr:false});
const Checkillustrations_Dark = dynamic(() => import('@/components/icons/Checkillustrations_Dark'),{ssr:false});

const Finish = () => {
  const theme = useSelector((state:RootState) => state.theme.mode);
  return (
    <main className='min-h-screen'>
    <div className="p-6 flex flex-col gap-6  max-w-[790px] mx-auto min-h-screen">
  {/* Title */}
  <h1 className="large-bold flex items-center gap-3 text-[var(--color-Text-primary)] mb-4 md:hidden">
    <Arrowleft /> Finish
  </h1>

<div className="pa bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden min-h-screen ">
     
<div className="py-6 px-4 flex flex-col gap-4 h-full">
    <div className="flex  items-center flex-col gap-4 h-full">
        <div className="h-[272px] w-[279px] relative">
            <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-20  ">
                           {theme === 'dark' ? <Checkillustrations_Dark /> : <Checkillustrations />}
                        </div>   
            <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10 " style={{ width: "253px", height: "272px" }}>
            <Squarepattern color='var(--color-Background-bg-secondary)' b='var(--color-Border-border-primary)' strength={1} size={40}/>
            </div>
        </div>
    </div>
  <div className="flex flex-col text-center gap-4">
    <h1 className='large-bold text-[var(--color-Text-primary)]'>Exam Created Successfully</h1>
    <div className="flex flex-col gap-5">
        <p className='small-regular text-[var(--color-Text-secondary)]'>Open: 06:06:00 am Jan 22,2025 - 06:06:00 am Feb 22,2025</p>
    <p className='medium-medium text-[var(--color-Text-secondary)]'>The exam is currently in draft status and the candidate cannot take the test.</p>
    </div>
  </div>
</div>
</div>




   

</div>
 <ul className="bg-[var(--color-Background-bg-secondary)] p-6  flex flex-col gap-3 md:flex-row md:justify-end">
                    <li className='md:w-[99px] h-[36px]'><Button variant='secondary' label='Preview' className='!mt-0'/></li>
                    <li className='md:w-[132px] h-[36px]'><Button variant='primary' label='Publish' className='!mt-0' /></li>
                </ul>
                </main>
  )
}

export default Finish