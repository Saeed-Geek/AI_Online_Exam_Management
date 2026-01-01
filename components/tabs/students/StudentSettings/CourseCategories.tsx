import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import React from 'react'

const CourseCategories = () => {
  return (
         <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className='text-[var(--color-Text-primary)] large-medium'>Course Categories</h1>
                    <p className='small-regular text-[var(--color-Text-secondary)]'>Select the checboxes to decide what block to dispay in the student dashboard.</p>
                </div>
                    <ul className='flex ' >
                        <li className='md:min-w-[99px]'><Button variant='primary' label='Add Category' className='!mt-0  !py-2 !px-3' />
    </li>
                    </ul>
                    <InputField value='If not set, all course categories are available by default.' />
    
              </div>
  )
}

export default CourseCategories