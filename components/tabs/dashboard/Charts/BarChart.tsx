import Button from '@/components/ui/Button'
import ExamChart from '@/components/ui/ExamChart'
import Radio from '@/components/ui/Radio'
import { Calendar } from 'lucide-react'
import React, { memo } from 'react'

const BarChart = () => {
  return (
      <div className=" flex flex-col gap-4 border border-[var(--color-Border-border-primary)] rounded-2xl py-4 ">
                          <ul className='flex justify-between items-center px-4'>
                            <li><h1 className='text-[var(--color-Text-primary)] medium-medium'>Exam Taken Times</h1></li>
                            <li><h1><Button  variant='secondary' leftIcon={<Calendar />} label='Monthly' className='!mt-0'/></h1></li>
                          </ul>
                          <ul className='flex items-center justify-between px-4 gap-2'>
                            <li><h1 className='small-regular text-[var(--color-Text-secondary)]'>Taken records of last Years</h1></li>
                            <li className='flex gap-4 items-center'>
                              <h1 className='flex gap-[6px] small-regular text-[var(--color-Text-secondary)]'><Radio/>Active Exams</h1>
                              <h1 className='flex gap-[6px] small-regular text-[var(--color-Text-secondary)]'><Radio/>Active Exam Takers</h1>
                            </li>
                          </ul>
                         
                           <ExamChart />
                         
                        </div>
  )
}

export default BarChart