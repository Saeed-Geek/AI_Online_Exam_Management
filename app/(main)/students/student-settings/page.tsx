'use client'
import dynamic from 'next/dynamic';
import React from 'react'
const  StudentSettings = dynamic(
  () => import("@/components/tabs/students/StudentSettings"),
  {
    loading: () => <div>Loading StudentSettings...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
    <StudentSettings/>
  )
}

export default page
