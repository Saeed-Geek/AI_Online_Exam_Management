import React, { useState } from 'react'
import ExamNavbar from './ExamNavbar';
import Create_new_exam from './Create_new_exam';
import Add_questions from './Add_questions';
import Finish from './Finish';
import Exam_settings from './Exam_settings';
import { useSelector } from 'react-redux';
import { RootState } from '@/components/store';

const CreateExamPage = () => {
const activeStep = useSelector((state:RootState)=>state.course.activeStep);    
  return (
    <main className='lg:absolute lg:top-0 lg:left-0 h-full w-full z-100'>

      <div className="hidden lg:block">
              <ExamNavbar   />

      </div>
      <div className=" bg-[var(--color-Background-bg-primary)]">
        {activeStep === 0 && <Create_new_exam />}
        {activeStep === 1 && <Add_questions  />}
        {activeStep === 2 && <Exam_settings  />}
        {activeStep === 3 && <Finish  />}
      </div>

    </main>  )
}

export default CreateExamPage