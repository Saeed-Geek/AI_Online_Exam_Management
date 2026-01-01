import React from 'react'
import StudentSet from './StudentSet'
import Upload from './Upload'
import Dashboard from './Dashboard'
import ExamSettings from './ExamSettings'
import ExamCategories from './ExamCategories'
import CourseSetting from './CourseSetting'
import CourseCategories from './CourseCategories'
import InterfaceL from './InterfaceL'
import AllowStud from './AllowStud'

const Settings = () => {
  return (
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
  )
}

export default Settings
