import Left from '@/components/icons/Left';
import SmallCross from '@/components/icons/SmallCross';
import { courseAction, RootState } from '@/components/store';
import Smallbutton from '@/components/ui/Smallbutton';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
const steps = [
  "Step 1 : Course Information",
  "Step 2 : Course Chapters",
  "Step 3 : Course Settings"
];
const CourseNavbar = () => {
  const dispatch = useDispatch();
  const activeStep  = useSelector((state:RootState)=>state.course.activeStep)

  
  return (
      <div className="w-full px-6 pt-5 relative z-10 bg-[var(--color-Background-bg-secondary)] flex justify-between rounded-t-2xl border-b border-[var(--color-Border-border-primary)] relative">
  
        <ul className="flex items-center gap-6">
  
          <li className="flex items-center gap-3 text-lg font-medium text-[var(--color-Text-primary)] pb-[10px]">
{activeStep != 0 &&  <Smallbutton variant='secondary' icon={<Left />} className='!rounded-full w-10 h-10 !bg-[var(--color-Background-bg-primary)] cursor-pointer' onClick={() => {
    if (activeStep > 0) dispatch(courseAction.decrement());
  }} /> }                    
Create New Courses          </li>
  
          <li>
            <ul className="flex items-center gap-1 pt-4">
              {steps.map((label, index) => {
                const isActive = activeStep === index;
  
                return (
                  <li
                    key={index}
                    onClick={() => dispatch(courseAction.setActive({index}))}
                    className={`
                      flex items-center gap-3 pb-[26px] pr-6 cursor-pointer
                      border-b-[4px]
                      ${isActive ? "border-[var(--color-Border-border-pink)]" : "border-[var(--color-Border-border-focused)]"}
                    `}
                  >
                    <h1
                      className={`
                        ${isActive ? "medium-medium text-[#804EEC]" : "medium-regular text-[var(--color-Text-secondary)]"}
                      `}
                    >
                      {label}
                    </h1>
                  </li>
                );
              })}
            </ul>
          </li>
          
        </ul>
        <li className="flex items-center gap-3 text-lg font-medium text-[var(--color-Text-primary)] pb-[10px]" >
                  <Smallbutton variant='secondary' icon={<SmallCross />} className='!rounded-full w-10 h-10 !bg-[var(--color-Background-bg-primary)] cursor-pointer' onClick={()=>dispatch(courseAction.toggle({val:false}))} />
            
          </li>
      </div>
    );
}

export default CourseNavbar