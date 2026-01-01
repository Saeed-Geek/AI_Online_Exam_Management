'use client'
import dynamic from 'next/dynamic';
import React from 'react'
const Courseware = dynamic(
  () => import("@/components/tabs/courses/Courseware"),
  {
    loading: () => <div>Loading All Courseware...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
     <Courseware/>
  )
}

export default page
