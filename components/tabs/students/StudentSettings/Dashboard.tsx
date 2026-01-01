import Hamburger from '@/components/icons/Hamburger'
import Checkbox from '@/components/ui/Checbox'
import React from 'react'

const Dashboard = () => {
  return (
    <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className='text-[var(--color-Text-primary)] large-medium'>Dashboard navigation</h1>
                    <p className='small-regular text-[var(--color-Text-secondary)]'>Select the checkboxes below to decide what to display in the navigation bar of student dashboard. (Not available for mobile)</p>
                </div>
                    <div className="">
                                <ul className='flex flex-col gap-4 bg-[var(--color-Background-bg-primary)] border border-[var(--color-Border-border-primary)] rounded-2xl p-4'>
                                    <li className='flex items-center gap-2'><Checkbox className='w-4 h-4' /><h1 className='small-regular text-[var(--color-Text-primary)]'>Select All</h1></li>
                                    <li className='flex items-center justify-between bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-md p-[10px]'>
                                        <div className="flex items-center gap-2">
                                            <Checkbox className='w-4 h-4' /><h1 className='medium-regular text-[var(--color-Text-secondary)]'>Candidate console</h1>
                                        </div>
                                        <Hamburger />
                                    </li>
                                     <li className='flex items-center justify-between bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-md p-[10px]'>
                                        <div className="flex items-center gap-2">
                                            <Checkbox className='w-4 h-4' /><h1 className='medium-regular text-[var(--color-Text-secondary)]'>Do it Now</h1>
                                        </div>
                                        <Hamburger />
                                        </li>
                                     <li className='flex items-center justify-between bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-md p-[10px]'>
                                        <div className="flex items-center gap-2">
                                            <Checkbox className='w-4 h-4' /><h1 className='medium-regular text-[var(--color-Text-secondary)]'>Taken List</h1>
                                        </div>
                                        <Hamburger />
                                        </li>
                                         <li className='flex items-center justify-between bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-md p-[10px]'>
                                        <div className="flex items-center gap-2">
                                            <Checkbox className='w-4 h-4' /><h1 className='medium-regular text-[var(--color-Text-secondary)]'>Wrong questions list</h1>
                                        </div>
                                        <Hamburger />
                                        </li>
                                         <li className='flex items-center justify-between bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-md p-[10px]'>
                                        <div className="flex items-center gap-2">
                                            <Checkbox className='w-4 h-4' /><h1 className='medium-regular text-[var(--color-Text-secondary)]'>My points</h1>
                                        </div>
                                        <Hamburger />
                                        </li>
                                         <li className='flex items-center justify-between bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-md p-[10px]'>
                                        <div className="flex items-center gap-2">
                                            <Checkbox className='w-4 h-4' /><h1 className='medium-regular text-[var(--color-Text-secondary)]'>My courses</h1>
                                        </div>
                                        <Hamburger />
                                        </li>
                                         <li className='flex items-center justify-between bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-md p-[10px]'>
                                        <div className="flex items-center gap-2">
                                            <Checkbox className='w-4 h-4' /><h1 className='medium-regular text-[var(--color-Text-secondary)]'>Learning records</h1>
                                        </div>
                                        <Hamburger />
                                        </li>
                                         <li className='flex items-center justify-between bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-md p-[10px]'>
                                        <div className="flex items-center gap-2">
                                            <Checkbox className='w-4 h-4' /><h1 className='medium-regular text-[var(--color-Text-secondary)]'>My certificates.</h1>
                                        </div>
                                        <Hamburger />
                                        </li>
                                         
                                </ul>
                              </div>
    
              </div>
  )
}

export default Dashboard