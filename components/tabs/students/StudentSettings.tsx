'use client'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import InputField from '@/components/ui/InputField'

import MessageAdjust from '@/components/ui/MessageAdjust'
import Radio from '@/components/ui/Radio'

import Search from '@/components/ui/Search'
import React, { useState } from 'react'
import Image from 'next/image'
import Hamburger from '@/components/icons/Hamburger'
import SelectField from '@/components/ui/SelectField'
import Switch from '@/components/ui/Switch'
import ShieldDone from '@/components/icons/ShieldDone'
import BoardTask from '@/components/icons/BoardTask'
import DashboardTwo from '@/components/icons/DashboardTwo'
import UserMultiple from '@/components/icons/UserMultiple'
import HomeFill from '@/components/icons/HomeFill'
import NotebookCheck from '@/components/icons/NotebookCheck'
import NotebookCheckFill from '@/components/icons/NotebookCheckFill'
import Certificate from '@/components/icons/Certificate'
import DiplomaFill from '@/components/icons/DiplomaFill'
import BookOpen from '@/components/icons/BookOpen'
import STUDSETHeader from './Header/STUDSETHeader'
import STUDSidebar from './STUDSidebar'
import StudentSet from './StudentSettings/StudentSet'
import Upload from './StudentSettings/Upload'
import Dashboard from './StudentSettings/Dashboard'
import ExamSettings from './StudentSettings/ExamSettings'
import ExamCategories from './StudentSettings/ExamCategories'
import CourseSetting from './StudentSettings/CourseSetting'
import CourseCategories from './StudentSettings/CourseCategories'
import AllowStud from './StudentSettings/AllowStud'
import InterfaceL from './StudentSettings/InterfaceL'
const StudentSettings = () => {
     
    
  return (
    <main className=''>
  
    {/* Title */}
    <STUDSETHeader />
          <div className=" flex flex-col  gap-6 md:flex-row md:gap-2 bg-[var(--color-Background-bg-secondary)] ">
        <STUDSidebar />
        
        <div className="pa bg-[var(--color-Background-bg-secondary)]  overflow-hidden gap-6 flex flex-col p-4">
          <StudentSet />
          <Upload />
           <Dashboard />
          <ExamSettings />
          <ExamCategories />
     <CourseSetting />
     <CourseCategories />
          <InterfaceL />
          <AllowStud />
             
        </div>
       
        
    </div>
    
   
      </main>
  )
}

export default StudentSettings