'use client'
import dynamic from 'next/dynamic';
import React from 'react'
const CreateQuestionPage = dynamic(
  () => import("@/components/tabs/questions/CreateQuestionPage"),
  {
    loading: () => <div>Loading All Questions...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
    <CreateQuestionPage/>
  )
}

export default page
