'use client'
import React from 'react'
import dynamic from 'next/dynamic';
const All_Exam = dynamic(
  () => import("@/components/tabs/exams/Main"),
  {
    loading: () => <div>Loading All Import History...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
    <All_Exam />
  )
}

export default page
