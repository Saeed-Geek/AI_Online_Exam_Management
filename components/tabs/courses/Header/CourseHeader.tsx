import Button from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import React, { memo } from 'react'
import { useDispatch } from 'react-redux'
import { courseAction } from '@/components/store'
const CourseHeader = () => {
  const dispatch = useDispatch(); 
  return (
     <ul className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                          <li><h1 className="large-bold text-[var(--color-Text-primary)] "> Courses</h1></li>
                       <li> <Button
                            label="Add New Courses"
                            leftIcon={<Plus />}
                            variant="primary"
                            className="w-full !mt-0 " onClick={()=>dispatch(courseAction.toggle({val:true}))}
                          /></li>
                      </ul>
  )
}

export default memo(CourseHeader)
