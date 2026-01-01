'use client'

import React from 'react'

import dynamic from 'next/dynamic';
const  All_Student = dynamic(
  () => import("@/components/tabs/students/Main"),
  {
    loading: () => <div>Loading All_Student...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
    <All_Student/>
  )
}

export default page
