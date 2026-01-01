import Checkbox from '@/components/ui/Checbox'
import React from 'react'

const ExamSettings = () => {
  return (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className='text-[var(--color-Text-primary)] large-medium'>Exam Settings</h1>
                    <p className='small-regular text-[var(--color-Text-secondary)]'>Select the checboxes to decide what block to dispay in the student dashboard.</p>
                </div>
                    <div className="">
                    <ul className=''>
                        <li className='flex items-center gap-2'><Checkbox className='w-4 h-4' /><h1 className='small-regular text-[var(--color-Text-primary)]'>Display exam take tmes to students</h1></li>
                    </ul>
                    </div>
    
              </div>
  )
}

export default ExamSettings