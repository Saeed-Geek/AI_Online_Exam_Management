'use client'

import dynamic from 'next/dynamic';
import React from 'react'
const  CreateSignUpPage = dynamic(
  () => import("@/components/tabs/students/CreateSignUpPage"),
  {
    loading: () => <div>Loading SignUp...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
   <CreateSignUpPage/>
  )
}

export default page