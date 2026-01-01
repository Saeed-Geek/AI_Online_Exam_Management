import Button from '@/components/ui/Button'
import Search from '@/components/ui/Search'
import React from 'react'

const STUDSETHeader = () => {
  return (
      <div className="flex flex-col md:flex-row md:items-center md:justify-between md:border-b-1 md:border-[var(--color-Border-border-primary)] px-6 pb-4 bg-[var(--color-Background-bg-secondary)] pt-6">
            <h1 className="large-bold flex items-center gap-3 text-[var(--color-Text-primary)] pb-4">
             Student Settings
            </h1>
            <ul className='flex flex-col md:flex-row md:items-center gap-4'>
                <li><Search showShortcut={false} /></li>
                <li><Button variant='secondary' label='Practice Mode' className='!mt-0 !py-2 !px-3'  /></li>
                <li><Button variant='secondary' label='Learning & Testing Mode' className='!mt-0 !py-2 !px-3' /></li>
            </ul>
          </div>
  )
}

export default STUDSETHeader
