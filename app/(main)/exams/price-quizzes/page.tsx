'use client'
import dynamic from 'next/dynamic';
import React from 'react'
const MainBreakthrough = dynamic(
  () => import("@/components/tabs/exams/MainBreakthrough"),
  {
    loading: () => <div>Loading All Import History...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
    <MainBreakthrough />
  )
}

export default page
