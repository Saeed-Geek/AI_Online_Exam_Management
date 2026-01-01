'use client'
import React from 'react'

import dynamic from 'next/dynamic';
const  Survey = dynamic(
  () => import("@/components/tabs/surveys/Main"),
  {
    loading: () => <div>Loading Survey...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
    <Survey/>
  
  )
}

export default page
