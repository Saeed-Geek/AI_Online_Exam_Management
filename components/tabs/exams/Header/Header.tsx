import Plus from '@/components/icons/Plus'
import { courseAction } from '@/components/store'
import Button from '@/components/ui/Button'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Header = () => {
  const dispatch = useDispatch();

  return (
              <ul className="flex flex-col md:flex-row justify-between items-center gap-6 w-full">
                              <li><h1 className="large-bold flex items-center gap-3 text-[var(--color-Text-primary)] ">All Exams</h1></li>
                           <li> <Button
                                label="Add New Exam"
                                leftIcon={<Plus />}
                                variant="primary"
                                className="w-full  !mt-0 "
                                onClick={() => dispatch(courseAction.toggle({val:true}))}
                              />
                              </li>
                          </ul>
  )
}

export default Header
