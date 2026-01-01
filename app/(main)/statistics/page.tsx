'use client'
import React from 'react'

import dynamic from 'next/dynamic';
const  Stat = dynamic(
  () => import("@/components/tabs/stat/Main"),
  {
    loading: () => <div>Loading statistics...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
    <div>
      <Stat />
    </div>
  )
}

export default page
