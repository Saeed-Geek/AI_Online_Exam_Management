import Left from '@/components/icons/Left';
import SmallCross from '@/components/icons/SmallCross';
import Smallbutton from '@/components/ui/Smallbutton';
import React, { useState } from 'react'
import CourseNavbar from './CourseNavbar';
import Create_new_course from './Create_new_course';
import Course_chapter from './Course_chapter';
import Course_settings from './Course_settings';
import { useSelector } from 'react-redux';
import { RootState } from '@/components/store';

const CoursePage = () => {
const activeStep = useSelector((state:RootState)=>state.course.activeStep);

  return (
     <main className='md:absolute md:top-0 md:left-0 h-full w-full z-100'>

      <CourseNavbar  />

      <div className=" bg-[var(--color-Background-bg-primary)]">
        {activeStep === 0 && <Create_new_course />}
        {activeStep === 1 && <Course_chapter  />}
        {activeStep === 2 && <Course_settings  />}
      </div>

    </main>
  );
}

export default CoursePage