'use client'
import dynamic from 'next/dynamic';
import React from 'react'
const Batch_import = dynamic(
  () => import("@/components/tabs/questions/Batch_import"),
  {
    loading: () => <div>Loading Batch Import...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
   <Batch_import/>
  )
}

export default page
