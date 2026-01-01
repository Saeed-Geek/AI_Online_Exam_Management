'use client'
import dynamic from 'next/dynamic';
import React from 'react'
const Results = dynamic(
  () => import("@/components/tabs/results/Main"),
  {
    loading: () => <div>Loading results...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
   <Results/>
  )
}

export default page
