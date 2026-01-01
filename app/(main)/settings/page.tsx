'use client'
import dynamic from 'next/dynamic';
import React from 'react'
const Settings = dynamic(
  () => import("@/components/tabs/settings/Settings"),
  {
    loading: () => <div>Loading Settings...</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
  return (
    <Settings/>
  )
}

export default page