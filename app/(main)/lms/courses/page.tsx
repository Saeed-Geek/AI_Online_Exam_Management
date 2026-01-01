'use client'
import dynamic from 'next/dynamic';
import React from 'react'
const CreateCoursePage = dynamic(
  () => import("@/components/tabs/courses/CreateCoursePage"),
  {
    loading: () => <div>Loading All Import History...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
    <CreateCoursePage/>
  )
}

export default page
