'use client'
import dynamic from 'next/dynamic';
import React from 'react'
const DisplayCertificate = dynamic(
  () => import("@/components/tabs/certificates/DisplayCertificate"),
  {
    loading: () => <div>Loading All Import History...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
    <DisplayCertificate/>
  )
}

export default page
