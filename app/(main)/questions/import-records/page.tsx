'use client'
import dynamic from 'next/dynamic';
import React from 'react'
const Import_History = dynamic(
  () => import("@/components/tabs/questions/Import_History"),
  {
    loading: () => <div>Loading All Import History...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
    <Import_History/>
  )
}

export default page