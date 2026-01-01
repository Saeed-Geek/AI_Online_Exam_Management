'use client'
import Arrowl from '@/components/icons/Arrowl'
import Plus from '@/components/icons/Plus'
import { courseAction } from '@/components/store'
import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import MessageAdjust from '@/components/ui/MessageAdjust'
import Radio from '@/components/ui/Radio'
import React from 'react'
import { useDispatch } from 'react-redux'

const Add_questions = () => {
    const dispatch = useDispatch();
  return (
    <main className="bg-[var(--color-Background-bg-secondary)] min-h-screen p-6 flex flex-col gap-6 ">
        <ul className="flex items-center  gap-[6px]">
            <li className='text-[var(--color-Text-tertiary)] medium-regular cursor-pointer' onClick={()=>dispatch(courseAction.toggle({val:false}))}>Questions</li>
            <li><Arrowl /></li>
            <li className='text-[var(--color-Text-primary)] medium-medium'>New question</li>
        </ul>
        <div className="main flex flex-col gap-4 md:flex-row md:gap-0 ">
           
                <div className="l w-full md:w-[250px] flex-shrink-0  flex flex-col border rounded-2xl md:rounded-none  md:rounded-l-2xl border-[var(--color-Border-border-primary)] overflow-hidden  ">
                <div className=" p-4 border-b border-[var(--color-Border-border-primary)]">
                    <h1 className='large-medium text-[var(--color-Text-primary)] '>Question Types</h1>

                </div>
                <ul className="flex  md:flex-col  gap-3 p-4 overflow-x-auto ">
                    <li className='flex items-center flex-shrink-0 gap-2 bg-[var(--color-Background-bg-primary)] border border-[var(--color-Border-border-primary)] rounded-lg p-3'><Radio /><h1 className=' text-[var(--color-Text-secondary)]  medium-medium'>Multiple Choice</h1></li>
                    <li className='flex items-center flex-shrink-0 gap-2 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-lg p-3'><Radio /><h1 className=' text-[var(--color-Text-secondary)]  medium-medium'>Multiple Response</h1></li>
                    <li className='flex items-center flex-shrink-0 gap-2 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-lg p-3'><Radio /><h1 className=' text-[var(--color-Text-secondary)]  medium-medium'>True or False</h1></li>
                    <li className='flex items-center flex-shrink-0 gap-2 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-lg p-3'><Radio /><h1 className=' text-[var(--color-Text-secondary)]  medium-medium'>Essay</h1></li>
                    <li className='flex items-center flex-shrink-0 gap-2 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-lg p-3'><Radio /><h1 className=' text-[var(--color-Text-secondary)]  medium-medium'>Package</h1></li>
                    <li className='flex items-center flex-shrink-0 gap-2 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-lg p-3'><Radio /><h1 className=' text-[var(--color-Text-secondary)]  medium-medium'>Fill in the blank</h1></li>
                    <li className='flex items-center flex-shrink-0 gap-2 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-lg p-3'><Radio /><h1 className=' text-[var(--color-Text-secondary)]  medium-medium'>Uncertain Choose</h1></li>
                    <li className='flex items-center flex-shrink-0 gap-2 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-lg p-3'><Radio /><h1 className=' text-[var(--color-Text-secondary)]  medium-medium'>Sorting</h1></li>
                    <li className='flex items-center flex-shrink-0 gap-2 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-lg p-3'><Radio /><h1 className=' text-[var(--color-Text-secondary)]  medium-medium'>Matching</h1></li>
                    <li className='flex items-center flex-shrink-0 gap-2 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-lg p-3'><Radio /><h1 className=' text-[var(--color-Text-secondary)]  medium-medium'>Close question</h1></li>
                    <li className='flex items-center flex-shrink-0 gap-2 bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-lg p-3'><Radio /><h1 className=' text-[var(--color-Text-secondary)]  medium-medium'>Puzzle</h1></li>



                </ul>
            </div>
        
            <div className="r w-full p-6 flex flex-col gap-6 border border-[var(--color-Border-border-primary)] rounded-2xl md:rounded-none md:rounded-r-2xl border-l-0">
                <div className="flex flex-col gap-4 ">
                    <MessageAdjust label="Multiple Choice - Question stem" />
                    <ul className="flex items-center gap-4">
                        <li> <Button variant='primary' label='Add audio or video file' className='!mt-0 !py-2 !px-3' />
</li>
                        <li><p className='small-regular text-[var(--color-Text-secondary)]'>Professional Membership (or above) feature, please upgrade your account to access. Upgrade Now</p></li>
                    </ul>
                    
                </div>
                <div className="flex flex-col gap-4 ">
                     <MessageAdjust label="Answer options (A)" />
                </div>
                <div className="flex flex-col gap-4 ">
                    <MessageAdjust label="Answer options (B)" />
                            <ul className="flex items-center gap-4">
                        <li><Button variant='primary' label='Add new answer' leftIcon={<Plus />} className='!mt-0' />
</li>
                    </ul> 
                </div>
                <div className=" flex flex-col gap-4">
                    <div className="1 flex flex-col gap-4">
                        <h1 className='text-[var(--color-Text-secondary)]' >Right answer (S):</h1>
                        <ul className='flex flex-col gap-4'> 
                            <li ><h1 className='small-regular text-[var(--color-Text-secondary)] flex gap-2'><Radio />(A)</h1></li>
                            <li ><h1 className='small-regular text-[var(--color-Text-secondary)] flex gap-2'><Radio />(B)</h1></li>
                        </ul>
                    </div>
                     <div className="flex flex-col gap-4">
                        <h1 className='text-[var(--color-Text-secondary)]'>Score setting:</h1>
                        <ul className='flex flex-col gap-4'>
                            <li className='flex '><h1 className='small-regular text-[var(--color-Text-secondary)] flex gap-2'><Radio /> Regular score</h1></li>
                            <li className='flex'><h1 className='small-regular text-[var(--color-Text-secondary)] flex gap-2'><Radio /> Custom option score</h1></li>
                        </ul>
                    </div>
                </div>
                <InputField  value='1.00' label='Points available' />
                <div className="flex flex-col gap-4 ">
                    <MessageAdjust label="Feedback" />
                    <ul className="flex items-center gap-4">
                        <li><Button variant='primary' label='Add audio/ video for analysis' className='!mt-0' disabled />
</li>
                        <li><p className='small-regular text-[var(--color-Text-secondary)]'>Paid function, please purchase if you need. Contact service</p></li>
                    </ul>
                    
                </div>
                <div className="flex flex-col gap-4">
                    <InputField  value='Sample' label='Question categories' />
                    
                        <InputField value='tags' label='Question Tags'  />
                    
                    <ul className="flex items-center ">
                        <li><Button variant='secondary' label='Add tags' className='!mt-0' /></li>
                    </ul>
                    <InputField value="none" label="Question alias" className='!mt-0' />
                </div>
                <ul className="flex items-center ">
                    <li className='w-[119px]'><Button variant='primary' label='Save' className='!mt-0 !px-3 !py-2' /></li>
                </ul>
            </div>
        </div>
    </main>
  )
}

export default Add_questions